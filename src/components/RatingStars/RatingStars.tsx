import type React from "react";
import { Icon } from "../Icon";

import styles from "./RatingStars.module.scss";

type RatingStarsProps = {
    className?: string;
    rating: number;
};

export const RatingStars: React.FC<RatingStarsProps> = ({ className, rating }) => {
    const fillWidth = `${(rating * 20).toFixed(2)}%`;
    return (
        <div className={`${styles.ratingStars} ${className ?? ""}`}>
            <div className={styles.starsContainer}>
                <Icon name="stars" className={styles.starsBase} width={96} height={16} />
                <div className={styles.starsFillWrapper} style={{ width: fillWidth }}>
                    <Icon name="stars-filled" className={styles.starsFill} width={96} height={16} />
                </div>
            </div>
            <span className={styles.ratingValue}>{rating}</span>
        </div>
    );
};
