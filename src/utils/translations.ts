export const translations = {
  en: {
    search: 'Search Products',
    searchPlaceholder: 'Search for products...',
    price: 'Price',
    products: 'Products',
    about: 'About',
    contact: 'Contact',
    privacy: 'Privacy',
    noResults: 'No products found',
    loading: 'Loading...',
    selectLanguage: 'Select Language',
    english: 'English',
    spanish: 'Español',
    header: 'Product Search',
    footer: 'Copyright © 2024. All rights reserved.',
  },
  
  es: {
    search: 'Buscar Productos',
    searchPlaceholder: 'Buscar productos...',
    price: 'Precio',
    products: 'Productos',
    about: 'Acerca de',
    contact: 'Contacto',
    privacy: 'Privacidad',
    noResults: 'No se encontraron productos',
    loading: 'Cargando...',
    selectLanguage: 'Seleccionar Idioma',
    english: 'English',
    spanish: 'Español',
    header: 'Búsqueda de Productos',
    footer: 'Derechos de autor © 2024. Todos los derechos reservados.',
  },
}

export const getTranslation = (key: keyof typeof translations.en, language: 'en' | 'es') => {
  return translations[language][key] || translations.en[key]
}
