import type { Merchant, MerchantTier } from '../types/merchant';
import { formatMinOrder } from '../utils/merchantFormat';
import { StatusBadge, type BadgeVariant } from './StatusBadge';
import { RatingLabel } from './RatingLabel';

interface MerchantCardProps {
    merchant: Merchant;
    isFavorite?: boolean;
    onToggleFavorite?: () => void;
    onDelete?: (id: number) => void | Promise<void>;
}

const TIER_CONFIG: Record<
    MerchantTier,
    { label: string; variant: BadgeVariant }
> = {
    verified: { label: 'Verified', variant: 'success' },
    unggulan: { label: 'Unggulan', variant: 'warning' },
    reguler: { label: 'Reguler', variant: 'neutral' },
};

export function MerchantCard({
    merchant,
    isFavorite = false,
    onToggleFavorite,
    onDelete,
}: MerchantCardProps) {
    const tierInfo = TIER_CONFIG[merchant.tier];

    async function handleDeleteClick() {
        if (!onDelete) return;

        const isConfirmed = window.confirm(
            `Apakah Anda yakin ingin menghapus "${merchant.name}"?`,
        );

        if (isConfirmed) {
            await onDelete(merchant.id);
        }
    }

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
                {onToggleFavorite && (
                    <button
                        type="button"
                        onClick={onToggleFavorite}
                        aria-label={isFavorite ? 'Hapus dari favorit' : 'Tambah ke favorit'}
                        aria-pressed={isFavorite}
                        style={{
                            marginLeft: 'auto',
                            border: '1px solid #cbd5e1',
                            borderRadius: '9999px',
                            padding: '0.2rem 0.6rem',
                            background: isFavorite ? '#ffe4e6' : '#ffffff',
                            color: isFavorite ? '#e11d48' : '#475569',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            lineHeight: 1,
                        }}
                    >
                        {isFavorite ? '♥' : '♡'}
                    </button>
                )}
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

            {onDelete && (
                <button
                    type="button"
                    className="btn-delete"
                    onClick={handleDeleteClick}
                >
                    Hapus
                </button>
            )}
        </article>
    );
}