import React from "react";

import styles from "./MediaControlGroup.module.scss";
import { Icon } from "../Icon";

type MediaControlGroupProps = {
    className?: string;
};

const ICONS: { name: "pic" | "360" | "cam" }[] = [
    {
        name: "pic",
    },
    {
        name: "360",
    },
    {
        name: "cam",
    },
];

export const MediaControlsGroup: React.FC<MediaControlGroupProps> = ({ className }) => {
    return (
        <div className={className}>
            <div className={styles.controlsGroupWrapper}>
                {ICONS.map(({ name }) => (
                    <Icon className={styles.controlsGroupItem} key={name} name={name} />
                ))}
            </div>
        </div>
    );
};
