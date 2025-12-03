"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Step5() {
  const [marketplace, setMarketplace] = useState("");
  const [otherMarketplace, setOtherMarketplace] = useState("");

  const isEnabled =
    marketplace && marketplace !== "" && (marketplace !== "other" || otherMarketplace.trim().length > 0);

  return (
    <div className="justify-center py-5 items-center h-screen w-full flex bg-background text-foreground">
      <div className="flex flex-col items-center h-full w-full max-w-[498px] p-4 justify-center gap-[60px]">
        <Image src="/boble.svg" alt="boble logo" width={54} height={57} />
        <div className="flex flex-col w-full gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-[36px] text-center font-medium text-[#F2F2F2]">
              What marketplace are you currently using or used in the past?
            </span>
            <span className="text-[#9A9A9A] text-center text-base">
              Tell us where you currently sell your products. This helps us
              better understand your setup and make your transition smoother.
            </span>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <div className="relative">
                <select
                  value={marketplace}
                  onChange={(e) => {
                    setMarketplace(e.target.value);
                    if (e.target.value !== "other") {
                      setOtherMarketplace("");
                    }
                  }}
                  className="w-full appearance-none border-2 border-[#2D2D2D] rounded-3xl py-4 pl-6 pr-12 bg-transparent text-white focus:outline-none focus:border-[#0C8CE9] cursor-pointer"
                >
                  <option value="" className="bg-[#121212] text-[#9A9A9A]">
                    Select an option
                  </option>
                  <option value="amazon" className="bg-[#121212]">
                    Amazon
                  </option>
                  <option value="ebay" className="bg-[#121212]">
                    eBay
                  </option>
                  <option value="etsy" className="bg-[#121212]">
                    Etsy
                  </option>
                  <option value="shopify" className="bg-[#121212]">
                    Shopify
                  </option>
                  <option value="woocommerce" className="bg-[#121212]">
                    WooCommerce
                  </option>
                  <option value="other" className="bg-[#121212]">
                    Other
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

              {marketplace === "other" && (
                <input
                  type="text"
                  placeholder="Please specify"
                  value={otherMarketplace}
                  onChange={(e) => setOtherMarketplace(e.target.value)}
                  className="border-2 border-[#2D2D2D] rounded-3xl py-4 px-6 placeholder:text-[#9A9A9A] focus:outline-none focus:border-[#0C8CE9] bg-transparent text-white"
                />
              )}
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/signup/step-6" className="w-full">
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
              <Link href="/signup/step-4" className="w-full">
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
