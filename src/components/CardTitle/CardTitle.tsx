import { useState, type ReactNode } from "react";
import { Icon } from "../Icon";

import type React from "react";

import styles from "./CardTitle.module.scss";

type CardTitleProps = {
    children: ReactNode;
    isFavorite: boolean;
};

export const CardTitle: React.FC<CardTitleProps> = ({ children, isFavorite: initialIsFavorite }) => {
    const [isFavorite, setIsFavorite] = useState<boolean>(initialIsFavorite);

    const toggleFavorite = () => {
        setIsFavorite((prev) => !prev);
    };

    return (
        <div className={styles.cardTitleWrapper}>
            <h3 className={`${styles.cardTitleText} ${isFavorite ? styles.favorite : ""}`}>{children}</h3>
            <button onClick={toggleFavorite}>
                <Icon
                    className={`${styles.cardTitleIcon} ${isFavorite ? styles.favorite : ""}`}
                    name="heart"
                    width={24}
                    height={22}
                />
            </button>
        </div>
    );
};
