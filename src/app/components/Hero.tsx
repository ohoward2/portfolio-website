"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="py-24 container max-w-7xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto text-center space-y-8"
      >
        {/* Profile Image */}
        <div className="relative w-44 h-44 mx-auto mb-6">
          {/* Gradient glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500 via-purple-300 to-transparent blur-2xl opacity-70 scale-125 z-0" />
          <Image
            src="/profileImage.jpeg"
            alt="profile"
            width={176}
            height={176}
            className="rounded-full object-cover relative z-10 w-full h-full"
          />
        </div>

        {/* Heading */}
        <h1 className="py-8 text-4xl md:text-6xl font-bold">
          Hi, I&apos;m <span className="text-primary">Olivia Howard</span>
        </h1>

        {/* Short Tagline */}
        <p className="text-lg md:text-xl text-gray-500 dark:text-gray-300">
          Full stack developer crafting clean, responsive, and user-focused
          applications for web and mobile.
        </p>

        {/* Social Links */}
        <div className="flex justify-center space-x-6">
          <Link
            href="https://github.com/ohoward2"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-gray-600 hover:text-primary dark:text-gray-300 transition-colors duration-300"
          >
            <FaGithub />
          </Link>
          <Link
            href="https://linkedin.com/in/olivia-l-howard"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-gray-600 hover:text-primary dark:text-gray-300 transition-colors duration-300"
          >
            <FaLinkedin />
          </Link>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row justify-center gap-4 pt-4">
          <Link
            href="/about"
            className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/80 transition"
          >
            More About Me
          </Link>

          <Link
            href="/contact"
            className="bg-gray-500 text-white px-8 py-3 rounded-lg hover:bg-gray-300 hover:text-gray-800 transition"
          >
            Contact Me
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
