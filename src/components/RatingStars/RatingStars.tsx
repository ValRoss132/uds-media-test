import type React from "react";
import { StarIcon } from "../StarIcon";

import styles from "./RatingStars.module.scss";

type RatingStarsProps = {
    rating: number;
};

export const RatingStars: React.FC<RatingStarsProps> = ({ rating }) => {
    const starIndices = Array.from({ length: 5 }, (_, i) => i + 1);
    return (
        <div className={styles.ratingStars}>
            {starIndices.map((index) => {
                let fillPercentage = 0;

                if (rating >= index) {
                    fillPercentage = 100;
                } else if (rating > index - 1 && rating < index) {
                    fillPercentage = (rating - (index - 1)) * 100;
                }

                return (
                    <div className={styles.starsWrapper}>
                        <StarIcon key={index} fillPercentage={fillPercentage} />
                    </div>
                );
            })}
            <span className={styles.ratingValue}>{rating}</span>
        </div>
    );
};
