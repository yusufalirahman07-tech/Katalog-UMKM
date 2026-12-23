export interface Category {
    id: number
    name: string
}

export type CreateCategoryInput = Omit<Category, 'id'>
