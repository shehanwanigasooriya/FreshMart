import { motion } from 'framer-motion'
import { Button } from './ui/Button'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
            </div>

            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 text-center lg:text-left"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-medium text-sm mb-6">
                            Free Delivery on Your 1st Order 🚚
                        </span>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6">
                            Fresh Organic <br />
                            <span className="text-primary">Groceries</span> Delivered
                        </h1>
                        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            Experience the freshest produce, hand-picked and delivered straight to your doorstep within hours. Quality you can taste.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <Button size="lg" className="w-full sm:w-auto group">
                                Shop Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                View Deals
                            </Button>
                        </div>

                        <div className="mt-10 flex items-center justify-center lg:justify-start gap-8 text-gray-500 text-sm font-medium">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-primary" />
                                Fresh Guarantee
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-primary" />
                                No Hidden Fees
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-primary" />
                                24/7 Support
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex-1 relative"
                    >
                        <div className="relative z-10 bg-gradient-to-b from-gray-100 to-white rounded-[3rem] p-8 shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop"
                                alt="Fresh Groceries"
                                className="w-full h-full object-cover rounded-[2rem] shadow-sm transform hover:scale-[1.02] transition-transform duration-500"
                            />

                            {/* Floating Card 1 */}
                            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl">
                                    🥬
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Fresh Kale</p>
                                    <p className="font-bold text-gray-900">$2.99/lb</p>
                                </div>
                            </div>

                            {/* Floating Card 2 */}
                            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-slide-up" style={{ animationDelay: '0.6s' }}>
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-2xl">
                                    🍊
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Oranges</p>
                                    <p className="font-bold text-gray-900">$4.50/kg</p>
                                </div>
                            </div>

                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
