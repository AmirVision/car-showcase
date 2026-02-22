"use client"
import React from "react";
import  CustomeButton from "./CustomeButton"

const Hero = () => {
    const handleScroll= () => {}
    return (
        <>
            <div className="flex flex-col gap-5 relative z-0 max-w-[1440px] mx-auto">
                <div className="flex-1 pt-36 px-6">
                    <h1 className="text-[50px] font-extrabold">Find, book or rent a car -- quickly and easily</h1>
                    <p className="text-[27px] text-black-100 font-light mt-5">streamline your car rental experience without effortless booking process</p>
                    <CustomeButton
                        title="Explore cars"
                        containerStyles='text-white bg-[#2B59FF] rounded-full mt-10'
                        handleClick={handleScroll}
                    />
                </div>
                <div className="flex justify-end items-end w-full">
                    <div className="relative w-[90%] h-[590px] z-0">
                        <image  />
                    </div>
                </div>
            </div>
        </>
    );
};


export default Hero;
