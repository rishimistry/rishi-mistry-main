"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { MotionValue, motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import {
  IconBrightnessDown,
  IconBrightnessUp,
  IconCaretRightFilled,
  IconCaretUpFilled,
  IconChevronUp,
  IconMicrophone,
  IconMoon,
  IconPlayerSkipForward,
  IconPlayerTrackNext,
  IconPlayerTrackPrev,
  IconTable,
  IconVolume,
  IconVolume2,
  IconVolume3,
} from "@tabler/icons-react";
import { IconSearch } from "@tabler/icons-react";
import { IconWorld } from "@tabler/icons-react";
import { IconCommand } from "@tabler/icons-react";
import { IconCaretLeftFilled } from "@tabler/icons-react";
import { IconCaretDownFilled } from "@tabler/icons-react";

export const Lid = ({
  rotate,
  src,
}: {
  rotate: MotionValue<number>;
  src?: string;
}) => {
  return (
    <div className="relative [transform-style:preserve-3d]">
      {/* Authentic Unfolding Display Screen (Hinged at bottom, double-sided 3D shell) */}
      <motion.div
        style={{
          rotateX: rotate,
          transformOrigin: "bottom",
          transformStyle: "preserve-3d",
        }}
        className="relative h-80 sm:h-96 w-[32rem] z-20"
      >
        {/* Front Face: Display Screen (revealed as MacBook opens) */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "translateZ(2px)",
          }}
          className="absolute inset-0 rounded-t-2xl rounded-b-sm bg-[#09090b] p-2.5 border-t border-x border-zinc-700/80 shadow-[0_24px_50px_rgba(0,0,0,0.85)]"
        >
          {/* Top Bezel with Camera Dot */}
          <div className="absolute top-1.5 inset-x-0 flex items-center justify-center z-30">
            <div className="h-1.5 w-1.5 rounded-full bg-zinc-800 border border-zinc-700 shadow-inner" />
          </div>

          {/* Display Frame */}
          <div className="relative h-full w-full rounded-lg bg-zinc-950 border border-white/[0.08] overflow-hidden shadow-inner">
            <img
              src={src as string}
              alt="Interactive Workstation build"
              className="h-full w-full rounded-lg object-cover object-top"
            />
            {/* Subtle Screen Reflection Glare */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/[0.04] via-transparent to-transparent" />
          </div>
        </div>

        {/* Back Face: Authentic Space Black Aluminum Lid Shell (visible when MacBook is closed at rest) */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateX(180deg) translateZ(2px)",
          }}
          className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#424249] via-[#25252b] to-[#121216] border border-white/[0.12] shadow-[0_28px_70px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(0,0,0,0.8)] flex items-center justify-center overflow-hidden"
        >
          {/* Subtle anodized aluminum specular gradient */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(255,255,255,0.08),transparent_65%)]" />

          {/* Authentic Glossy Black Apple Logo */}
          <svg
            viewBox="0 0 384 512"
            aria-hidden="true"
            className="relative w-14 h-16 sm:w-16 sm:h-[4.5rem] drop-shadow-[0_1px_1px_rgba(255,255,255,0.08)]"
          >
            <defs>
              <linearGradient id="macbook-apple-gloss" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1c1c20" />
                <stop offset="48%" stopColor="#09090b" />
                <stop offset="50%" stopColor="#020203" />
                <stop offset="100%" stopColor="#000000" />
              </linearGradient>
            </defs>
            <path
              fill="url(#macbook-apple-gloss)"
              d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
            />
          </svg>

          {/* Subtle front lip chamfer highlight */}
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.14] to-transparent" />
        </div>
      </motion.div>
    </div>
  );
};

export const MacbookScroll = ({
  src,
  showGradient,
  title,
  badge,
}: {
  src?: string;
  showGradient?: boolean;
  title?: string | React.ReactNode;
  badge?: React.ReactNode;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Smooth scroll-driven 3D unfold transforms:
  // Starts completely closed (-122deg flush onto the tilted +58deg base), then opens smoothly to upright (0deg)
  const rotate = useTransform(scrollYProgress, [0.02, 0.55], [-122, 0]);
  const baseRotate = useTransform(scrollYProgress, [0.02, 0.55], [58, 12]);
  const chassisY = useTransform(scrollYProgress, [0.02, 0.55], [-90, 0]);

  // Title fade and slight upward float as scroll begins
  const textTransform = useTransform(scrollYProgress, [0, 0.22], [0, -25]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  // Subtle zoom-in after unfolding for cinematic immersion
  const workstationZoom = useTransform(scrollYProgress, [0.55, 0.9], [1, 1.03]);

  return (
    <div
      ref={ref}
      className="relative min-h-[165vh] sm:min-h-[185vh] md:min-h-[200vh] w-full"
    >
      {/* Sticky viewport stage: stays pinned in the safe zone below the fixed navbar */}
      <div className="sticky top-0 h-[100dvh] w-full flex flex-col items-center justify-center overflow-x-clip px-2 sm:px-4 pt-20 sm:pt-24 pb-6">
        
        {/* Title header (floats above closed chassis on md+ so open laptop centers cleanly below navbar) */}
        <motion.div
          style={{
            translateY: textTransform,
            opacity: textOpacity,
          }}
          className="mb-2 sm:mb-4 md:mb-0 md:absolute md:top-24 md:inset-x-0 md:mx-auto z-20 pointer-events-none text-center px-4 max-w-2xl shrink-0"
        >
          {title || (
            <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 2xl:text-5xl font-extrabold tracking-tight text-zinc-100 leading-tight">
              Interactive Workstation. <br />
              <span className="text-emerald-400 text-sm sm:text-base md:text-lg lg:text-xl font-medium">
                Scroll to unfold real production builds.
              </span>
            </span>
          )}
        </motion.div>

        {/* Responsive Scale Container (Fits entire open laptop cleanly in safe viewport below navbar) */}
        <div className="relative w-full max-w-[32rem] h-[380px] sm:h-[500px] md:h-[580px] xl:h-[600px] 2xl:h-[680px] flex items-center justify-center shrink-0">
          <div className="flex flex-col items-center origin-center transition-transform scale-[0.58] sm:scale-[0.74] md:scale-[0.76] lg:scale-[0.78] xl:scale-[0.80] 2xl:scale-[0.92] [perspective:1200px] shrink-0">
            {/* Framer Motion zoom & vertical centering container */}
            <motion.div
              style={{
                scale: workstationZoom,
                y: chassisY,
              }}
              className="flex flex-col items-center origin-center [transform-style:preserve-3d]"
            >
              {/* Authentic Screen Lid with 3D Hinge Transform */}
              <Lid
                src={src}
                rotate={rotate}
              />

              {/* Authentic Hinge Bar */}
              <div className="relative h-2 w-[82%] bg-gradient-to-b from-[#18181b] via-[#111113] to-[#09090b] border-x border-zinc-800 z-10 -mt-px shadow-sm" />

              {/* Authentic Aceternity Space Gray Aluminum Keyboard Base Deck */}
              <motion.div
                style={{
                  rotateX: baseRotate,
                  transformOrigin: "top",
                  transformStyle: "preserve-3d",
                }}
                className="relative -mt-px h-[20rem] sm:h-[22rem] w-[32rem] overflow-hidden rounded-b-2xl bg-gradient-to-b from-[#24242a] via-[#1e1e24] to-[#141418] border-x border-b border-zinc-700/60 shadow-[0_25px_60px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.18)]"
              >
                {/* Above keyboard bar */}
                <div className="relative h-8 sm:h-10 w-full">
                  <div className="absolute inset-x-0 mx-auto h-3.5 sm:h-4 w-[80%] bg-[#050505] rounded-b-sm" />
                </div>

                {/* Speakers + Keypad Row */}
                <div className="relative flex px-1">
                  <div className="mx-auto h-full w-[10%] overflow-hidden">
                    <SpeakerGrid />
                  </div>
                  <div className="mx-auto h-full w-[80%]">
                    <Keypad />
                  </div>
                  <div className="mx-auto h-full w-[10%] overflow-hidden">
                    <SpeakerGrid />
                  </div>
                </div>

                {/* Authentic Trackpad */}
                <Trackpad />

                {/* Bottom Thumb Notch */}
                <div className="absolute inset-x-0 bottom-0 mx-auto h-2 w-20 rounded-tl-3xl rounded-tr-3xl bg-gradient-to-t from-[#24242a] to-[#050505]" />

                {/* Optional gradient overlay */}
                {showGradient && (
                  <div className="absolute inset-x-0 bottom-0 z-50 h-40 w-full bg-gradient-to-t from-white via-white to-transparent dark:from-black dark:via-black" />
                )}

                {/* GitHub Badge on Base Deck */}
                {badge && <div className="absolute bottom-4 left-4 z-20">{badge}</div>}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Trackpad = () => {
  return (
    <div
      className="mx-auto my-1 h-32 w-[40%] rounded-xl"
      style={{
        boxShadow: "0px 0px 1px 1px #00000020 inset",
      }}
    ></div>
  );
};

export const Keypad = () => {
  return (
    <div className="mx-1 h-full [transform:translateZ(0)] rounded-md bg-[#050505] p-1 [will-change:transform]">
      {/* First Row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-10 items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
        >
          esc
        </KBtn>
        <KBtn>
          <IconBrightnessDown className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F1</span>
        </KBtn>
        <KBtn>
          <IconBrightnessUp className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F2</span>
        </KBtn>
        <KBtn>
          <IconTable className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F3</span>
        </KBtn>
        <KBtn>
          <IconSearch className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F4</span>
        </KBtn>
        <KBtn>
          <IconMicrophone className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F5</span>
        </KBtn>
        <KBtn>
          <IconMoon className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F6</span>
        </KBtn>
        <KBtn>
          <IconPlayerTrackPrev className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F7</span>
        </KBtn>
        <KBtn>
          <IconPlayerSkipForward className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F8</span>
        </KBtn>
        <KBtn>
          <IconPlayerTrackNext className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F8</span>
        </KBtn>
        <KBtn>
          <IconVolume3 className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F10</span>
        </KBtn>
        <KBtn>
          <IconVolume2 className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F11</span>
        </KBtn>
        <KBtn>
          <IconVolume className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F12</span>
        </KBtn>
        <KBtn>
          <div className="h-4 w-4 rounded-full bg-gradient-to-b from-neutral-900 from-20% via-black via-50% to-neutral-900 to-95% p-px">
            <div className="h-full w-full rounded-full bg-black" />
          </div>
        </KBtn>
      </div>

      {/* Second row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn>
          <span className="block">~</span>
          <span className="mt-1 block">`</span>
        </KBtn>
        <KBtn>
          <span className="block">!</span>
          <span className="block">1</span>
        </KBtn>
        <KBtn>
          <span className="block">@</span>
          <span className="block">2</span>
        </KBtn>
        <KBtn>
          <span className="block">#</span>
          <span className="block">3</span>
        </KBtn>
        <KBtn>
          <span className="block">$</span>
          <span className="block">4</span>
        </KBtn>
        <KBtn>
          <span className="block">%</span>
          <span className="block">5</span>
        </KBtn>
        <KBtn>
          <span className="block">^</span>
          <span className="block">6</span>
        </KBtn>
        <KBtn>
          <span className="block">&</span>
          <span className="block">7</span>
        </KBtn>
        <KBtn>
          <span className="block">*</span>
          <span className="block">8</span>
        </KBtn>
        <KBtn>
          <span className="block">(</span>
          <span className="block">9</span>
        </KBtn>
        <KBtn>
          <span className="block">)</span>
          <span className="block">0</span>
        </KBtn>
        <KBtn>
          <span className="block">&mdash;</span>
          <span className="block">_</span>
        </KBtn>
        <KBtn>
          <span className="block">+</span>
          <span className="block"> = </span>
        </KBtn>
        <KBtn
          className="w-10 items-end justify-end pr-[4px] pb-[2px]"
          childrenClassName="items-end"
        >
          delete
        </KBtn>
      </div>

      {/* Third row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-10 items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
        >
          tab
        </KBtn>
        <KBtn>
          <span className="block">Q</span>
        </KBtn>
        <KBtn>
          <span className="block">W</span>
        </KBtn>
        <KBtn>
          <span className="block">E</span>
        </KBtn>
        <KBtn>
          <span className="block">R</span>
        </KBtn>
        <KBtn>
          <span className="block">T</span>
        </KBtn>
        <KBtn>
          <span className="block">Y</span>
        </KBtn>
        <KBtn>
          <span className="block">U</span>
        </KBtn>
        <KBtn>
          <span className="block">I</span>
        </KBtn>
        <KBtn>
          <span className="block">O</span>
        </KBtn>
        <KBtn>
          <span className="block">P</span>
        </KBtn>
        <KBtn>
          <span className="block">{`{`}</span>
          <span className="block">{`[`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`}`}</span>
          <span className="block">{`]`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`|`}</span>
          <span className="block">{`\\`}</span>
        </KBtn>
      </div>

      {/* Fourth Row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-[2.8rem] items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
        >
          caps lock
        </KBtn>
        <KBtn>
          <span className="block">A</span>
        </KBtn>
        <KBtn>
          <span className="block">S</span>
        </KBtn>
        <KBtn>
          <span className="block">D</span>
        </KBtn>
        <KBtn>
          <span className="block">F</span>
        </KBtn>
        <KBtn>
          <span className="block">G</span>
        </KBtn>
        <KBtn>
          <span className="block">H</span>
        </KBtn>
        <KBtn>
          <span className="block">J</span>
        </KBtn>
        <KBtn>
          <span className="block">K</span>
        </KBtn>
        <KBtn>
          <span className="block">L</span>
        </KBtn>
        <KBtn>
          <span className="block">{`:`}</span>
          <span className="block">{`;`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`"`}</span>
          <span className="block">{`'`}</span>
        </KBtn>
        <KBtn
          className="w-[2.85rem] items-end justify-end pr-[4px] pb-[2px]"
          childrenClassName="items-end"
        >
          return
        </KBtn>
      </div>

      {/* Fifth Row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-[3.65rem] items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
        >
          shift
        </KBtn>
        <KBtn>
          <span className="block">Z</span>
        </KBtn>
        <KBtn>
          <span className="block">X</span>
        </KBtn>
        <KBtn>
          <span className="block">C</span>
        </KBtn>
        <KBtn>
          <span className="block">V</span>
        </KBtn>
        <KBtn>
          <span className="block">B</span>
        </KBtn>
        <KBtn>
          <span className="block">N</span>
        </KBtn>
        <KBtn>
          <span className="block">M</span>
        </KBtn>
        <KBtn>
          <span className="block">{`<`}</span>
          <span className="block">{`,`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`>`}</span>
          <span className="block">{`.`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`?`}</span>
          <span className="block">{`/`}</span>
        </KBtn>
        <KBtn
          className="w-[3.65rem] items-end justify-end pr-[4px] pb-[2px]"
          childrenClassName="items-end"
        >
          shift
        </KBtn>
      </div>

      {/* sixth Row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1">
            <span className="block">fn</span>
          </div>
          <div className="flex w-full justify-start pl-1">
            <IconWorld className="h-[6px] w-[6px]" />
          </div>
        </KBtn>
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1">
            <IconChevronUp className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">control</span>
          </div>
        </KBtn>
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1">
            <OptionKey className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">option</span>
          </div>
        </KBtn>
        <KBtn
          className="w-8"
          childrenClassName="h-full justify-between py-[4px]"
        >
          <div className="flex w-full justify-end pr-1">
            <IconCommand className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">command</span>
          </div>
        </KBtn>
        <KBtn className="w-[8.2rem]"></KBtn>
        <KBtn
          className="w-8"
          childrenClassName="h-full justify-between py-[4px]"
        >
          <div className="flex w-full justify-start pl-1">
            <IconCommand className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">command</span>
          </div>
        </KBtn>
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-start pl-1">
            <OptionKey className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">option</span>
          </div>
        </KBtn>
        <div className="mt-[2px] flex h-6 w-[4.9rem] flex-col items-center justify-end rounded-[4px] p-[0.5px]">
          <KBtn className="h-3 w-6">
            <IconCaretUpFilled className="h-[6px] w-[6px]" />
          </KBtn>
          <div className="flex">
            <KBtn className="h-3 w-6">
              <IconCaretLeftFilled className="h-[6px] w-[6px]" />
            </KBtn>
            <KBtn className="h-3 w-6">
              <IconCaretDownFilled className="h-[6px] w-[6px]" />
            </KBtn>
            <KBtn className="h-3 w-6">
              <IconCaretRightFilled className="h-[6px] w-[6px]" />
            </KBtn>
          </div>
        </div>
      </div>
    </div>
  );
};

export const KBtn = ({
  className,
  children,
  childrenClassName,
  backlit = true,
}: {
  className?: string;
  children?: React.ReactNode;
  childrenClassName?: string;
  backlit?: boolean;
}) => {
  return (
    <div
      className={cn(
        "[transform:translateZ(0)] rounded-[4px] p-[0.5px] [will-change:transform]",
        backlit && "bg-white/[0.2] shadow-xl shadow-white",
      )}
    >
      <div
        className={cn(
          "flex h-6 w-6 items-center justify-center rounded-[3.5px] bg-[#0A090D]",
          className,
        )}
        style={{
          boxShadow:
            "0px -0.5px 2px 0 #0D0D0F inset, -0.5px 0px 2px 0 #0D0D0F inset",
        }}
      >
        <div
          className={cn(
            "flex w-full flex-col items-center justify-center text-[5px] text-neutral-200",
            childrenClassName,
            backlit && "text-white",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export const SpeakerGrid = () => {
  return (
    <div
      className="mt-2 flex h-40 gap-[2px] px-[0.5px]"
      style={{
        backgroundImage:
          "radial-gradient(circle, #08080A 0.5px, transparent 0.5px)",
        backgroundSize: "3px 3px",
      }}
    ></div>
  );
};

export const OptionKey = ({ className }: { className: string }) => {
  return (
    <svg
      fill="none"
      version="1.1"
      id="icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      className={className}
    >
      <rect
        stroke="currentColor"
        strokeWidth={2}
        x="18"
        y="5"
        width="10"
        height="2"
      />
      <polygon
        stroke="currentColor"
        strokeWidth={2}
        points="10.6,5 4,5 4,7 9.4,7 18.4,27 28,27 28,25 19.6,25 "
      />
      <rect
        id="_Transparent_Rectangle_"
        className="st0"
        width="32"
        height="32"
        stroke="none"
      />
    </svg>
  );
};

const AceternityLogo = () => {
  return (
    <svg
      width="66"
      height="65"
      viewBox="0 0 66 65"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-3 w-3 text-white"
    >
      <path
        d="M8 8.05571C8 8.05571 54.9009 18.1782 57.8687 30.062C60.8365 41.9458 9.05432 57.4696 9.05432 57.4696"
        stroke="currentColor"
        strokeWidth="15"
        strokeMiterlimit="3.86874"
        strokeLinecap="round"
      />
    </svg>
  );
};

