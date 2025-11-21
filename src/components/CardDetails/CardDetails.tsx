import type React from "react";
import { CardDetailsItem } from "../CardDetailsItem";

import styles from "./CardDetails.module.scss";

type CardDetailsProps = {
    address: string;
    subway: string;
    distance: string;
};

export const CardDetails: React.FC<CardDetailsProps> = ({ address, subway, distance }) => (
    <div className={styles.cardDetailsWrapper}>
        <CardDetailsItem icon="point">{address}</CardDetailsItem>
        <CardDetailsItem icon="subway">{subway}</CardDetailsItem>
        <CardDetailsItem icon="route">{distance}</CardDetailsItem>
    </div>
);
