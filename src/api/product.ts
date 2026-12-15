// src/api/products.ts
import type { product } from '../types/product'
import { fetchJson } from './http'

// Fungsi bersih dan terisolasi untuk mengambil daftar produk
export function getProducts(): Promise<product[]> {
    return fetchJson<product[]>('/products')
}

