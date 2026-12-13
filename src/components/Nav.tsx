"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import logo from "../../public/solar-garlic-logo.jpg";
import hamburgerIcon from "../../public/hamburger.svg";
import closeIcon from "../../public/close.svg";
import { NavItem } from "@/types";
import NavLinks from "@/components/NavLinks";
import SocialLinks from "@/components/SocialLinks";
import { teko } from "@/fonts";

interface NavProps {
  items: Array<NavItem>;
}

// TODO: change purple and yellow to more generic names for colors according to a theme

export default function Nav({ items }: NavProps) {
  return (
    <>
      <NavDesktop items={items} />
      <NavMobile items={items} />
    </>
  );
}

function NavDesktop({ items }: NavProps) {
  return (
    <nav
      className={`hidden xl:flex justify-between items-center h-24 pr-6 bg-purple border-b-2 border-b-purple-light ${teko.className}`}
    >
      <Link
        href="/"
        className="text-2xl text-yellow flex flex-row gap-2 h-full self-start"
      >
        <Image src={logo} alt="Solar Garlic Logo" height={50} width={100} />
      </Link>
      <div className="flex flex-row gap-6 justify-end items-center">
        <NavLinks items={items} linkSize="text-3xl" />
        <SocialLinks width={40} height={40} className="hidden xl:flex" />
      </div>
    </nav>
  );
}

function NavMobile({ items }: NavProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className={`flex flex-col xl:hidden ${teko.className}`}>
      <div className="pl-0 pr-6 flex flex-row justify-between items-center h-24 bg-purple border-b-2 border-b-purple-light">
        <Link
          href="/"
          className="text-2xl text-yellow flex flex-row gap-2 h-full"
        >
          <Image src={logo} alt="Solar Garlic Logo" height={50} width={100} />
        </Link>
        {isMenuOpen ? (
          <Image
            onClick={closeMenu}
            src={closeIcon}
            height={40}
            width={40}
            alt="Exit icon"
          />
        ) : (
          <Image
            onClick={openMenu}
            src={hamburgerIcon}
            height={35}
            width={35}
            alt="Hamburger icon"
          />
        )}
      </div>
      {isMenuOpen && (
        <div className="bg-purple border-b-2 border-b-purple-light flex flex-col items-center gap-4 p-4">
          {/* // menu drawer with nav links */}
          <NavLinks
            mobile
            items={items}
            linkSize="text-4xl"
            onClick={closeMenu}
          />
          <SocialLinks width={32} height={32} />
        </div>
      )}
    </nav>
  );
}
