export type BadgeVariant = 'success' | 'warning' | 'danger' | 'neutral';

interface StatusBadgeProps {
    label: string;
    variant: BadgeVariant;
}

export function StatusBadge({ label, variant }: StatusBadgeProps) {
    return <span className={`status-badge badge-${variant}`}>{label}</span>;
}