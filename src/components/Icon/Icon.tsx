import type React from "react";

type IconProps = {
    name: "subway" | "point" | "route" | "heart" | "stars" | "stars-filled" | "pic" | "cam" | "360" | "home";
    width?: number;
    height?: number;
    className?: string;
};

export const Icon: React.FC<IconProps> = ({ name, className, width = 20, height = 20 }) => {
    return (
        <svg className={className} width={width} height={height}>
            <use href={`#icon-${name}`} width={width} height={height}></use>
        </svg>
    );
};
