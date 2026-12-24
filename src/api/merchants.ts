import { fetchJson } from './http'
import type { CreateMerchantInput, Merchant } from '../types/merchant'

export function getMerchants(): Promise<Merchant[]> {
    return fetchJson<Merchant[]>('/merchants')
}

export function createMerchant(input: CreateMerchantInput): Promise<Merchant> {
    return fetchJson<Merchant>('/merchants', {
        method: 'POST',
        data: input,
    })
}

export function deleteMerchant(id: number): Promise<void> {
    return fetchJson<void>(`/merchants/${id}`, {
        method: 'DELETE',
    })
}

