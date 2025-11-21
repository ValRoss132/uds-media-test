import React, { type ReactNode } from "react";

import styles from "./ImageDescription.module.scss";

type ImageDescriptionProps = {
    className?: string;
    children: ReactNode;
};

export const ImageDescription: React.FC<ImageDescriptionProps> = ({ className, children }) => {
    return (
        <div className={className}>
            <p className={styles.descriptionText}>{children}</p>
        </div>
    );
};
