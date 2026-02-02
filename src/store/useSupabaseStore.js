import { create } from 'zustand'
import { supabase } from '../lib/supabase'

/* 
  THIS STORE IS READY FOR SUPABASE INTEGRATION.
  To use this:
  1. Add your API keys to .env
  2. Create tables in Supabase using schema.sql
  3. Change the import in your components to defaults from this file instead of useStore.js
*/

export const useSupabaseStore = create((set, get) => ({
    products: [],
    batches: [],
    cart: [],
    salesHistory: [],
    loading: false,

    // --- Actions ---

    // Initialize Data
    fetchData: async () => {
        set({ loading: true })

        const { data: products } = await supabase.from('products').select('*')
        const { data: batches } = await supabase.from('batches').select('*')
        const { data: sales } = await supabase.from('sales').select('*')

        if (products) set({ products })
        if (batches) set({ batches })
        if (sales) set({ salesHistory: sales })

        set({ loading: false })
    },

    // Inventory Actions
    addProduct: async (product) => {
        const { data, error } = await supabase.from('products').insert(product).select()
        if (data) set((state) => ({ products: [...state.products, ...data] }))
    },

    addBatch: async (batch) => {
        const { data, error } = await supabase.from('batches').insert(batch).select()
        if (data) set((state) => ({ batches: [...state.batches, ...data] }))
    },

    // Cart Actions (Local only until checkout)
    addToCart: (productId, quantity = 1) => {
        const state = get()
        const product = state.products.find(p => p.id === productId)
        if (!product) return { success: false, message: 'Product not found' }

        let availableBatches = state.batches
            .filter(b => b.product_id === productId && b.quantity > 0) // Note: Supabase uses snake_case usually, check schema
            .sort((a, b) => new Date(a.expiry_date) - new Date(b.expiry_date))

        if (availableBatches.length === 0) return { success: false, message: 'Out of Stock' }

        const targetBatch = availableBatches[0]

        if (targetBatch.quantity < quantity) return { success: false, message: `Only ${targetBatch.quantity} left in batch ${targetBatch.batch_number}` }

        set((state) => {
            const existingItem = state.cart.find(item => item.productId === productId && item.batchId === targetBatch.id)
            if (existingItem) {
                return {
                    cart: state.cart.map(item =>
                        item.productId === productId && item.batchId === targetBatch.id
                            ? { ...item, quantity: item.quantity + quantity }
                            : item
                    )
                }
            } else {
                return {
                    cart: [...state.cart, {
                        productId: product.id,
                        batchId: targetBatch.id,
                        name: product.name,
                        price: product.price,
                        quantity: quantity,
                        batchNumber: targetBatch.batch_number
                    }]
                }
            }
        })

        return { success: true, message: 'Added to cart' }
    },

    removeFromCart: (productId, batchId) => set((state) => ({
        cart: state.cart.filter(item => !(item.productId === productId && item.batchId === batchId))
    })),

    clearCart: () => set({ cart: [] }),

    // POS Actions
    processSale: async () => {
        const { cart, batches } = get()
        if (cart.length === 0) return

        // 1. Record Sale
        const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0)
        const { data: saleData } = await supabase.from('sales').insert({
            total: total,
            items: cart,
            id: Date.now().toString()
        }).select()

        // 2. Update Batches
        // This involves multiple updates. In a real app, use a Database Function (RPC) for transaction safety.
        // For this demo, we'll iterate.
        for (const item of cart) {
            const batch = batches.find(b => b.id === item.batchId)
            if (batch) {
                const newQty = batch.quantity - item.quantity
                await supabase.from('batches').update({ quantity: newQty }).eq('id', batch.id)
            }
        }

        // Refresh data
        get().fetchData()
        set({ cart: [] })
    },

    getProductStock: (productId) => {
        return get().batches
            .filter(b => b.product_id === productId)
            .reduce((acc, b) => acc + b.quantity, 0)
    }
}))
