import React from "react";

import styles from "./MediaControlGroup.module.scss";
import { Icon } from "../Icon";

type MediaControlGroupProps = {
    className?: string;
};

const ICONS: { name: "pic" | "360" | "cam"; width: number; height: number }[] = [
    {
        name: "pic",
        width: 22,
        height: 19,
    },
    {
        name: "360",
        width: 22,
        height: 22,
    },
    {
        name: "cam",
        width: 22,
        height: 14,
    },
];

export const MediaControlsGroup: React.FC<MediaControlGroupProps> = ({ className }) => {
    return (
        <div className={className}>
            <div className={styles.controlsGroupWrapper}>
                {ICONS.map(({ name, width, height }) => (
                    <Icon className={styles.controlsGroupItem} key={name} name={name} width={width} height={height} />
                ))}
            </div>
        </div>
    );
};
