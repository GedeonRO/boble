/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { useState, useRef, KeyboardEvent, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function Step2Content() {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const searchParams = useSearchParams();
  const router = useRouter();
  const email = searchParams.get("email") || "john@elliott.com";

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    pastedData.split("").forEach((char, index) => {
      if (index < 6) newOtp[index] = char;
    });
    setOtp(newOtp);

    const nextEmptyIndex = newOtp.findIndex((digit) => !digit);
    if (nextEmptyIndex !== -1) {
      inputRefs.current[nextEmptyIndex]?.focus();
    } else {
      inputRefs.current[5]?.focus();
    }
  };

  useEffect(() => {
    const isComplete = otp.every((digit) => digit !== "");
    if (isComplete) {
      setTimeout(() => {
        router.push("/signup/step-3");
      }, 500);
    }
  }, [otp, router]);

  return (
    <div className="justify-center items-center h-screen w-full flex bg-background text-foreground">
      <div className="flex flex-col items-center h-full w-full max-w-[498px] p-4 justify-center gap-[60px]">
        <Image src="/boble.svg" alt="boble logo" width={54} height={57} />
        <div className="flex flex-col w-full gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-[36px] text-center font-medium text-[#F2F2F2]">
              Enter verification code
            </span>
            <span className="text-[#9A9A9A] text-center text-base">
              To complete your account setup, enter the code we sent to:{" "}
              <span className="font-medium text-white">{email}</span>
            </span>
          </div>

          <div className="flex flex-wrap gap-5 justify-center">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el: any) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={index === 0 ? handlePaste : undefined}
                className="w-[60px] h-[60px] text-center text-2xl font-medium bg-transparent border-2 border-[#303030] rounded-lg focus:outline-none focus:border-[#0C8CE9] text-white transition-colors duration-300"
              />
            ))}
          </div>

          <div className="h-px w-full bg-[#464646]"></div>
          <span className="text-[#9A9A9A] text-center text-base">
            Didn’t get anything? Check your spam or <span className="text-white font-medium">send code again</span>{" "}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Step2() {
  return (
    <Suspense fallback={
      <div className="justify-center items-center h-screen w-full flex bg-background text-foreground">
        <div className="flex flex-col items-center h-full w-full max-w-[498px] p-4 justify-center gap-[60px]">
          <Image src="/boble.svg" alt="boble logo" width={54} height={57} />
          <div className="text-[#9A9A9A]">Loading...</div>
        </div>
      </div>
    }>
      <Step2Content />
    </Suspense>
  );
}
