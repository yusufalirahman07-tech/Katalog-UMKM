export type MerchantTier = 'reguler' | 'unggulan' | 'verified'

export interface Merchant {
    id: number
    name: string
    city: string
    tier: MerchantTier
    min_order: number
    promo_text?: string
    rating: number
    is_open: boolean
}

export interface MerchantFormValues {
    name: string
    city: string
    tier: MerchantTier
    min_order: string
    promo_text: string
    agree: boolean
}

export interface CreateMerchantInput {
    name: string
    city: string
    tier: MerchantTier
    min_order: number
    promo_text?: string
    is_open: boolean
    rating: number
}