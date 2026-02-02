import { useStore } from '../../store/useStore'
import { format, parseISO, differenceInDays } from 'date-fns'
import { AlertTriangle, Plus, X } from 'lucide-react'
import { Button } from '../ui/Button'
import { useState } from 'react'
import { cn } from '../ui/Button' // Re-using cn utility

export default function InventoryDashboard() {
    const { products, batches, getProductStock, addBatch, addProduct } = useStore()

    // Modal State
    const [isAddOpen, setIsAddOpen] = useState(false)
    const [newProduct, setNewProduct] = useState({
        name: '',
        category: '',
        price: '',
        barcode: '',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=100&q=80' // Default dummy image
    })

    // Helper to check expiry
    const getExpiryStatus = (expiryDate) => {
        const daysLeft = differenceInDays(parseISO(expiryDate), new Date())
        if (daysLeft < 0) return { label: 'Expired', color: 'bg-red-100 text-red-700' }
        if (daysLeft <= 3) return { label: 'Critical', color: 'bg-red-50 text-red-600' }
        if (daysLeft <= 7) return { label: 'Expiring Soon', color: 'bg-yellow-100 text-yellow-700' }
        return { label: 'Good', color: 'bg-green-100 text-green-700' }
    }

    // Simple quick add batch handler
    const handleQuickRestock = (productId) => {
        const quantity = prompt("Enter quantity to add (New Batch):")
        if (!quantity) return
        const expiry = prompt("Enter Expiry Date (YYYY-MM-DD):", format(new Date(new Date().setFullYear(new Date().getFullYear() + 1)), 'yyyy-MM-dd'))

        addBatch({
            id: Date.now().toString(),
            productId,
            batchNumber: `LOT-${Date.now().toString().slice(-4)}`,
            quantity: parseInt(quantity),
            expiryDate: expiry
        })
    }

    const handleAddProduct = (e) => {
        e.preventDefault()
        if (!newProduct.name || !newProduct.price) return

        addProduct({
            id: Date.now().toString(),
            ...newProduct,
            price: parseFloat(newProduct.price)
        })

        setIsAddOpen(false)
        setNewProduct({
            name: '',
            category: '',
            price: '',
            barcode: '',
            image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=100&q=80'
        })
    }

    return (
        <div className="p-6 max-w-7xl mx-auto relative">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Inventory Management</h1>
                <Button onClick={() => setIsAddOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    New Product
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 font-medium mb-1">Total Products</h3>
                    <p className="text-3xl font-bold">{products.length}</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 font-medium mb-1">Total Stock Value</h3>
                    <p className="text-3xl font-bold text-primary">
                        ${batches.reduce((acc, b) => {
                            const p = products.find(p => p.id === b.productId)
                            return acc + (b.quantity * (p ? p.price : 0))
                        }, 0).toFixed(2)}
                    </p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 font-medium mb-1">Low Stock Alerts</h3>
                    <p className="text-3xl font-bold text-red-500">
                        {products.filter(p => getProductStock(p.id) < 10).length}
                    </p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold">Stock Overview</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-sm font-medium text-gray-500">Product Name</th>
                                <th className="px-6 py-4 text-sm font-medium text-gray-500">SKU / Barcode</th>
                                <th className="px-6 py-4 text-sm font-medium text-gray-500">Total Stock</th>
                                <th className="px-6 py-4 text-sm font-medium text-gray-500">Batches</th>
                                <th className="px-6 py-4 text-sm font-medium text-gray-500">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {products.map(product => (
                                <tr key={product.id} className="hover:bg-gray-50/50">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{product.name}</div>
                                        <div className="text-sm text-gray-400">{product.category}</div>
                                    </td>
                                    <td className="px-6 py-4 font-mono text-sm text-gray-600">
                                        {product.barcode}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`font-bold ${getProductStock(product.id) < 10 ? 'text-red-500' : 'text-gray-900'}`}>
                                            {getProductStock(product.id)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            {batches.filter(b => b.productId === product.id).map(batch => {
                                                const status = getExpiryStatus(batch.expiryDate)
                                                return (
                                                    <div key={batch.id} className="flex items-center gap-2 text-xs">
                                                        <span className="font-mono text-gray-500">{batch.batchNumber}:</span>
                                                        <span className="font-bold">{batch.quantity}</span>
                                                        <span className={`px-1.5 py-0.5 rounded-full ${status.color}`}>
                                                            Exp: {batch.expiryDate}
                                                        </span>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <Button size="sm" variant="outline" onClick={() => handleQuickRestock(product.id)}>
                                            Restock
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Product Modal */}
            {isAddOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-slide-up">
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                            <h2 className="text-xl font-bold">Add New Product</h2>
                            <button onClick={() => setIsAddOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <form onSubmit={handleAddProduct} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                    value={newProduct.name}
                                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                                    <input
                                        required
                                        type="number"
                                        step="0.01"
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                        value={newProduct.price}
                                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                        value={newProduct.category}
                                        onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Barcode</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                    value={newProduct.barcode}
                                    onChange={(e) => setNewProduct({ ...newProduct, barcode: e.target.value })}
                                    placeholder="Scan or type..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                    value={newProduct.image}
                                    onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                                />
                            </div>

                            <div className="pt-4 flex gap-3">
                                <Button type="button" variant="ghost" className="flex-1" onClick={() => setIsAddOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" className="flex-1">
                                    Save Product
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
