"use client"
import {SearchManufacturer} from "@/components";
import {useState} from "react";

const SearchBar = () => {
    const [manufacturer, setManufacturer] = useState('')
    
    const handleSearch = () => {}
    return (
        <>
            <form className="flex items-center justify-start w-full relative max-w-3xl" onSubmit={handleSearch}>
                <div className="flex-1 flex justify-start items-center relative">
                    <SearchManufacturer
                        manufacturer={manufacturer}
                        setManufacturer={setManufacturer}
                    />
                </div>
            </form>
        </>
    );
};

export default SearchBar;
