// src/api/product.ts
import type { CreateProductInput, product } from '../types/product'
import request from './http'

// Fungsi bersih dan terisolasi untuk mengambil daftar produk
export function getProducts(): Promise<product[]> {
    return request<product[]>({
        url: '/products',
        method: 'GET',
    })
}

export async function createProduct(
    data: CreateProductInput,
): Promise<product> {
    return await request<product>({
        method: 'POST',
        url: '/products',
        data: {
            ...data,
            created_at: new Date().toISOString(),
            id: Math.floor(Math.random() * 99999),
        },
    });
}
