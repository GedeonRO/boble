"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Step3() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");

  const isEnabled = firstname.trim().length > 0 && lastname.trim().length > 0;

  return (
    <div className="justify-center items-center h-screen w-full flex bg-background text-foreground">
      <div className="flex flex-col items-center h-full w-full max-w-[498px] p-4 justify-center gap-[60px]">
        <Image src="/boble.svg" alt="boble logo" width={54} height={57} />
        <div className="flex flex-col w-full gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-[36px] text-center font-medium text-[#F2F2F2]">
              How should we call you?
            </span>
            <span className="text-[#9A9A9A] text-center text-base">
              It’ll help us personalize your experience and make our
              interactions more engaging.
            </span>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Firstname"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)}
                className="border-2 border-[#2D2D2D] rounded-3xl py-4 px-6 placeholder:text-[#9A9A9A] focus:outline-none focus:border-[#0C8CE9] bg-transparent text-white"
              />
              <input
                type="text"
                placeholder="Lastname"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
                className="border-2 border-[#2D2D2D] rounded-3xl py-4 px-6 placeholder:text-[#9A9A9A] focus:outline-none focus:border-[#0C8CE9] bg-transparent text-white"
              />
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/signup/step-4" className="w-full">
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
              <Link href="/signup/step-2" className="w-full">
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
