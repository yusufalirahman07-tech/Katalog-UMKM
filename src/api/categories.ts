import { fetchJson } from './http'
import type { Category, CreateCategoryInput } from '../types/category'

export function getCategories(): Promise<Category[]> {
    return fetchJson<Category[]>('/categories')
}

export function createCategory(input: CreateCategoryInput): Promise<Category> {
    return fetchJson<Category>('/categories', {
        method: 'POST',
        data: input,
    })
}

export function deleteCategory(id: number): Promise<void> {
    return fetchJson<void>(`/categories/${id}`, {
        method: 'DELETE',
    })
}
