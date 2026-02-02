import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { addDays, format, isBefore } from 'date-fns'

/* 
  Data Structure:
  Product: { id, name, category, price, barcode, image }
  Batch: { id, productId, batchNumber, quantity, expiryDate, manufacturingDate }
  CartItem: { productId, batchId, name, price, quantity, discount }
*/

export const useStore = create(
    persist(
        (set, get) => ({
            // --- Initial State ---
            products: [
                { id: 'p1', name: 'Fresh Milk 1L', category: 'Dairy', price: 2.50, barcode: '1001', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=100&q=80' },
                { id: 'p2', name: 'Whole Wheat Bread', category: 'Bakery', price: 3.00, barcode: '1002', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=100&q=80' },
                { id: 'p3', name: 'Farm Eggs (12)', category: 'Dairy', price: 4.20, barcode: '1003', image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=100&q=80' },
            ],
            batches: [
                { id: 'b1', productId: 'p1', batchNumber: 'LOT-A1', quantity: 50, expiryDate: format(addDays(new Date(), 5), 'yyyy-MM-dd') }, // Expires in 5 days
                { id: 'b2', productId: 'p1', batchNumber: 'LOT-A2', quantity: 30, expiryDate: format(addDays(new Date(), 12), 'yyyy-MM-dd') },
                { id: 'b3', productId: 'p2', batchNumber: 'LOT-B1', quantity: 20, expiryDate: format(addDays(new Date(), 2), 'yyyy-MM-dd') },
                { id: 'b4', productId: 'p3', batchNumber: 'LOT-C1', quantity: 100, expiryDate: format(addDays(new Date(), 20), 'yyyy-MM-dd') },
            ],
            cart: [],
            salesHistory: [],

            // --- Actions ---

            // Inventory Actions
            addProduct: (product) => set((state) => ({ products: [...state.products, product] })),

            addBatch: (batch) => set((state) => ({ batches: [...state.batches, batch] })),

            // Cart Actions
            addToCart: (productId, quantity = 1) => {
                const state = get()
                const product = state.products.find(p => p.id === productId)
                if (!product) return { success: false, message: 'Product not found' }

                // FIFO Logic: Use batches expiring soonest first
                // 1. Find batches for this product
                // 2. Sort by expiry date
                // 3. Check stock availability from sorted batches

                let availableBatches = state.batches
                    .filter(b => b.productId === productId && b.quantity > 0)
                    .sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate))

                if (availableBatches.length === 0) return { success: false, message: 'Out of Stock' }

                // Simple implementation: Just grab from the first available batch for now
                // In a real app we might split a single item across batches or ask user to pick batch if manual
                const targetBatch = availableBatches[0]

                if (targetBatch.quantity < quantity) return { success: false, message: `Only ${targetBatch.quantity} left in batch ${targetBatch.batchNumber}` }

                // Add to cart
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
                                batchNumber: targetBatch.batchNumber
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
            processSale: () => {
                const { cart, batches, salesHistory } = get()
                if (cart.length === 0) return

                // Deduct stock
                const newBatches = batches.map(batch => {
                    const cartItem = cart.find(item => item.batchId === batch.id)
                    if (cartItem) {
                        return { ...batch, quantity: batch.quantity - cartItem.quantity }
                    }
                    return batch
                })

                // Record Sale
                const saleRecord = {
                    id: Date.now().toString(),
                    date: new Date().toISOString(),
                    items: cart,
                    total: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0)
                }

                set({
                    batches: newBatches,
                    salesHistory: [saleRecord, ...salesHistory],
                    cart: []
                })
            },

            // Getters
            getProductStock: (productId) => {
                return get().batches
                    .filter(b => b.productId === productId)
                    .reduce((acc, b) => acc + b.quantity, 0)
            }
        }),
        {
            name: 'freshmart-storage', // unique name
        }
    )
)
