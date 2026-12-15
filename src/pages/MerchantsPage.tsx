import { useEffect, useState } from 'react'
import { getMerchants } from '../api/merchants'
import { MerchantList } from '../components/MerchantList'
import type { Merchant } from '../types/merchant'

export function MerchantsPage() {
    const [merchants, setMerchants] = useState<Merchant[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)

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

    if (isLoading) {
        return <p>Sedang memuat data mitra...</p>
    }

    if (errorMessage) {
        return <p role="alert">{errorMessage}</p>
    }

    return (
        <main>
            <h1>Direktori Mitra UMKM</h1>
            <MerchantList merchants={merchants} />
        </main>
    )
}