import type { Merchant } from '../types/merchant';
import { MerchantCard } from './MerchantCard';

interface MerchantListProps {
    merchants: Merchant[];
}

export function MerchantList({ merchants }: MerchantListProps) {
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
                    <MerchantCard key={merchant.id} merchant={merchant} />
                ))}
            </div>
        </section>
    );
}
