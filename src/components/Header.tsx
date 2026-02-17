'use client'

import { getTranslation } from '@/utils/translations'
import type { Language } from '@/redux/slices/languageSlice'
import { useEffect } from 'react'
import { Globe } from 'lucide-react'


interface HeaderProps {
  language: Language
  onLanguageChange: (language: Language) => void
}

export function Header({ language, onLanguageChange }: HeaderProps) {

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              {getTranslation('header', language)}
            </h1>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => onLanguageChange('en')}
              className={`px-4 py-2 rounded font-medium transition-all ${
                language === 'en'
                  ? 'bg-white text-blue-600 shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              aria-label="Switch to English"
            >
              EN
            </button>
            <button
              onClick={() => onLanguageChange('es')}
              className={`px-4 py-2 rounded font-medium transition-all ${
                language === 'es'
                  ? 'bg-white text-blue-600 shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              aria-label="Switch to Spanish"
            >
              ES
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
