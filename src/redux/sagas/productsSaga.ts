import { call, put, takeEvery } from 'redux-saga/effects'
import {
  searchProductsRequest,
  searchProductsSuccess,
  searchProductsFailure,
  Product,
} from '../slices/productsSlice'

interface DummyJsonProduct {
  id: number
  title: string
  price: number
  thumbnail: string
  description: string
  rating: number
}

function* searchProducts(action: ReturnType<typeof searchProductsRequest>) {
  try {
    const query = action.payload

    const response: Response = yield call(fetch, `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`)
    }

    const data: { products: DummyJsonProduct[] } = yield call(() => response.json())

    const results: Product[] = data.products.map((item: DummyJsonProduct) => ({
      id: item.id.toString(),
      title: item.title,
      titleEs: item.title, // Same as English (could add translation API here)
      price: item.price,
      image: item.thumbnail,
      rating: item.rating,
      description: item.description,
      descriptionEs: item.description, // Same as English (could add translation API here)
    }))

    yield put(searchProductsSuccess(results))
  } catch (error) {
    yield put(
      searchProductsFailure(
        error instanceof Error ? error.message : 'Failed to fetch products'
      )
    )
  }
}

export function* productsSaga() {
  yield takeEvery(searchProductsRequest.type, searchProducts)
}
