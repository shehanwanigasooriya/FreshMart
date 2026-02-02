import { useStore } from '../../store/useStore'
import { startOfDay, format, subDays, isSameDay } from 'date-fns'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { TrendingUp, DollarSign, Package, ShoppingBag } from 'lucide-react'

export default function AnalyticsDashboard() {
    const { salesHistory, products } = useStore()

    // --- KPIs Calculation ---
    const today = new Date()
    const todaysSales = salesHistory
        .filter(sale => isSameDay(new Date(sale.date), today))
        .reduce((acc, sale) => acc + sale.total, 0)

    const totalRevenue = salesHistory.reduce((acc, sale) => acc + sale.total, 0)
    const totalOrders = salesHistory.length

    // --- Chart Data (Last 7 Days) ---
    const chartData = []
    for (let i = 6; i >= 0; i--) {
        const date = subDays(today, i)
        const daySales = salesHistory
            .filter(sale => isSameDay(new Date(sale.date), date))
            .reduce((acc, sale) => acc + sale.total, 0)

        chartData.push({
            name: format(date, 'MMM dd'),
            sales: daySales
        })
    }

    // --- Top Products ---
    const productSales = {}
    salesHistory.forEach(sale => {
        sale.items.forEach(item => {
            if (!productSales[item.productId]) {
                productSales[item.productId] = {
                    name: item.name,
                    qty: 0,
                    revenue: 0
                }
            }
            productSales[item.productId].qty += item.quantity
            productSales[item.productId].revenue += (item.price * item.quantity)
        })
    })

    // Sort by Qty descending and take top 5
    const topProducts = Object.values(productSales)
        .sort((a, b) => b.qty - a.qty)
        .slice(0, 5)

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Business Analytics</h1>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Today's Revenue</p>
                        <h3 className="text-3xl font-bold text-gray-900">${todaysSales.toFixed(2)}</h3>
                    </div>
                    <div className="p-3 bg-green-100 rounded-full text-green-600">
                        <DollarSign className="w-6 h-6" />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Total Orders</p>
                        <h3 className="text-3xl font-bold text-gray-900">{totalOrders}</h3>
                    </div>
                    <div className="p-3 bg-blue-100 rounded-full text-blue-600">
                        <ShoppingBag className="w-6 h-6" />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Total Lifetime Sales</p>
                        <h3 className="text-3xl font-bold text-gray-900">${totalRevenue.toFixed(2)}</h3>
                    </div>
                    <div className="p-3 bg-purple-100 rounded-full text-purple-600">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-lg mb-6">Revenue Trend (Last 7 Days)</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                                <Tooltip
                                    formatter={(value) => [`$${value}`, 'Revenue']}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="sales" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Top Products */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-lg mb-6">Top Selling Products</h3>
                    <div className="space-y-6">
                        {topProducts.length === 0 ? (
                            <p className="text-gray-400 text-sm">No sales data yet.</p>
                        ) : (
                            topProducts.map((p, idx) => (
                                <div key={idx} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-xs text-gray-600">
                                            {idx + 1}
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900 text-sm line-clamp-1">{p.name}</p>
                                            <p className="text-xs text-gray-500">{p.qty} units sold</p>
                                        </div>
                                    </div>
                                    <span className="font-bold text-sm text-primary">
                                        ${p.revenue.toFixed(2)}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
