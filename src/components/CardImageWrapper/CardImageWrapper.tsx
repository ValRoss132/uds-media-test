import React from "react";

import styles from "./CardImageWrapper.module.scss";
import { MediaControlsGroup } from "../MediaControlsGroup";
import { Icon } from "../Icon";
import { ImageDescription } from "../ImageDescription";

type CardImageWrapperProps = {
    src: string;
    alt?: string;
    description?: string;
};

export const CardImageWrapper: React.FC<CardImageWrapperProps> = ({ src, alt, description }) => {
    return (
        <div className={styles.imageWrapper}>
            <img className={styles.image} src={src} alt={alt} />
            <MediaControlsGroup className={styles.imageControlsGroup} />
            <button className={styles.homeButton}>
                <Icon name="home" width={36} height={36} />
            </button>
            {description && <ImageDescription className={styles.imageDescription}>{description}</ImageDescription>}
        </div>
    );
};
