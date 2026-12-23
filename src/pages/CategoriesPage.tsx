import { useEffect, useState, type FormEvent } from 'react'
import { createCategory, deleteCategory, getCategories } from '../api/categories'
import type { Category } from '../types/category'

export function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([])
    const [name, setName] = useState('')
    const [isLoading, setIsLoading] = useState(true)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)
    const [formError, setFormError] = useState<string | null>(null)

    useEffect(() => {
        let ignore = false

        getCategories()
            .then((data) => {
                if (!ignore) {
                    setCategories(data)
                }
            })
            .catch((error: unknown) => {
                if (!ignore) {
                    setErrorMessage(
                        error instanceof Error
                            ? error.message
                            : 'Gagal memuat data kategori dari server.'
                    )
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

    async function handleCreateCategory(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const trimmedName = name.trim()
        if (!trimmedName) {
            setFormError('Nama kategori wajib diisi.')
            return
        }

        setIsSubmitting(true)
        setFormError(null)

        try {
            const newCategory = await createCategory({ name: trimmedName })
            setCategories((prev) => [...prev, newCategory])
            setName('')
        } catch (error) {
            setFormError(
                error instanceof Error ? error.message : 'Gagal menambahkan kategori.'
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    async function handleDeleteCategory(category: Category) {
        const isConfirmed = window.confirm(
            `Apakah Anda yakin ingin menghapus kategori "${category.name}"?`
        )
        if (!isConfirmed) return

        try {
            await deleteCategory(category.id)
            setCategories((prev) => prev.filter((item) => item.id !== category.id))
        } catch (error) {
            alert(
                error instanceof Error ? error.message : 'Gagal menghapus kategori.'
            )
        }
    }

    if (isLoading) {
        return <p className="loading-state">Sedang memuat data kategori...</p>
    }

    if (errorMessage) {
        return (
            <p role="alert" className="error-state">
                {errorMessage}
            </p>
        )
    }

    return (
        <section className="category-section" aria-label="Kelola Kategori UMKM">
            <h2>Kategori UMKM</h2>

            <form className="category-form" onSubmit={handleCreateCategory} noValidate>
                <div className="category-input-row">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tambah kategori baru (misal: Minuman)"
                        aria-label="Nama kategori baru"
                        className={formError ? 'input-invalid' : undefined}
                    />
                    <button type="submit" className="btn-submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Menyimpan...' : 'Tambah Kategori'}
                    </button>
                </div>
                {formError && <p className="form-error">{formError}</p>}
            </form>

            {categories.length === 0 ? (
                <p className="empty-state">Belum ada kategori yang terdaftar.</p>
            ) : (
                <ul className="category-list">
                    {categories.map((category) => (
                        <li key={category.id} className="category-item">
                            <span>{category.name}</span>
                            <button
                                type="button"
                                className="btn-delete btn-delete-sm"
                                onClick={() => handleDeleteCategory(category)}
                            >
                                Hapus
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
