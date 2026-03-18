"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/75 transition-opacity md:hidden"
        onClick={onClose}
      />
      <div className="fixed right-0 top-0 z-50 h-full w-[65%] max-w-[240px] bg-white p-6 shadow-xl transition-transform md:hidden">
        <div className="mb-8 flex justify-end">
          <button onClick={onClose} className="p-2">
            <Image src="/images/icon-close-menu.svg" alt="Close Menu" width={26} height={26} />
          </button>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <button
              onClick={() => toggleDropdown("features-mobile")}
              className="flex items-center gap-4 text-gray-500 hover:text-gray-950 transition-colors"
            >
              Features
              <Image
                src={activeDropdown === "features-mobile" ? "/images/icon-arrow-up.svg" : "/images/icon-arrow-down.svg"}
                alt=""
                width={10}
                height={6}
              />
            </button>
            {activeDropdown === "features-mobile" && (
              <div className="pl-6 flex flex-col gap-4 py-2">
                <Link href="#" className="flex items-center gap-4 text-gray-500 hover:text-gray-950 text-base" onClick={onClose}>
                  <Image src="/images/icon-todo.svg" alt="" width={14} height={16} />
                  Todo List
                </Link>
                <Link href="#" className="flex items-center gap-4 text-gray-500 hover:text-gray-950 text-base" onClick={onClose}>
                  <Image src="/images/icon-calendar.svg" alt="" width={16} height={16} />
                  Calendar
                </Link>
                <Link href="#" className="flex items-center gap-4 text-gray-500 hover:text-gray-950 text-base" onClick={onClose}>
                  <Image src="/images/icon-reminders.svg" alt="" width={13} height={17} />
                  Reminders
                </Link>
                <Link href="#" className="flex items-center gap-4 text-gray-500 hover:text-gray-950 text-base" onClick={onClose}>
                  <Image src="/images/icon-planning.svg" alt="" width={16} height={16} />
                  Planning
                </Link>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={() => toggleDropdown("company-mobile")}
              className="flex items-center gap-4 text-gray-500 hover:text-gray-950 transition-colors"
            >
              Company
              <Image
                src={activeDropdown === "company-mobile" ? "/images/icon-arrow-up.svg" : "/images/icon-arrow-down.svg"}
                alt=""
                width={10}
                height={6}
              />
            </button>
            {activeDropdown === "company-mobile" && (
              <div className="pl-6 flex flex-col gap-4 py-2">
                <Link href="#" className="text-gray-500 hover:text-gray-950 text-base" onClick={onClose}>History</Link>
                <Link href="#" className="text-gray-500 hover:text-gray-950 text-base" onClick={onClose}>Our Team</Link>
                <Link href="#" className="text-gray-500 hover:text-gray-950 text-base" onClick={onClose}>Blog</Link>
              </div>
            )}
          </div>

          <Link href="#" className="text-gray-500 hover:text-gray-950 transition-colors" onClick={onClose}>Careers</Link>
          <Link href="#" className="text-gray-500 hover:text-gray-950 transition-colors" onClick={onClose}>About</Link>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4">
          <Link href="#" className="text-gray-500 hover:text-gray-950 transition-colors" onClick={onClose}>Login</Link>
          <Link
            href="#"
            onClick={onClose}
            className="w-full rounded-xl border-2 border-gray-500 px-6 py-3 text-center text-gray-500 hover:border-gray-950 hover:text-gray-950 transition-colors"
          >
            Register
          </Link>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
