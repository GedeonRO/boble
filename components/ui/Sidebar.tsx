/* eslint-disable @next/next/no-img-element */
"use client";
import Image from "next/image";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Overlay pour mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <nav
        className={`
          w-full max-w-[264px] flex flex-col items-center justify-between bg-[#121212] border-r border-[#2A2A2A] py-8 px-3 rounded-tl-3xl
          fixed lg:static inset-y-0 left-0 z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <div className="flex flex-col gap-5 w-full ">
          <div className="flex items-center justify-between px-4 py-2">
            <div className="flex items-center gap-3">
              <Image src="/Leaf.svg" alt="" width={26} height={28} />
              <span className="font-medium text-[#F2F2F2] text-[14px]">
                Untitled Hub
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Image src="/arrow-down.svg" alt="" width={14} height={14} />
              {/* Bouton fermer pour mobile */}
              <button
                onClick={onClose}
                className="lg:hidden p-1 hover:bg-[#2D2D2D] rounded transition-colors"
              >
                <Image src="/close.svg" alt="close" width={20} height={20} />
              </button>
            </div>
          </div>
        <div className="h-px bg-[#292929] w-full"></div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 rounded-lg justify-start font-medium text-[14px] py-2 px-4 cursor-pointer hover:bg-[#272727] duration-300">
            <Image src="/dashboard-circle.svg" alt="" width={16} height={16} />
            Dashboard
          </div>
          <div className="flex items-center gap-3 rounded-lg justify-start font-medium text-[14px] py-2 px-4 cursor-pointer bg-[#272727]">
            <Image src="/shutterstock.svg" alt="" width={16} height={16} />
            Products
          </div>
          <div className="flex items-center gap-3 rounded-lg justify-start font-medium text-[14px] py-2 px-4 cursor-pointer hover:bg-[#272727] duration-300">
            <Image src="/marketing.svg" alt="" width={16} height={16} />
            Promotions
          </div>
          <div className="flex items-center gap-3 rounded-lg justify-start font-medium text-[14px] py-2 px-4 cursor-pointer hover:bg-[#272727] duration-300">
            <Image src="/user.svg" alt="" width={16} height={16} />
            Customers
          </div>
          <div className="flex items-center gap-3 rounded-lg justify-start font-medium text-[14px] py-2 px-4 cursor-pointer hover:bg-[#272727] duration-300">
            <Image src="/Container.svg" alt="" width={16} height={16} />
            Community
          </div>
          <div className="flex items-center gap-3 rounded-lg justify-start font-medium text-[14px] py-2 px-4 cursor-pointer hover:bg-[#272727] duration-300">
            <Image src="/browser.svg" alt="" width={16} height={16} />
            Pages
          </div>
          </div>
        </div>
        <div className="flex flex-col text-base w-full gap-4">
          <button className="flex px-4 items-center hover:bg-[#272727] rounded-lg py-2 cursor-pointer gap-3">
            {" "}
            <img src="/add-01.svg" alt="" /> Add
          </button>
          <button className="flex px-4 cursor-pointer hover:bg-[#272727] rounded-lg items-center py-2 gap-3">
            {" "}
            <img src="/setting-07.svg" alt="" />
            Settings
          </button>
        </div>
      </nav>
    </>
  );
}
