"use client";

import React from "react";
import {
  FaBook,
  FaCar,
  FaCode,
  FaLaptop,
  FaMitten,
  FaMobile,
  FaMusic,
  FaRobot,
  FaServer,
} from "react-icons/fa";
import { FaCompassDrafting, FaGear, FaHillRockslide } from "react-icons/fa6";
import { motion } from "framer-motion";
import { Variants } from "framer-motion";

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const About = () => {
  return (
    <motion.div
      className="container max-w-7xl mx-auto py-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-4xl font-bold mb-8 text-center">About Me</h1>

      {/* Bio Section */}
      <motion.section
        className="mb-16"
        custom={1}
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        <p className="text-lg text-gray-500 dark:text-gray-300 max-w-3xl mx-auto text-center">
          Hello, my name is Olivia and I am full stack developer with a
          background in web and mobile app development, a passion for thoughtful
          UI design, and an eye for detail. I enjoy building clean, responsive
          interfaces and bringing creative ideas to life — whether that&apos;s
          through code or through my hobbies like crochet.
        </p>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        className="mb-16"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        <h2 className="section-title">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <FaMobile className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Mobile Development</h3>
            <ul className="text-gray-500 dark:text-gray-300 space-y-2">
              <li>React Native: Expo</li>
              <li>Swift: SwiftUI, Swift Storyboard</li>
              <li>Kotlin: Android Studio</li>
            </ul>
          </div>

          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <FaLaptop className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Web Development</h3>
            <ul className="text-gray-500 dark:text-gray-300 space-y-2">
              <li>React.js, Next.js, Node.js, Express.js,</li>
              <li>RESTful APIs, JSON,</li>
              <li>HTML5 / CSS3</li>
            </ul>
          </div>

          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <FaCode className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Programming Languages
            </h3>
            <ul className="text-gray-500 dark:text-gray-300 space-y-2">
              <li>Core: Java, JavaScript, TypeScript, Python, SQL</li>
              <li>Familiar: C#, C++, PHP</li>
            </ul>
          </div>

          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <FaServer className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Databases & Backend</h3>
            <ul className="text-gray-500 dark:text-gray-300 space-y-2">
              <li>Relational: MySQL, MS SQL</li>
              <li>NoSQL: Firebase Realtime Database, Cloud Firestore</li>
            </ul>
          </div>

          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <FaGear className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Tools & Platforms</h3>
            <ul className="text-gray-500 dark:text-gray-300 space-y-2">
              <li>Git, GitHub, GitLab,</li>
              <li>Docker, Postman, GCP,</li>
              <li>Unity</li>
            </ul>
          </div>

          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <FaCompassDrafting className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Design & Prototyping</h3>
            <ul className="text-gray-500 dark:text-gray-300 space-y-2">
              <li>Figma,</li>
              <li>Adobe XD</li>
            </ul>
          </div>
        </div>
      </motion.section>

      {/* Experience Section */}
      <motion.section
        className="mb-16"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        <h2 className="section-title">Experience</h2>
        <div className="max-x-3xl mx-auto space-y-8">
          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <FaCar className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Software Development Intern &#40;Co-op&#41;
            </h3>
            <p className="text-primary mb-2">
              J.D. Power - Autodata Solutions | May 2022 - Sept 2023
            </p>
            <p className="text-gray-500 dark:text-gray-300 mb-2">
              Conducted full-stack development of web applications within the
              Internal Services department using Java, JavaScript, SQL, HTML,
              CSS, and PHP.
            </p>
            <p className="text-gray-500 dark:text-gray-300 mb-2">
              Implemented new features and fixed bugs for front-end
              applications, web servers, and APIs.
            </p>
            <p className="text-gray-500 dark:text-gray-300">
              Created database reports by writing SQL query scripts using MS SQL
              and MySQL.
            </p>
          </div>

          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <FaRobot className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Robotics Technologist &#40;Part-time&#41;
            </h3>
            <p className="text-primary mb-2">
              Fanshawe College - Library Learning Commons | Nov 2024 - Present
            </p>
            <p className="text-gray-500 dark:text-gray-300 mb-2">
              Programmed and deployed event-specific behaviours and dialog flows
              for Fanshawe&apos;s Pepper humanoid robot using Choregraphe and Python,
              enhancing student engagement and supporting campus-wide
              initiatives.
            </p>
            <p className="text-gray-500 dark:text-gray-300 mb-2">
              Designed and developed interactive web applications with HTML,
              CSS, and JavaScript to be displayed on Pepper&apos;s tablet to enrich
              user interaction during events.
            </p>
            <p className="text-gray-500 dark:text-gray-300">
              Attended campus events as a technical representative,
              demonstrating Pepper&apos;s capabilities, answering questions, and
              educating students and the community on robotics.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Education Section */}
      <motion.section
        className="mb-16"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        <h2 className="section-title">Education</h2>

        <div className="max-x-3xl mx-auto space-y-8">
          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2">
              Bachelor of Engineering Science, Software Engineering with Co-op
            </h3>
            <p className="text-primary mb-2">
              Western University | 2019 - 2024
            </p>
            <p className="text-gray-500 dark:text-gray-300 mb-2">Graduated with distinction.</p>
            <p className="text-gray-500 dark:text-gray-300 mb-2">
              Studied programming fundamentals, web development, database
              management systems, operating systems, software requirements &
              analysis, artificial intelligence, game design & programming,
              cloud computing, software testing & maintenance, and information
              security.
            </p>
            <p className="text-gray-500 dark:text-gray-300 mb-2">
              Notable Project: Campus Accessibility Capstone Project - web app
              using React.js, Express.js, and MySQL.
            </p>
          </div>

          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2">
              Mobile Application Development Graduate Certificate
            </h3>
            <p className="text-primary mb-2">Fanshawe College | 2024 - 2025</p>
            <p className="text-gray-500 dark:text-gray-300 mb-2">
              Graduated with 4.18 GPA, on the President&apos;s Honour Roll.
            </p>
            <p className="text-gray-500 dark:text-gray-300 mb-2">
              Studied Android, iOS, and cross-platform mobile development using
              Android Studio with Kotlin, SwiftUI, Swift Storyboard, and React
              Native with JavaScript and TypeScript.
            </p>
            <p className="text-gray-500 dark:text-gray-300 mb-2">
              Studied progressive web applications, enterprise technologies,
              mobile security, and UI/UX design.
            </p>
            <p className="text-gray-500 dark:text-gray-300 mb-2">
              Notable Projects: Secret Santa App (React Native in JavaScript
              with Firebase Realtime database and authentication), Mars Rover App
              (Android Studio in Kotlin using NASA APIs), SwiftUI Components
              App (SwiftUI in Swift), Pomodoro Timer Study App (React Native in
              TypeScript).
            </p>
          </div>
        </div>
      </motion.section>

      {/* Hobbies & Interests Section */}
      <motion.section
        className="mb-16"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        <h2 className="section-title">Hobbies & Interests</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <FaMitten className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Crochet & Knitting</h3>
            <p className="text-gray-500 dark:text-gray-300">
              I love designing and crocheting cozy accessories, often drawing
              inspiration from nature. I am currently learning to knit, as well.
            </p>
          </div>

          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <FaHillRockslide className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Rock Climbing</h3>
            <p className="text-gray-500 dark:text-gray-300">
              Bouldering helps me disconnect and stay active. It&apos;s one of my
              favourite ways to recharge away from the screen.
            </p>
          </div>

          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <FaBook className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Reading</h3>
            <p className="text-gray-500 dark:text-gray-300">
              I enjoy fiction with strong characters and world building, plus
              the occasional tech or craft book.
            </p>
          </div>

          <div className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md">
            <FaMusic className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Music</h3>
            <p className="text-gray-500 dark:text-gray-300">
              I grew up playing multiple instruments and am always curating
              playlists to create my own personal soundtrack.
            </p>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default About;
