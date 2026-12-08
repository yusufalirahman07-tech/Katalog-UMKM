interface RatingLabelProps {
    rating: number;
}

export function RatingLabel({ rating }: RatingLabelProps) {
    if (rating >= 4.5) {
        return (
            <span className="rating-label rating-high">
                Sangat Direkomendasikan
            </span>
        );
    }

    if (rating >= 4.0) {
        return <span className="rating-label rating-mid">Cukup Baik</span>;
    }

    return <span className="rating-label rating-low">Perlu Peningkatan</span>;
}