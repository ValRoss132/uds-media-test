type IconProps = {
    name: "subway" | "point" | "route" | "heart" | "stars" | "stars-filled" | "pic" | "cam" | "360" | "home";
    className?: string;
};

export const Icon = ({ name, className }: IconProps) => {
    return (
        <svg className={className}>
            <use href={`#icon-${name}`}></use>
        </svg>
    );
};
