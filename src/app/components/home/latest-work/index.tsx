"use client";

import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const LatestWork = () => {
  const [workData, setWorkData] = useState<any>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/work-data.json"));

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        setWorkData(data?.workData || []);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section>
      <div className="bg-softGray">
        <div className="container">
          <div className="py-16 xl:py-32">
            {/* HEADING */}
            <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16">
              <h2>Latest Works</h2>

              <p className="text-xl text-orange-500">
                ({workData.length})
              </p>
            </div>

            {/* GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6 xl:gap-y-12">
              {workData.map((value: any, index: number) => {
                return (
                  <div
                    key={index}
                    className="group flex flex-col gap-3 xl:gap-6"
                  >
                    {/* IMAGE */}
                    <div className="relative overflow-hidden rounded-lg">
                      <Image
                        src={getImgPath(value?.image)}
                        alt={value?.title}
                        width={570}
                        height={414}
                        className="w-full h-full object-cover rounded-lg"
                      />

                      {/* OVERLAY */}
                      <Link
                        href={value?.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          absolute inset-0
                          flex items-center justify-center
                          bg-primary/15 backdrop-blur-xs
                          
                          opacity-100
                          sm:opacity-0
                          sm:group-hover:opacity-100
                          
                          transition duration-300
                        "
                      >
                        <svg
                          width="65"
                          height="64"
                          viewBox="0 0 65 64"
                          fill="none"
                        >
                          <rect
                            x="0.333374"
                            width="64"
                            height="64"
                            rx="32"
                            fill="#FE4300"
                          />

                          <path
                            d="M25.6667 25.3333H39M39 25.3333V38.6666M39 25.3333L25.6667 38.6666"
                            stroke="#FFF"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Link>
                    </div>

                    {/* CONTENT */}
                    <div className="flex flex-col gap-0 xl:gap-2">
                      <div className="flex items-center justify-between">
                        {/* TITLE */}
                        <Link
                          href={value?.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <h5 className="hover:text-orange-500 transition duration-300">
                            {value?.title}
                          </h5>
                        </Link>

                        <Image
                          src={getImgPath(
                            "/images/icon/right-arrow-icon.svg"
                          )}
                          alt="right-arrow-icon"
                          width={30}
                          height={30}
                        />
                      </div>

                      <p>Client: {value?.client}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestWork;