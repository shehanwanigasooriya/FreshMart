import { Plus } from 'lucide-react'
import { Button } from './ui/Button'
import { motion } from 'framer-motion'

export default function ProductCard({ product }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
        >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-50 mb-4">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm">
                    {product.category}
                </div>

                {product.discount && (
                    <div className="absolute top-3 right-3 bg-secondary text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                        -{product.discount}%
                    </div>
                )}

                <button className="absolute bottom-3 right-3 bg-white text-gray-900 p-3 rounded-full shadow-lg translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:text-white">
                    <Plus className="w-5 h-5" />
                </button>
            </div>

            <div className="px-2">
                <div className="flex items-start justify-between mb-2">
                    <div>
                        <h3 className="font-bold text-gray-900 text-lg group-hover:text-primary transition-colors">
                            {product.name}
                        </h3>
                        <p className="text-sm text-gray-500">{product.weight}</p>
                    </div>
                    <div className="text-right">
                        <p className="font-bold text-lg text-primary">${product.price}</p>
                        {product.originalPrice && (
                            <p className="text-sm text-gray-400 line-through">${product.originalPrice}</p>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                            key={star}
                            className={`w-4 h-4 ${star <= product.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    ))}
                    <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
                </div>

                <Button className="w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" variant="outline" size="sm">
                    Add to Cart
                </Button>
            </div>
        </motion.div>
    )
}
