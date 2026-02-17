'use client'

import { useState } from 'react'
import { getTranslation } from '@/utils/translations'
import type { Language } from '@/redux/slices/languageSlice'
import { Search, X } from 'lucide-react'

interface SearchSectionProps {
  language: Language
  onSearch: (query: string) => void
}

export function SearchSection({ language, onSearch }: SearchSectionProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchQuery)
  }

  const handleClear = () => {
    setSearchQuery('')
    onSearch('')
  }

  return (
    <section className="mb-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          {getTranslation('search', language)}
        </h2>
        <p className="text-slate-600">
          {language === 'en'
            ? 'Find the products you are looking for'
            : 'Encuentra los productos que estás buscando'}
        </p>
      </div>

      <form onSubmit={handleSearch} className="w-full flex flex-col sm:flex-row items-center justify-center gap-3">
        <div className="relative w-full flex-1 max-w-lg">
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            <Search className="w-5 h-5 text-slate-400" />
          </div>
  
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={getTranslation('searchPlaceholder', language)}
            className="w-full pl-12 pr-12 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label="Clear search"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <button
          type="submit"
          className="w-full h-13 sm:w-auto bg-linear-to-r px-4 from-blue-500 to-cyan-500 text-white font-semibold py-3 rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg hover:shadow-xl"
        >
          {getTranslation('search', language)}
        </button>
      </form>
    </section>
  )
}
