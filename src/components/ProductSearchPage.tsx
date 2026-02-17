'use client'

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState, AppDispatch } from '@/redux/store'
import { initializeLanguage, changeLanguage } from '@/redux/slices/languageSlice'
import { searchProductsRequest, clearProducts } from '@/redux/slices/productsSlice'
import { getTranslation } from '@/utils/translations'
import { getInitializeLanguage, saveLanguage } from '@/utils/detectLanguage'
import type { Language } from '@/redux/slices/languageSlice'
import { Header } from './Header'
import { SearchSection } from './SearchSection'
import { ProductGrid } from './ProductGrid'
import { Footer } from './Footer'

export function ProductSearchPage() {
  const dispatch = useDispatch<AppDispatch>()

  const { current: language } = useSelector((state: RootState) => state.language)
  const { items: products, loading } = useSelector((state: RootState) => state.products)

  const [isInitialized, setIsInitialized] = useState(false);

  const handleLanguageChange = (lang: Language) => {
    dispatch(changeLanguage(lang));
    saveLanguage(lang);
  }

  const handleSearch = (query: string) => {
    if (query.trim()) {
      dispatch(searchProductsRequest(query));
    } else {
      dispatch(clearProducts())
    }
  }

  useEffect(() => {
    const initialLang = getInitializeLanguage();
    dispatch(initializeLanguage(initialLang as Language))
    setIsInitialized(true)
  }, [dispatch])

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen from-slate-50 to-slate-100">
        <div className="text-lg font-semibold text-slate-600">
          {getTranslation('loading', 'en')}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen from-slate-50 to-slate-100">
      <Header key={language} language={language} onLanguageChange={handleLanguageChange} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <SearchSection key={language} language={language} onSearch={handleSearch} />

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-lg font-semibold text-slate-600">
              {getTranslation('loading', language)}
            </div>
          </div>
        ) : products.length > 0 ? (
          <ProductGrid products={products} language={language} />
        ) : (
          <div className="flex items-center justify-center py-12">
            <p className="text-lg text-slate-600">
              {getTranslation('noResults', language)}
            </p>
          </div>
        )}
      </main>

      <Footer language={language} />
    </div>
  )
}
