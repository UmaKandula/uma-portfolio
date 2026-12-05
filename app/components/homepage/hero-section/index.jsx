
"use client";

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaFacebook, FaTwitterSquare } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center gap-4 py-6 md:flex-row md:gap-6 md:py-8">
      <div className="order-2 flex flex-col items-start justify-center md:order-1 md:w-1/2">
        <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl">
          Hello, I'm
          <span className="mt-1 block whitespace-nowrap text-[clamp(1.15rem,3vw,2.4rem)]">
            {personalData.name}
          </span>
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#c4c4c4] md:text-base md:leading-7">
          {personalData.description}
        </p>

        <div className="my-3 flex flex-wrap items-center gap-4">
          {personalData.github && (
            <Link href={personalData.github} target="_blank" aria-label="GitHub">
              <BsGithub size={26} />
            </Link>
          )}

          {personalData.linkedIn && (
            <Link href={personalData.linkedIn} target="_blank" aria-label="LinkedIn">
              <BsLinkedin size={26} />
            </Link>
          )}

          {personalData.facebook && (
            <Link href={personalData.facebook} target="_blank" aria-label="Facebook">
              <FaFacebook size={26} />
            </Link>
          )}

          {personalData.leetcode && (
            <Link href={personalData.leetcode} target="_blank" aria-label="LeetCode">
              <SiLeetcode size={26} />
            </Link>
          )}

          {personalData.twitter && (
            <Link href={personalData.twitter} target="_blank" aria-label="Twitter">
              <FaTwitterSquare size={26} />
            </Link>
          )}
        </div>

        <div className="my-3 flex flex-wrap items-center gap-3">
          {personalData.resume && (
            <Link
              href={personalData.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white transition-transform duration-300 hover:scale-105"
            >
              View Resume
            </Link>
          )}

          <Link
            href="/#contact"
            className="rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white transition-transform duration-300 hover:scale-105"
          >
            Contact Me
          </Link>
        </div>
      </div>

      <div className="order-1 flex justify-center md:order-2 md:w-1/2">
        {personalData.profile && (
          <Image
            src={personalData.profile}
            alt={personalData.name}
            width={300}
            height={300}
            priority
            className="h-48 w-48 rounded-full border-4 border-violet-500 object-cover sm:h-56 sm:w-56 md:h-72 md:w-72"
          />
        )}
      </div>
    </section>
  );
}

export default HeroSection;
