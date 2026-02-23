import React from "react";
import Link from "next/link";
import Image from "next/image";
import CustomButton from "@/components/CustomButton";


const NavBar = () => {
    return (
        <>
            <header className="w-full z-10 absolute">
                <nav className="max-w-[1440px] mx-auto flex items-center justify-between sm:px-16 px-6 py-4">
                    <Link href="/" className="flex items-center justify-center">
                        <Image src="/logo.svg"
                               alt="car hub logo"
                               className="object-contain"
                               width={118}
                               height={18}
                        />
                    </Link>

                    <CustomButton
                        title="SignIn"
                        btnType="button"
                        containerStyles="min-w-[130px] bg-white rounded-full text-[#2B59FF]"
                    />
                </nav>
            </header>
        </>
    );
};

export default NavBar;