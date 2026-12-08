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
  const { props: small } = getImageProps({
    ...common,
    src: armadilloRanch01sm,
    loading: "eager",
    fetchPriority: "high",
  });

  // <picture> lets the browser pick one file before any JavaScript runs
  return (
    <picture>
      {/* the narrow crop is only for portrait screens below md */}
      <source
        media="(min-width: 768px), (orientation: landscape)"
        srcSet={largeSrcSet}
        sizes="100vw"
      />
      <img
        {...small}
        alt={common.alt}
        className="fixed inset-0 -z-50 h-full w-full object-cover object-center"
      />
    </picture>
  );
}
