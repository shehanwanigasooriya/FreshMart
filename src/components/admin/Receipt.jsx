import React from 'react'

export const Receipt = React.forwardRef(({ cart, total, date }, ref) => {
    return (
        <div ref={ref} className="p-4 w-[80mm] mx-auto bg-white text-black font-mono text-xs leading-tight">
            <div className="text-center mb-4">
                <h1 className="text-lg font-bold">FreshMart</h1>
                <p>123 Grocery Lane</p>
                <p>Freshville, VF 99999</p>
                <p>Tel: (555) 123-4567</p>
            </div>

            <div className="border-b border-black border-dashed my-2"></div>

            <div className="flex justify-between mb-2">
                <span>Date: {new Date(date).toLocaleDateString()}</span>
                <span>Time: {new Date(date).toLocaleTimeString()}</span>
            </div>

            <div className="border-b border-black border-dashed my-2"></div>

            <table className="w-full text-left">
                <thead>
                    <tr>
                        <th className="py-1">Item</th>
                        <th className="py-1 text-right">Qty</th>
                        <th className="py-1 text-right">Price</th>
                    </tr>
                </thead>
                <tbody>
                    {cart.map((item, index) => (
                        <tr key={index}>
                            <td className="py-1 pr-2 truncate max-w-[40mm]">{item.name}</td>
                            <td className="py-1 text-right">{item.quantity}</td>
                            <td className="py-1 text-right">${(item.price * item.quantity).toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="border-b border-black border-dashed my-2"></div>

            <div className="flex justify-between font-bold text-sm">
                <span>TOTAL</span>
                <span>${total.toFixed(2)}</span>
            </div>

            <div className="text-center mt-6">
                <p>Thank you for shopping!</p>
                <p>Visit us again.</p>
                <div className="mt-2 text-[10px]">* Returns within 7 days *</div>
            </div>
        </div>
    )
})

Receipt.displayName = 'Receipt'
