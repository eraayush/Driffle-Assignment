import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type Language = 'en' | 'es'

interface LanguageState {
  current: Language
  initialized: boolean
}

const initialState: LanguageState = {
  current: 'en',
  initialized: false,
}

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    initializeLanguage: (state, action: PayloadAction<Language>) => {
      state.current = action.payload
      state.initialized = true
    },
    changeLanguage: (state, action: PayloadAction<Language>) => {
      state.current = action.payload
    },
  },
})

export const { initializeLanguage, changeLanguage } = languageSlice.actions
export default languageSlice.reducer
export type { Language }
