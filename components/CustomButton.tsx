"use client"
import React from "react";
import image from 'next/image';
import {CustomeButtonProps} from "@/types";

const CustomButton = ({title, btnType, containerStyles, handleClick}: CustomeButtonProps) => {
    return (
        <>
            <button
                className={`flex cursor-pointer flex-row relative justify-center items-center py-3 px-6 outline-none ${containerStyles}`}
                type={btnType || "button"}
                onClick={handleClick}
            >
                <span className={'flex-1'}>
                    {title}
                </span>
            </button>
        </>
    );
};

export default CustomButton;
