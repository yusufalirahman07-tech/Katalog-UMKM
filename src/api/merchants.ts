import { fetchJson } from './http'
import type { Merchant } from '../types/merchant'

export function getMerchants(): Promise<Merchant[]> {
    return fetchJson<Merchant[]>('/merchants')
}