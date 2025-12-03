"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Step4() {
  const [countryCode, setCountryCode] = useState("+1");
  const [phoneNumber, setPhoneNumber] = useState("");

  const isEnabled = phoneNumber.trim().length > 0;

  return (
    <div className="justify-center items-center h-screen w-full flex bg-background text-foreground">
      <div className="flex flex-col items-center h-full w-full max-w-[498px] p-4 justify-center gap-[60px]">
        <Image src="/boble.svg" alt="boble logo" width={54} height={57} />
        <div className="flex flex-col w-full gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-[36px] text-center font-medium text-[#F2F2F2]">
              How can we contact you?
            </span>
            <span className="text-[#9A9A9A] text-center text-base">
              Enter your phone number so we can follow up and confirm your
              access.
            </span>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="appearance-none w-full border-2 border-[#2D2D2D] rounded-3xl py-4 pl-6 pr-12 bg-transparent text-white focus:outline-none focus:border-[#0C8CE9] cursor-pointer"
                >
                  <option value="+1" className="bg-[#121212]">
                    US (+1)
                  </option>
                  <option value="+44" className="bg-[#121212]">
                    UK (+44)
                  </option>
                  <option value="+33" className="bg-[#121212]">
                    FR (+33)
                  </option>
                  <option value="+49" className="bg-[#121212]">
                    DE (+49)
                  </option>
                  <option value="+86" className="bg-[#121212]">
                    CN (+86)
                  </option>
                  <option value="+91" className="bg-[#121212]">
                    IN (+91)
                  </option>
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none">
                  <Image
                    src="/arrow-down.svg"
                    alt="arrow down"
                    width={16}
                    height={16}
                  />
                </div>
              </div>
              <input
                type="tel"
                placeholder="Phone Number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="flex-1 border-2 border-[#2D2D2D] rounded-3xl py-4 px-6 placeholder:text-[#9A9A9A] focus:outline-none focus:border-[#0C8CE9] bg-transparent text-white"
              />
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/signup/step-5" className="w-full">
                <button
                  disabled={!isEnabled}
                  className={`p-4 rounded-3xl w-full font-medium duration-500 ${
                    isEnabled
                      ? "bg-[#0C8CE9] text-white cursor-pointer hover:bg-[#0A7BC4]"
                      : "bg-[#036595] text-[#A0A0A0] cursor-not-allowed"
                  }`}
                >
                  Continue
                </button>
              </Link>
              <Link href="/signup/step-3" className="w-full">
                <button className="flex gap-2 justify-center items-center p-4 rounded-3xl w-full font-medium border border-[#323232] cursor-pointer hover:bg-[#323232]/10">
                  <Image
                    src="/arrow-turn-backward.svg"
                    alt="back icon"
                    width={18}
                    height={18}
                  />
                  Back
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
