import { Facebook, Twitter, Instagram, Youtube, Send } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                                F
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-primary to-emerald-700 bg-clip-text text-transparent">
                                FreshMart
                            </span>
                        </div>
                        <p className="text-gray-500 leading-relaxed">
                            We deliver the freshest produce and groceries directly from local farms to your doorstep. Quality guaranteed.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-colors">
                                <Youtube className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">About Us</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Our Farmers</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Blog Post</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Contact Us</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">FAQs</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 mb-6">Categories</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Fresh Vegetables</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Fresh Fruits</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Medicine & Health</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Dairy & Cheese</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Meats & Seafood</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 mb-6">Newsletter</h4>
                        <p className="text-gray-500 mb-6">
                            Subscribe to our newsletter to get updates about our grand offers.
                        </p>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-3 rounded-full bg-gray-50 border border-transparent focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                            />
                            <button className="absolute right-1.5 top-1.5 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white hover:bg-emerald-600 transition-colors shadow-md">
                                <Send className="w-4 h-4 ml-0.5" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-400 text-sm">
                        © 2024 FreshMart. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-400 hover:text-primary text-sm">Privacy Policy</a>
                        <a href="#" className="text-gray-400 hover:text-primary text-sm">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
