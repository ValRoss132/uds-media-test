import type React from "react";
import { Icon } from "../Icon";

import styles from "./RatingStars.module.scss";

type RatingStarsProps = {
    className?: string;
    rating: number;
};

export const RatingStars: React.FC<RatingStarsProps> = ({ className, rating }) => (
    <div className={`${styles.ratingStars} ${className ?? ""}`}>
        <div className={styles.starsContainer}>
            <Icon name="stars" className={styles.starsBase} />
            <div className={styles.starsFillWrapper} style={{ width: `${rating * 20}%` }}>
                <Icon name="stars-filled" className={styles.starsFill} />
            </div>
        </div>
        <span className={styles.ratingValue}>{rating}</span>
    </div>
);
