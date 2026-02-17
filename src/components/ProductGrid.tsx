'use client'

import { getTranslation } from '@/utils/translations'
import type { Language } from '@/redux/slices/languageSlice'
import type { Product } from '@/redux/slices/productsSlice'
import { ShoppingCart, Star } from 'lucide-react'
import Image from 'next/image'

interface ProductGridProps {
  products: Product[]
  language: Language
}

export function ProductGrid({ products, language }: ProductGridProps) {
  console.log('Rendering ProductGrid with products:', products, 'and language:', language) // Debug log

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products && products?.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all overflow-hidden group"
        >
          <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-100">
            <Image
              src={product?.image}
              alt={language === 'en' ? product.title : product.titleEs}
              fill
              className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
              <Star className="w-4 h-4 fill-current" />
              {product.rating}
            </div>
          </div>

          <div className="p-5">
            <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
              {language === 'en' ? product.title : product.titleEs}
            </h3>

            <p className="text-sm text-slate-600 mb-4 line-clamp-2">
              {language === 'en'
                ? product.description
                : product.descriptionEs}
            </p>

            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-blue-600">
                ${product.price.toFixed(2)}
              </div>
              <button className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors shadow-md hover:shadow-lg">
                <ShoppingCart className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
