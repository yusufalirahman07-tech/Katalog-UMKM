export function formatMinOrder(amount: number): string {
    if (amount === 0) {
        return 'Tanpa minimal order';
    }

    const formattedAmount = new Intl.NumberFormat('id-ID', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);

    return `Min. order Rp ${formattedAmount}`;
}