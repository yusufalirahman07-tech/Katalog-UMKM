import type { merchant, MerchantTier } from '../types/merchant';
import { formatMinOrder } from '../utils/merchantFormat';
import { StatusBadge, type BadgeVariant } from './StatusBadge';
import { RatingLabel } from './RatingLabel';

interface MerchantCardProps {
    merchant: merchant;
}

const TIER_CONFIG: Record<
    MerchantTier,
    { label: string; variant: BadgeVariant }
> = {
    verified: { label: 'Verified', variant: 'success' },
    unggulan: { label: 'Unggulan', variant: 'warning' },
    reguler: { label: 'Reguler', variant: 'neutral' },
};

export function MerchantCard({ merchant }: MerchantCardProps) {
    const tierInfo = TIER_CONFIG[merchant.tier];

    return (
        <article
            className={`merchant-card ${!merchant.is_open ? 'merchant-closed' : ''}`}
        >
            <div className="merchant-badges">
                <StatusBadge
                    label={merchant.is_open ? 'Buka' : 'Tutup'}
                    variant={merchant.is_open ? 'success' : 'danger'}
                />
                <StatusBadge label={tierInfo.label} variant={tierInfo.variant} />
            </div>

            <h3 className="merchant-name">{merchant.name}</h3>
            <p className="merchant-city">📍 {merchant.city}</p>

            <div className="merchant-rating-row">
                <span className="merchant-rating">⭐ {merchant.rating.toFixed(1)}</span>
                <RatingLabel rating={merchant.rating} />
            </div>

            <p className="merchant-min-order">{formatMinOrder(merchant.min_order)}</p>

            {merchant.promo_text && (
                <div className="promo-box">🏷️ {merchant.promo_text}</div>
            )}
            <p className="merchant-sku">
                <small>Kode SKU: {merchant.sku}</small>
            </p>
        </article>
    );
}