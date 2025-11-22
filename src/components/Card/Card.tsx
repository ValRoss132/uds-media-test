import type React from "react";
import type { ICard } from "../../mocks/mockCards";
import { RatingStars } from "../RatingStars";
import { CardDetails } from "../CardDetails";
import { CardTitle } from "../CardTitle";
import { CardImageWrapper } from "../CardImageWrapper/CardImageWrapper";

import styles from "./Card.module.scss";

type CardProps = {
    className?: string;
    data: ICard;
};

export const Card: React.FC<CardProps> = ({ className, data }) => {
    return (
        <article className={`${styles.cardContainer} ${className ?? ""}`}>
            <CardImageWrapper src={data.img} description={data.description} />
            <div className={styles.cardInfo}>
                <CardTitle isFavorite={data.isFavorite}>{data.title}</CardTitle>
                {data.showLinkButton && <button className={styles.cardButton}>Перейти</button>}
                <CardDetails address={data.address} subway={data.subway} distance={data.distance} />
                <RatingStars rating={data.rating} />
            </div>
        </article>
    );
};
