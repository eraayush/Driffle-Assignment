'use client'

import { getTranslation } from '@/utils/translations'
import type { Language } from '@/redux/slices/languageSlice'

interface FooterProps {
  language: Language
}

export function Footer({ language }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-200 border-t border-slate-800 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="text-center sm:text-left">
            <h4 className="font-semibold text-white mb-3">
              {getTranslation('products', language)}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {language === 'en' ? 'Electronics' : 'Electrónica'}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {language === 'en' ? 'Accessories' : 'Accesorios'}
                </a>
              </li>
            </ul>
          </div>

          <div className="text-center sm:text-left">
            <h4 className="font-semibold text-white mb-3">
              {language === 'en' ? 'Company' : 'Empresa'}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {getTranslation('about', language)}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {getTranslation('contact', language)}
                </a>
              </li>
            </ul>
          </div>

          <div className="text-center sm:text-left">
            <h4 className="font-semibold text-white mb-3">
              {language === 'en' ? 'Legal' : 'Legal'}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {getTranslation('privacy', language)}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {language === 'en' ? 'Terms' : 'Términos'}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-sm">
          <p>{getTranslation('footer', language)}</p>
        </div>
      </div>
    </footer>
  )
}
