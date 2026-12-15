import { useState, type ChangeEvent, type FormEvent } from 'react'
import type { Merchant, MerchantFormValues, MerchantTier } from '../types/merchant'
import { MerchantCard } from './MerchantCard'

interface MerchantFormProps {
    onSubmitMerchant: (merchant: Omit<Merchant, 'id'>) => void
}

type FormErrors = Partial<Record<keyof MerchantFormValues, string>>

const INITIAL_FORM_VALUES: MerchantFormValues = {
    name: '',
    city: '',
    tier: 'reguler',
    min_order: '',
    promo_text: '',
    agree: false,
}

export function MerchantForm({ onSubmitMerchant }: MerchantFormProps) {
    const [formValues, setFormValues] = useState<MerchantFormValues>(INITIAL_FORM_VALUES)
    const [errors, setErrors] = useState<FormErrors>({})

    const handleChange = (
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const target = event.target
        const name = target.name as keyof MerchantFormValues

        if (target instanceof HTMLInputElement && target.type === 'checkbox') {
            setFormValues((prev) => ({
                ...prev,
                [name]: target.checked,
            }))
        } else if (name === 'tier') {
            setFormValues((prev) => ({
                ...prev,
                tier: target.value as MerchantTier,
            }))
        } else {
            setFormValues((prev) => ({
                ...prev,
                [name]: target.value,
            }))
        }
    }

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const nextErrors: FormErrors = {}
        const trimmedName = formValues.name.trim()
        const trimmedCity = formValues.city.trim()
        const trimmedPromo = formValues.promo_text.trim()
        const parsedMinOrder = Number(formValues.min_order)
        const isMinOrderValid =
            formValues.min_order.trim() !== '' &&
            Number.isFinite(parsedMinOrder) &&
            parsedMinOrder >= 0

        if (!trimmedName) {
            nextErrors.name = 'Nama toko wajib diisi.'
        }

        if (!trimmedCity) {
            nextErrors.city = 'Kota wajib diisi.'
        }

        if (!isMinOrderValid) {
            nextErrors.min_order = 'Minimal order harus berupa angka minimal 0.'
        }

        if (!formValues.agree) {
            nextErrors.agree = 'Kamu harus menyetujui syarat kemitraan.'
        }

        setErrors(nextErrors)

        if (Object.keys(nextErrors).length > 0) {
            return
        }

        const newMerchantPayload: Omit<Merchant, 'id'> = {
            name: trimmedName,
            city: trimmedCity,
            tier: formValues.tier,
            min_order: parsedMinOrder,
            rating: 0,
            is_open: true,
            ...(trimmedPromo ? { promo_text: trimmedPromo } : {}),
        }

        onSubmitMerchant(newMerchantPayload)
        setFormValues(INITIAL_FORM_VALUES)
        setErrors({})
    }

    const parsedPreviewOrder = Number(formValues.min_order)
    const previewMinOrder =
        formValues.min_order.trim() !== '' &&
            Number.isFinite(parsedPreviewOrder) &&
            parsedPreviewOrder >= 0
            ? parsedPreviewOrder
            : 0

    const trimmedPreviewPromo = formValues.promo_text.trim()

    const previewMerchant: Merchant = {
        id: 0,
        name: formValues.name.trim() ? formValues.name : '(belum diisi)',
        city: formValues.city.trim() ? formValues.city : 'Kota belum diisi',
        tier: formValues.tier,
        min_order: previewMinOrder,
        rating: 0,
        is_open: true,
        ...(trimmedPreviewPromo ? { promo_text: trimmedPreviewPromo } : {}),
    }

    return (
        <section className="merchant-form-layout" aria-label="Form Pendaftaran Mitra UMKM">
            <form className="merchant-form" onSubmit={handleSubmit} noValidate>
                <h2>Daftar Mitra UMKM</h2>

                <div className="form-field">
                    <label htmlFor="merchant-name">Nama Toko</label>
                    <input
                        id="merchant-name"
                        name="name"
                        type="text"
                        value={formValues.name}
                        onChange={handleChange}
                        placeholder="Contoh: Kopi Nusantara"
                        className={errors.name ? 'input-invalid' : undefined}
                    />
                    {errors.name && <p className="form-error">{errors.name}</p>}
                </div>

                <div className="form-field">
                    <label htmlFor="merchant-city">Kota</label>
                    <input
                        id="merchant-city"
                        name="city"
                        type="text"
                        value={formValues.city}
                        onChange={handleChange}
                        placeholder="Contoh: Yogyakarta"
                        className={errors.city ? 'input-invalid' : undefined}
                    />
                    {errors.city && <p className="form-error">{errors.city}</p>}
                </div>

                <div className="form-field">
                    <label htmlFor="merchant-tier">Tier Kemitraan</label>
                    <select
                        id="merchant-tier"
                        name="tier"
                        value={formValues.tier}
                        onChange={handleChange}
                        className={errors.tier ? 'input-invalid' : undefined}
                    >
                        <option value="reguler">Reguler</option>
                        <option value="unggulan">Unggulan</option>
                        <option value="verified">Verified</option>
                    </select>
                    {errors.tier && <p className="form-error">{errors.tier}</p>}
                </div>

                <div className="form-field">
                    <label htmlFor="merchant-min-order">Minimal Order (Rp)</label>
                    <input
                        id="merchant-min-order"
                        name="min_order"
                        type="number"
                        min={0}
                        value={formValues.min_order}
                        onChange={handleChange}
                        placeholder="0"
                        className={errors.min_order ? 'input-invalid' : undefined}
                    />
                    {errors.min_order && <p className="form-error">{errors.min_order}</p>}
                </div>

                <div className="form-field">
                    <label htmlFor="merchant-promo">Info Promo (Opsional)</label>
                    <textarea
                        id="merchant-promo"
                        name="promo_text"
                        rows={3}
                        value={formValues.promo_text}
                        onChange={handleChange}
                        placeholder="Contoh: Gratis ongkir untuk pembelian pertama"
                        className={errors.promo_text ? 'input-invalid' : undefined}
                    />
                    {errors.promo_text && <p className="form-error">{errors.promo_text}</p>}
                </div>

                <div className="form-field form-checkbox-field">
                    <div className="checkbox-row">
                        <input
                            id="merchant-agree"
                            name="agree"
                            type="checkbox"
                            checked={formValues.agree}
                            onChange={handleChange}
                            className={errors.agree ? 'input-invalid' : undefined}
                        />
                        <label htmlFor="merchant-agree">Saya menyetujui syarat kemitraan</label>
                    </div>
                    {errors.agree && <p className="form-error">{errors.agree}</p>}
                </div>

                <button type="submit" className="btn-submit">
                    Daftarkan Mitra
                </button>
            </form>

            <aside className="merchant-preview" aria-label="Pratinjau Kartu Mitra">
                <h3>Pratinjau Langsung</h3>
                <MerchantCard merchant={previewMerchant} />
            </aside>
        </section>
    )
}