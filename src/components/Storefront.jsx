import { Button } from './ui/Button'
import { ArrowRight } from 'lucide-react'
import Hero from './Hero'
import ProductCard from './ProductCard'
import { useStore } from '../store/useStore'

export default function Storefront() {
    const { products } = useStore()

    // Use store products instead of hardcoded constants if available, or mix
    const featuredProducts = products.slice(0, 4)

    return (
        <>
            <Hero />

            {/* Categories Preview */}
            <section className="py-12">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { name: 'Vegetables', icon: '🥕', color: 'bg-green-100 text-green-700' },
                            { name: 'Fresh Fruits', icon: '🍎', color: 'bg-red-100 text-red-700' },
                            { name: 'Dairy Products', icon: '🥛', color: 'bg-blue-100 text-blue-700' },
                            { name: 'Meat & Fish', icon: '🥩', color: 'bg-orange-100 text-orange-700' },
                        ].map((cat, idx) => (
                            <div key={idx} className={`${cat.color} p-6 rounded-2xl flex items-center gap-4 cursor-pointer hover:shadow-md transition-all hover:-translate-y-1`}>
                                <span className="text-3xl">{cat.icon}</span>
                                <span className="font-bold text-lg">{cat.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <span className="text-primary font-bold tracking-wider text-sm">FRESH FROM FARM</span>
                            <h2 className="text-3xl md:text-4xl font-bold mt-2">Featured Products</h2>
                        </div>
                        <Button variant="ghost" className="hidden md:flex">
                            View All <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={{
                                ...product,
                                rating: 5,
                                reviews: 10,
                                weight: '1kg' // Mock data for now
                            }} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-20 bg-primary/5">
                <div className="container mx-auto px-6">
                    <div className="bg-primary rounded-[2.5rem] p-12 relative overflow-hidden text-center text-white">
                        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">Stay Home & Get Your Daily Needs From Our Shop</h2>
                            <p className="text-emerald-100 text-lg mb-8">Start You're Daily Shopping with FreshMart</p>

                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    className="px-6 py-4 rounded-full text-gray-900 w-full sm:w-96 outline-none focus:ring-4 focus:ring-emerald-300"
                                />
                                <Button size="lg" className="bg-gray-900 text-white hover:bg-gray-800 border-none shadow-xl">
                                    Subscribe
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
