import { useEffect, useState } from 'react'
import { deleteMerchant, getMerchants } from '../api/merchants'
import { MerchantList } from '../components/MerchantList'
import type { Merchant } from '../types/merchant'

type StatusFilter = 'semua' | 'buka' | 'tutup'

export function MerchantsPage() {
    const [merchants, setMerchants] = useState<Merchant[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('semua')
    const [favoriteIds, setFavoriteIds] = useState<number[]>([])

    useEffect(() => {
        let ignore = false
        setIsLoading(true)
        setErrorMessage(null)

        getMerchants()
            .then((data) => {
                if (!ignore) {
                    setMerchants(data)
                }
            })
            .catch((error: unknown) => {
                if (!ignore) {
                    const message =
                        error instanceof Error ? error.message : 'Gagal memuat data mitra dari server.'
                    setErrorMessage(message)
                }
            })
            .finally(() => {
                if (!ignore) {
                    setIsLoading(false)
                }
            })

        return () => {
            ignore = true
        }
    }, [])

    const filteredMerchants = merchants.filter((merchant) => {
        if (statusFilter === 'buka') return merchant.is_open
        if (statusFilter === 'tutup') return !merchant.is_open
        return true
    })

    useEffect(() => {
        const previousTitle = document.title
        document.title = `Direktori Mitra (${filteredMerchants.length})`

        return () => {
            document.title = previousTitle.startsWith('Direktori Mitra')
                ? 'Katalog UMKM'
                : previousTitle
        }
    }, [filteredMerchants.length])

    if (isLoading) {
        return <p>Sedang memuat data mitra...</p>
    }

    if (errorMessage) {
        return <p role="alert">{errorMessage}</p>
    }

    const handleToggleFavorite = (merchantId: number) => {
        setFavoriteIds((prev) =>
            prev.includes(merchantId)
                ? prev.filter((id) => id !== merchantId)
                : [...prev, merchantId]
        )
    }

    const handleDeleteMerchant = async (id: number) => {
        try {
            await deleteMerchant(id)
            setMerchants((prev) => prev.filter((item) => item.id !== id))
            setFavoriteIds((prev) => prev.filter((favId) => favId !== id))
        } catch (error) {
            alert(error instanceof Error ? error.message : 'Gagal menghapus mitra')
        }
    }

    const openFilteredCount = filteredMerchants.filter((m) => m.is_open).length

    return (
        <main>
            <h1>Direktori Mitra UMKM</h1>
            <div role="group" aria-label="Filter status mitra">
                <button
                    type="button"
                    className={statusFilter === 'semua' ? 'filter-btn active' : 'filter-btn'}
                    onClick={() => setStatusFilter('semua')}
                >
                    Semua
                </button>
                <button
                    type="button"
                    className={statusFilter === 'buka' ? 'filter-btn active' : 'filter-btn'}
                    onClick={() => setStatusFilter('buka')}
                >
                    Buka
                </button>
                <button
                    type="button"
                    className={statusFilter === 'tutup' ? 'filter-btn active' : 'filter-btn'}
                    onClick={() => setStatusFilter('tutup')}
                >
                    Tutup
                </button>
            </div>

            <p>Favorit: {favoriteIds.length} mitra</p>
            <p className="merchant-summary">
                Menampilkan {filteredMerchants.length} mitra ({openFilteredCount} sedang buka)
            </p>

            {filteredMerchants.length === 0 ? (
                <p className="empty-state">Tidak ada mitra yang sesuai dengan filter yang dipilih.</p>
            ) : (
                <MerchantList
                    merchants={filteredMerchants}
                    favoriteIds={favoriteIds}
                    onToggleFavorite={handleToggleFavorite}
                    onDelete={handleDeleteMerchant}
                />
            )}
        </main>
    )
}