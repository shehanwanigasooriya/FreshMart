import { ShoppingCart, Search, Menu } from 'lucide-react'
import { Button } from './ui/Button'
import { motion } from 'framer-motion'

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        >
            <div className="max-w-7xl mx-auto glass rounded-full px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                        F
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-primary to-emerald-700 bg-clip-text text-transparent">
                        FreshMart
                    </span>
                </div>

                <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
                    <a href="/" className="hover:text-primary transition-colors">Home</a>
                    <a href="/admin/inventory" className="hover:text-primary transition-colors">Inventory</a>
                    <a href="/admin/pos" className="hover:text-primary transition-colors">POS Terminal</a>
                    <a href="/admin/analytics" className="hover:text-primary transition-colors">Reports</a>
                </div>

                <div className="flex items-center gap-3">
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600">
                        <Search className="w-5 h-5" />
                    </button>

                    <div className="relative">
                        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600">
                            <ShoppingCart className="w-5 h-5" />
                        </button>
                        <span className="absolute top-0 right-0 w-4 h-4 bg-secondary text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                            2
                        </span>
                    </div>

                    <Button variant="primary" size="sm" className="hidden md:flex">
                        Sign In
                    </Button>

                    <button className="md:hidden p-2 hover:bg-gray-100 rounded-full text-gray-600">
                        <Menu className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </motion.nav>
    )
}
