export type MerchantTier = 'reguler' | 'unggulan' | 'verified';

export interface merchant {
    id: number;
    sku: string;
    name: string;
    city: string;
    tier: MerchantTier;
    rating: number;
    is_open: boolean;
    min_order: number;
    promo_text?: string;


}