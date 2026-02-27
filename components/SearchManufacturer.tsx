"use client";
import Image from "next/image";
import { Fragment, useState } from "react";
import { Combobox, Transition } from "@headlessui/react";

import { manufacturers } from "@/constants";
import { SearchManufacturerProps } from "@/types";

const SearchManufacturer = ({
                                manufacturer,
                                setManufacturer,
                            }: SearchManufacturerProps) => {
    const [query, setQuery] = useState("");

    const filteredManufacturers =
        query.trim() === ""
            ? manufacturers
            : manufacturers.filter((item) =>
                item
                    .toLowerCase()
                    .replace(/\s+/g, "")
                    .includes(query.toLowerCase().replace(/\s+/g, ""))
            );

    return (
        <div className="flex-1 flex justify-start items-center">
            <Combobox value={manufacturer} onChange={setManufacturer}>
                <div className="relative w-full">

                    <div className="relative">
                        <Combobox.Button className="absolute inset-y-0 left-0 flex items-center pl-4">
                            <Image
                                src="/car-logo.svg"
                                width={20}
                                height={20}
                                alt="car logo"
                            />
                        </Combobox.Button>

                        <Combobox.Input
                            className="w-full h-[48px] pl-12 pr-4 rounded-l-full bg-[rgba(59,60,152,0.03)] outline-none text-sm"
                            displayValue={(item: string) => item}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Volkswagen..."
                        />
                    </div>

                    {/* Dropdown */}
                    <Transition
                        as={Fragment}
                        leave="transition ease-in duration-100"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                        afterLeave={() => setQuery("")}
                    >
                        <Combobox.Options className="z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                            {filteredManufacturers.length === 0 && query.trim() !== "" ? (
                                <Combobox.Option
                                    value={query.trim()}
                                    className="cursor-default select-none py-2 pl-10 pr-4"
                                >
                                    Create "{query}"
                                </Combobox.Option>
                            ) : (
                                filteredManufacturers.map((item) => (
                                    <Combobox.Option
                                        key={item}
                                        value={item}
                                        className={({ active }) =>
                                            `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                                                active ? "bg-[#2B59FF] text-white" : "text-gray-900"
                                            }`
                                        }
                                    >
                                        {({ selected }) => (
                                            <span
                                                className={`block truncate ${
                                                    selected ? "font-medium" : "font-normal"
                                                }`}
                                            >
                                                {item}
                                             </span>
                                        )}
                                    </Combobox.Option>
                                ))
                            )}
                        </Combobox.Options>
                    </Transition>
                </div>
            </Combobox>
        </div>
    );
};

export default SearchManufacturer;