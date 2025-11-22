import React from "react";

import styles from "./CardList.module.scss";
import { mockCards } from "../../mocks/mockCards";
import { Card } from "../Card/Card";

export const CardList: React.FC = () => {
    return (
        <section className={styles.cardList}>
            {mockCards.map((card) => (
                <Card data={card} key={card.id} />
            ))}
        </section>
    );
};
