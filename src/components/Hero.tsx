"use client";

import { getImageProps } from "next/image";

import armadilloRanch01sm from "../../public/armadillo-ranch-01-sm.jpg";

import armadilloRanch01 from "../../public/armadillo-ranch-01.jpg";

import NavLinks from "./NavLinks";
import { NAV_ITEMS } from "@/constants";
import { teko } from "@/fonts";

interface HeroProps {
  title: string;
}

export default function Hero({ title }: HeroProps) {
  const navItems = NAV_ITEMS.filter((item) => item.href != "/");

  return (
    <>
      <section className="h-full flex flex-col justify-start items-center">
        <div
          className={`${teko.className} max-w-full rounded-sm p-10 lg:bg-purple-dark/70 flex flex-col justify-center items-center gap-8 lg:gap-3 pt-40`}
        >
          <h1 className="text-center text-8xl lg:text-8xl xl:text-9xl text-yellow">
            {title}
          </h1>
          <div className="hidden lg:flex">
            <NavLinks items={navItems} linkSize="text-4xl" />
          </div>
          <div className="flex order-last lg:hidden">
            <NavLinks mobile items={navItems} linkSize="text-4xl" />
          </div>
        </div>
      </section>
      <OpaqueOverlay />
      <HeroImage />
    </>
  );
}

function OpaqueOverlay() {
  return (
    <div
      className={`
    -z-40 
    min-h-full 
    min-w-96 
    w-full 
    h-auto 
    fixed 
    top-0 
    left-0 
    bg-purple-dark 
    opacity-80 
    lg:opacity-40`}
    />
  );
}

function HeroImage() {
  const common = { alt: "Solar Garlic on stage", sizes: "100vw" };
  const {
    props: { srcSet: largeSrcSet },
  } = getImageProps({ ...common, src: armadilloRanch01 });
  // TODO: get a small image for armadillo ranch
  const { props: small } = getImageProps({
    ...common,
    src: armadilloRanch01sm,
    fetchPriority: "high",
  });

  // <picture> lets the browser pick one file before any JavaScript runs
  return (
    <picture>
      {/* matches the lg breakpoint */}
      <source media="(min-width: 768px)" srcSet={largeSrcSet} sizes="100vw" />
      <img
        {...small}
        alt={common.alt}
        className="absolute inset-0 -z-50 h-full w-full 2xl:fixed 2xl:inset-auto 2xl:top-0 2xl:left-1/4 2xl:h-auto 2xl:w-[1400px]"
      />
    </picture>
  );
}
