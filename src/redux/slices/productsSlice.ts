import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Product {
  id: string
  title: string
  titleEs: string
  price: number
  image: string
  description: string
  descriptionEs: string
  rating: number
}

interface ProductsState {
  items: Product[]
  loading: boolean
  error: string | null
  searchQuery: string
}

const initialState: ProductsState = {
  items: [],
  loading: false,
  error: null,
  searchQuery: '',
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    searchProductsRequest: (state, action: PayloadAction<string>) => {
      state.loading = true
      state.error = null
      state.searchQuery = action.payload
    },
    searchProductsSuccess: (state, action: PayloadAction<Product[]>) => {
      state.loading = false
      state.items = action.payload
    },
    searchProductsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false
      state.error = action.payload
    },
    clearProducts: (state) => {
      state.items = []
      state.searchQuery = ''
    },
  },
})

export const {
  searchProductsRequest,
  searchProductsSuccess,
  searchProductsFailure,
  clearProducts,
} = productsSlice.actions

export default productsSlice.reducer
