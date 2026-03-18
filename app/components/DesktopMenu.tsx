"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const DesktopMenu = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <div className="hidden items-center gap-10 md:flex">
      <div className="relative">
        <button
          onClick={() => toggleDropdown("features")}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-950 transition-colors"
        >
          Features
          <Image
            src={activeDropdown === "features" ? "/images/icon-arrow-up.svg" : "/images/icon-arrow-down.svg"}
            alt=""
            width={10}
            height={6}
          />
        </button>
        {activeDropdown === "features" && (
          <div className="absolute top-10 right-0 z-10 w-40 flex flex-col gap-4 rounded-xl bg-white p-6 shadow-2xl">
            <Link href="#" className="flex items-center gap-4 text-gray-500 hover:text-gray-950 text-base">
              <Image src="/images/icon-todo.svg" alt="" width={14} height={16} />
              Todo List
            </Link>
            <Link href="#" className="flex items-center gap-4 text-gray-500 hover:text-gray-950 text-base">
              <Image src="/images/icon-calendar.svg" alt="" width={16} height={16} />
              Calendar
            </Link>
            <Link href="#" className="flex items-center gap-4 text-gray-500 hover:text-gray-950 text-base">
              <Image src="/images/icon-reminders.svg" alt="" width={13} height={17} />
              Reminders
            </Link>
            <Link href="#" className="flex items-center gap-4 text-gray-500 hover:text-gray-950 text-base">
              <Image src="/images/icon-planning.svg" alt="" width={16} height={16} />
              Planning
            </Link>
          </div>
        )}
      </div>

      <div className="relative">
        <button
          onClick={() => toggleDropdown("company")}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-950 transition-colors"
        >
          Company
          <Image
            src={activeDropdown === "company" ? "/images/icon-arrow-up.svg" : "/images/icon-arrow-down.svg"}
            alt=""
            width={10}
            height={6}
          />
        </button>
        {activeDropdown === "company" && (
          <div className="absolute top-10 left-0 z-10 w-32 flex flex-col gap-4 rounded-xl bg-white p-6 shadow-2xl">
            <Link href="#" className="text-gray-500 hover:text-gray-950 text-base">History</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-950 text-base">Our Team</Link>
            <Link href="#" className="text-gray-500 hover:text-gray-950 text-base">Blog</Link>
          </div>
        )}
      </div>

      <Link href="#" className="text-gray-500 hover:text-gray-950 transition-colors">Careers</Link>
      <Link href="#" className="text-gray-500 hover:text-gray-950 transition-colors">About</Link>
    </div>
  );
};

export default DesktopMenu;
