import {MouseEventHandler} from "react";

export interface CustomeButtonProps {
    title: string;
    btnType?: "button" | "submit";
    containerStyles?: string;
    handleClick?:
        MouseEventHandler<HTMLButtonElement>;
}