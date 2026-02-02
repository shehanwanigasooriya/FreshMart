import { useState, useRef, useEffect } from 'react'
import { useStore } from '../../store/useStore'
import { Button } from '../ui/Button'
import { Trash2, ShoppingCart, CreditCard, Printer } from 'lucide-react'
import { useReactToPrint } from 'react-to-print'
import { Receipt } from './Receipt'

export default function POSInterface() {
    const { products, cart, addToCart, removeFromCart, clearCart, processSale } = useStore()
    const [barcodeInput, setBarcodeInput] = useState('')
    const inputRef = useRef(null)

    // Printing Logic
    const componentRef = useRef()
    const [lastSale, setLastSale] = useState(null)
    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
    })

    // Trigger print when a new sale is completed
    useEffect(() => {
        if (lastSale) {
            handlePrint()
            setLastSale(null)
        }
    }, [lastSale])

    // Keep focus on input for scanner
    useEffect(() => {
        inputRef.current?.focus()
        const handleBlur = () => {
            // Optional: enforce focus if you want a dedicated kiosks mode
            // inputRef.current?.focus()
        }
        // window.addEventListener('blur', handleBlur) // careful with this
        return () => { }
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!barcodeInput) return

        const product = products.find(p => p.barcode === barcodeInput)
        if (product) {
            // Mock beep sound could go here
            const result = addToCart(product.id)
            if (!result.success) {
                alert(result.message)
            }
        } else {
            alert('Product not found!')
        }
        setBarcodeInput('')
    }

    const handleCheckout = () => {
        const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0) * 1.05
        if (confirm(`Process payment for $${total.toFixed(2)}?`)) {
            const saleData = {
                items: [...cart],
                total: total,
                date: new Date()
            }
            // 1. Set sale data which triggers the print effect
            setLastSale(saleData)
            // 2. Process the sale in the store (deduct inventory)
            processSale()
        }
    }

    const grandTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0)

    return (
        <div className="h-[calc(100vh-80px)] flex flex-col md:flex-row overflow-hidden bg-gray-100">
            {/* Left Side: Scanner & Catalogue */}
            <div className="flex-1 p-6 flex flex-col gap-6 overflow-hidden">
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <form onSubmit={handleSubmit} className="flex gap-4">
                        <input
                            ref={inputRef}
                            type="text"
                            value={barcodeInput}
                            onChange={(e) => setBarcodeInput(e.target.value)}
                            placeholder="Scan Barcode (or ID)..."
                            className="flex-1 px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary text-lg"
                            autoFocus
                        />
                        <Button type="submit" size="lg">Add Item</Button>
                    </form>
                    <p className="text-xs text-gray-500 mt-2 ml-1">Simulate scan by typing barcode (e.g. 1001, 1002, 1003) and Enter</p>
                </div>

                <div className="flex-1 overflow-y-auto grid grid-cols-2 lg:grid-cols-3 gap-4 pb-4">
                    {products.map(product => (
                        <div key={product.id}
                            onClick={() => addToCart(product.id)}
                            className="bg-white p-4 rounded-xl shadow-sm border border-transparent hover:border-primary cursor-pointer transition-all active:scale-95 flex flex-col"
                        >
                            <div className="h-32 mb-4 bg-gray-50 rounded-lg overflow-hidden">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="mt-auto">
                                <h3 className="font-bold text-gray-900 line-clamp-1">{product.name}</h3>
                                <div className="flex justify-between items-center mt-2">
                                    <span className="text-sm text-gray-500">{product.barcode}</span>
                                    <span className="font-bold text-primary">${product.price.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Side: Cart / Receipt */}
            <div className="w-full md:w-[400px] bg-white border-l border-gray-200 flex flex-col shadow-xl">
                <div className="p-6 border-b border-gray-100 bg-gray-50">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <ShoppingCart className="w-5 h-5" /> Current Bill
                    </h2>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                    {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400">
                            <p>Cart is empty</p>
                            <p className="text-sm">Scan items to start billing</p>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={`${item.productId}-${item.batchId}`} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg group">
                                <div className="flex-1">
                                    <p className="font-medium text-gray-900">{item.name}</p>
                                    <p className="text-xs text-gray-500">Batch: {item.batchNumber} | ${item.price} x {item.quantity}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                                    <button
                                        onClick={() => removeFromCart(item.productId, item.batchId)}
                                        className="text-gray-400 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="p-6 bg-gray-50 border-t border-gray-100">
                    <div className="space-y-2 mb-6">
                        <div className="flex justify-between text-gray-500">
                            <span>Subtotal</span>
                            <span>${grandTotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-500">
                            <span>Tax (5%)</span>
                            <span>${(grandTotal * 0.05).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xl font-bold text-gray-900 pt-4 border-t border-gray-200">
                            <span>Total</span>
                            <span>${(grandTotal * 1.05).toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <Button variant="outline" className="w-full border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700" onClick={clearCart}>
                            Cancel
                        </Button>
                        <Button className="w-full flex items-center justify-center gap-2" onClick={handleCheckout} disabled={cart.length === 0}>
                            <Printer className="w-4 h-4" /> Pay & Print
                        </Button>
                    </div>

                    {/* Hidden Receipt for Printing */}
                    <div className="hidden">
                        <Receipt
                            ref={componentRef}
                            cart={lastSale ? lastSale.items : []}
                            total={lastSale ? lastSale.total : 0}
                            date={lastSale ? lastSale.date : new Date()}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
