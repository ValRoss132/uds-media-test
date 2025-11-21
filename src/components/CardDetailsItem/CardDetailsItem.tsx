import type React from "react";
import { Icon } from "../Icon";

import type { ReactNode } from "react";

import styles from "./CardDetailsItem.module.scss";

type CardDetailsItemProps = {
    className?: string;
    icon: "subway" | "route" | "point";
    children: ReactNode;
};

export const CardDetailsItem: React.FC<CardDetailsItemProps> = ({ className, icon, children }) => (
    <div className={`${styles.detailsItemWrapper} ${className ?? ""}`}>
        <Icon name={icon} className={styles.cardDetailsIcon} />
        <span className={styles.detailsItemText}>{children}</span>
    </div>
);
