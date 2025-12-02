"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Step1() {
  const [email, setEmail] = useState("");

  const isValidEmail = (email: string) => {
    return email.length > 0 && email.includes("@");
  };

  const isEnabled = isValidEmail(email);

  return (
    <div className="justify-center items-center h-screen w-full flex bg-background text-foreground">
      <div className="flex flex-col items-center h-full w-full max-w-[498px] p-4 justify-center gap-[60px]">
        <Image src="/boble.svg" alt="boble logo" width={54} height={57} />
        <div className="flex flex-col gap-8 w-full  ">
          <span className="text-[36px] text-center font-medium text-[#F2F2F2]">
            Create an account
          </span>
          <div className="flex flex-col gap-6">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-2 border-[#2D2D2D] rounded-3xl py-4 px-6 placeholder:text-[#9A9A9A] focus:outline-none focus:border-[#0C8CE9] bg-transparent text-white"
            />
            <Link href={`/signup/step-2?email=${encodeURIComponent(email)}`} className="w-full">
              <button
                disabled={!isEnabled}
                className={`p-4 rounded-3xl w-full font-medium duration-500 ${
                  isEnabled
                    ? "bg-[#0C8CE9] text-white cursor-pointer hover:bg-[#0A7BC4]"
                    : "bg-[#036595] text-[#A0A0A0] cursor-not-allowed"
                }`}
              >
                Sign Up
              </button>
            </Link>
          </div>
          <div className="flex gap-5 items-center ">
            <div className="h-px w-full bg-[#464646] "></div>
            <span className="text-base font-medium text-[#464646]">OR</span>
            <div className="h-px w-full bg-[#464646] "></div>
          </div>
          <Link href="/signup/step-2" className="w-full">
            <button className="border w-full cursor-pointer hover:bg-[#2D2D2D]/10 border-[#2D2D2D] text-[#AEAEAE] justify-center items-center flex gap-2.5 p-4 rounded-3xl">
              <Image
                src="/google.svg"
                alt="google logo"
                width={18}
                height={18}
              />{" "}
              Continue with Google
            </button>
          </Link>
          <div className="flex gap-2.5 items-center justify-center text-[16px] text-[#656565]">
            <span>Terms & Conditions</span>{" "}
            <div className="size-1 bg-[#656565] rounded-full"></div>{" "}
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>
    </div>
  );
}
