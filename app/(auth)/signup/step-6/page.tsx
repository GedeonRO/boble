"use client";

import { Arrow, ArrowRight } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Step6() {
  const [handle, setHandle] = useState("");

  const isEnabled = handle.trim().length > 0;

  return (
    <div className="justify-center items-center h-screen w-full flex bg-background text-foreground">
      <div className="flex flex-col items-center h-full w-full max-w-[498px] p-4 justify-center gap-[60px]">
        <Image src="/boble.svg" alt="boble logo" width={54} height={57} />
        <div className="flex flex-col w-full gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-[36px] text-center font-medium text-[#F2F2F2]">
              Reserve your handle
            </span>
            <span className="text-[#9A9A9A] text-center text-base">
              Pick a unique handle for your business. This will be your private
              URL, making it easy to access.
            </span>
          </div>
          <div className="flex flex-col gap-6">
            <div className="relative flex justify-center items-center">
              <div className="w-full border-2 border-[#2D2D2D] rounded-3xl py-4 px-6 flex items-center justify-center gap-1 focus-within:border-[#0C8CE9] transition-colors">
                <input
                  type="text"
                  placeholder="yourbusinessname"
                  value={handle}
                  onChange={(e) =>
                    setHandle(e.target.value.toLowerCase().replace(/\s/g, ""))
                  }
                  className="bg-transparent text-white placeholder:text-[#9A9A9A] focus:outline-none text-center min-w-0 max-w-full"
                  style={{
                    width: handle ? `${Math.max(handle.length * 0.65, 1)}em` : "10em"
                  }}
                />
                <span className="text-[#656565] whitespace-nowrap shrink-0">
                  .boble.io
                </span>
              </div>
            </div>
            <Link href="/dashboard" className="w-full">
              <button
                disabled={!isEnabled}
                className={`p-4 rounded-3xl w-full font-medium duration-500 ${
                  isEnabled
                    ? "bg-[#0C8CE9] text-white cursor-pointer hover:bg-[#0A7BC4]"
                    : "bg-[#036595] text-[#A0A0A0] cursor-not-allowed"
                }`}
              >
                Reserve now
                {isEnabled && (
                  <ArrowRight className="inline-block ml-2" size={16} />
                )}
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
