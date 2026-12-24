import type { Merchant } from '../types/merchant';
import { MerchantCard } from './MerchantCard';

interface MerchantListProps {
    merchants: Merchant[];
    favoriteIds?: number[];
    onToggleFavorite?: (merchantId: number) => void;
    onDelete?: (id: number) => void | Promise<void>;
}

export function MerchantList({
    merchants,
    favoriteIds,
    onToggleFavorite,
    onDelete,
}: MerchantListProps) {
    if (merchants.length === 0) {
        return (
            <p className="empty-state">Belum ada mitra UMKM yang terdaftar.</p>
        );
    }

    const openCount = merchants.filter((merchant) => merchant.is_open).length;

    // Salin array terlebih dahulu agar tidak memutasi props
    const sortedMerchants = [...merchants].sort(
        (a, b) => Number(b.is_open) - Number(a.is_open)
    );

    return (
        <section className="merchant-section">
            <p className="merchant-summary">
                Menampilkan {merchants.length} mitra ({openCount} sedang buka)
            </p>

            <div className="merchant-list">
                {sortedMerchants.map((merchant) => (
                    <MerchantCard
                        key={merchant.id}
                        merchant={merchant}
                        isFavorite={favoriteIds?.includes(merchant.id) ?? false}
                        onToggleFavorite={
                            onToggleFavorite ? () => onToggleFavorite(merchant.id) : undefined
                        }
                        onDelete={onDelete}
                    />
                ))}
            </div>
        </section>
    );
}
