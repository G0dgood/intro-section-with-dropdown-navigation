"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import DesktopMenu from "./DesktopMenu";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="flex items-center justify-between px-6 py-6 md:px-10 lg:px-12">
      <div className="flex items-center gap-16">
        <Link href="/">
          <Image src="/images/logo.svg" alt="Snap Logo" width={84} height={27} priority />
        </Link>

        {/* Desktop Menu */}
        <DesktopMenu />
      </div>

      {/* Desktop Auth */}
      <div className="hidden items-center gap-10 md:flex">
        <Link href="#" className="text-gray-500 hover:text-gray-950 transition-colors">Login</Link>
        <Link
          href="#"
          className="rounded-xl border-2 border-gray-500 px-6 py-3 text-gray-500 hover:border-gray-950 hover:text-gray-950 transition-colors"
        >
          Register
        </Link>
      </div>

      {/* Mobile Menu Toggle */}
      <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
        <Image src="/images/icon-menu.svg" alt="Open Menu" width={32} height={18} />
      </button>

      {/* Mobile Menu Drawer */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </nav>
  );
};

export default Navbar;
