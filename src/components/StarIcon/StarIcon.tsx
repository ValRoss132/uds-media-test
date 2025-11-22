import React, { type CSSProperties } from "react";
import { Icon } from "../Icon";

import styles from "./StarIcon.module.scss";

type StarIconProps = {
    fillPercentage: number;
};

const STAR_SIZE = 16;

export const StarIcon: React.FC<StarIconProps> = ({ fillPercentage }) => {
    return (
        <div className={styles.star} style={{ "--star-size": `${STAR_SIZE}px` } as CSSProperties}>
            <Icon name="star" width={STAR_SIZE} height={STAR_SIZE} />
            <div className={styles.starFilledWrapper} style={{ width: `${fillPercentage}%` }}>
                <Icon name="star-filled" width={STAR_SIZE} height={STAR_SIZE} />
            </div>
        </div>
    );
};
