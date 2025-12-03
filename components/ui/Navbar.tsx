"use client";
import Image from "next/image";

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <nav className="w-full flex justify-between items-center p-5 h-20 bg-[#202020]">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-[#2D2D2D] rounded-lg transition-colors"
        >
          <Image src="/menu.svg" alt="menu" width={24} height={24} />
        </button>
        <Image src="/Logo - Default.svg" alt="" width={86} height={24} />
      </div>
      <div className="bg-[#2D2D2D] h-10 w-full max-w-sm xl:max-w-xl gap-2 rounded-lg px-3 py-2.5 lg:flex items-center hidden">
        <Image src="/search.svg" alt="search" width={16} height={16} />
        <input
          type="text"
          className="focus:outline-0 bg-transparent text-white placeholder-[#6B6B6B] w-full"
          placeholder="Search anything"
        />
      </div>

      <div className="flex items-center justify-center gap-2 md:gap-3.5">
        <div className="cursor-pointer flex items-center justify-center bg-[#2D2D2D] hover:bg-[#2D2D2D]/75 py-2 px-2 md:px-3 rounded-lg gap-2 relative">
          <Image src="/messenger.svg" alt="messages" width={20} height={20} />
          <span className="hidden md:inline">Messages</span>
        </div>
        <div className="cursor-pointer flex items-center justify-center bg-[#2D2D2D] hover:bg-[#2D2D2D]/75 py-2 px-2 md:px-3 rounded-lg gap-2 relative">
          <Image
            src="/notification-01.svg"
            alt="notifications"
            width={20}
            height={20}
          />
          <span className="hidden md:inline">Notifications</span>
        </div>
        <div className="cursor-pointer flex items-center justify-center bg-[#2D2D2D] hover:bg-[#2D2D2D]/75 py-2 px-2 md:px-3 rounded-lg gap-2">
          <Image src="/Profile Image.svg" alt="avatar" width={20} height={20} />
          <span className="hidden md:inline">John Harris</span>
        </div>
      </div>
    </nav>
  );
}
