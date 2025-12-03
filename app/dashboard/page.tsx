"use client";
import { useState } from "react";
import Navbar from "@/components/ui/Navbar";
import Sidebar from "@/components/ui/Sidebar";
import Image from "next/image";
import {
  Add,
  ArrowLeft2,
  Element3,
  Export,
  ExportSquare,
  Trash,
} from "iconsax-reactjs";

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="h-screen w-full flex flex-col bg-[#202020] text-foreground">
      <Navbar onMenuClick={toggleSidebar} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
        <main className="flex-1 bg-[#121212] p-4 md:p-6 rounded-tr-xl overflow-y-auto">
          <div className="py-3 w-full gap-2.5 flex items-center ">
            <ArrowLeft2 size={14} color="#6C96FF" />
            <span className="font-medium text-[14px] text-[#6C96FF]">
              Return to Products
            </span>
          </div>
          <div className="flex justify-between py-4 w-full">
            <div className="flex flex-col gap-2.5">
              <span className="text-[20px] text-[#FEFEFE]">
                Unlocking High-Ticket Sales: From Prospecting to Closing
              </span>
              <div className="flex items-center  text-[14px] text-[#9E9E9E]  gap-2">
                <span className="">2 Sessions</span>
                <span className="">•</span>
                <span className="">4 Lessons</span>
              </div>
            </div>
            <div className="bg-[#252525] size-8 rounded-full flex  justify-center hover:bg-[#252525]/75 cursor-pointer ">
              ...
            </div>
          </div>
          <div className="grid grid-cols-3 col-span-3 w-full gap-4">
            <div className="flex flex-col col-span-2 gap-12">
              <div className="flex flex-col gap-5 w-full">
                <div className="flex items-center justify-center w-full h-[475px] bg-[#1A1A1A] rounded-xl">
                  <div className="flex items-center gap-3 cursor-pointer text-base">
                    <Add size={20} color="#FFFFFF" />
                    <span> Add video </span>
                  </div>
                </div>
                <div className="w-full flex justify-between items-center">
                  <span className="text-[#FEFEFE] font-semibold text-base">
                    The Psychology of High-Ticket Buyers
                  </span>
                  <div className="flex gap-2 items-center">
                    <button className="bg-[#29292980] cursor-pointer rounded-3xl text-[#FFFFFF80] py-3 px-4 gap-1.5 flex items-center text-sm hover:bg-[#29292980]/75 hover:text-[#6C96FF]">
                      <ExportSquare size={14} /> share
                    </button>
                    <button className="bg-[#29292980] cursor-pointer  rounded-3xl text-[#FFFFFF80] py-3 px-4 gap-1.5 flex items-center text-sm hover:bg-[#29292980]/75 hover:text-[#FF6C6C]">
                      <Trash size={14} /> Delete video
                    </button>
                  </div>
                </div>
              </div>
              <div className="h-px w-full bg-[#2D2D2D]"></div>
              <div className="flex flex-col gap-5 w-full">
                <div className="flex flex-col gap-3">
                  <span className="text-[#FEFEFE] text-sm">
                    Add Description
                  </span>
                  <textarea
                    className="rounded-xl border border-[#2F2F2F] w-full placeholder:text-[#737373] p-4"
                    name=""
                    id=""
                    rows={4}
                    placeholder="Write a short summary of your lesson. Explain the key topics, learning goals, and what students can expect."
                  ></textarea>
                </div>

                <div className="flex flex-col gap-3 ">
                  <span className="text-[#FEFEFE] text-sm">Add Ressources</span>
                  <div className="flex w-full gap-2.5 ">
                    <div className="bg-[#202020] cursor-pointer  flex flex-col w-full rounded-xl max-w-[246px] gap-5 p-3">
                      <div className="flex justify-between items-center">
                        <div className="bg-[#3C3C3C] justify-center items-center  rounded-lg flex p-3">
                          <span>PDF</span>
                        </div>
                        <div>...</div>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <span className="text-sm text-[#F2F2F2]">
                          Product Catalog.pdf
                        </span>
                        <span className="text-xs text-[#9B9B9B]">21.3 MB</span>
                      </div>
                    </div>
                  </div>
                  <div className="border border-[#4B4A4A] cursor-pointer border-dashed rounded-xl max-w-[246px] flex flex-col text-[#CECECE] p-4 gap-5">
                    <Export size={20} />
                    <span>Attach Resource </span>{" "}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col col-span-1 gap-4 border-l-4  border-l-[#2A2A2A] pl-4">
              <div className="flex justify-between items-center">
                <span className="text-[#FEFEFE] font-medium text-base">
                  Sessions
                </span>
                <div className="flex justify-center rounded-full items-center size-8 bg-[#252525] hover:bg-[#252525]/75 cursor-pointer ">
                  <Add size={20} color="#fff" />
                </div>
              </div>
              <div className="flex flex-col gap-4 p-4 border border-[#2F2F2F] rounded-[10px]">
                <div className="flex justify-between items-center border-b border-b-[#2D2D2D] pb-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[#FEFEFE] text-sm">
                      Session Title
                    </span>
                    <span className="text-[#9E9E9E] text-xs">2 Lessons</span>
                  </div>
                  <div className="text-lg cursor-pointer">...</div>
                </div>
                <div className="bg-[#1E1E1E] flex justify-between  items-center p-3 rounded-[10px]  ">
                  <div className="flex gap-2.5 items-center cursor-pointer">
                    <Image
                      src="/grip-vertical 1.svg"
                      alt=""
                      width={14}
                      height={14}
                    />
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[#FEFEFE]">
                        The Psychology of High-Ticket Buyers
                      </span>
                      <span className="text-[#888888] text-xs">Video</span>
                    </div>
                  </div>
                  <div className="text-[#A5A5A5] cursor-pointer text-sm">
                    ...
                  </div>
                </div>
                <div className=" flex justify-between  items-center p-3 rounded-[10px]  ">
                  <div className="flex gap-2.5 items-center cursor-pointer">
                    <Image
                      src="/grip-vertical 1.svg"
                      alt=""
                      width={14}
                      height={14}
                    />
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[#FEFEFE]">
                        The Psychology of High-Ticket Buyers
                      </span>
                      <span className="text-[#888888] text-xs">Video</span>
                    </div>
                  </div>
                  <div className="text-[#A5A5A5] cursor-pointer text-sm">
                    ...
                  </div>
                </div>
                <button className="rounded-[10px] gap-2 py-3 border-[#2D2D2D] border cursor-pointer flex justify-center items-center text-sm  hover:bg-[#2D2D2D]/10 hover:text-[#6C96FF]">
                  <Add /> Add Lesson
                </button>
              </div>
              <button className="rounded-[10px] gap-2 py-3 border-[#2D2D2D] border cursor-pointer flex justify-center items-center text-sm  hover:bg-[#2D2D2D]/10 hover:text-[#6C96FF]">
                <Add /> Add Session
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
