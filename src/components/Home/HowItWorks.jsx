"use client";

import { GiPeaceDove } from "react-icons/gi";
import { useInView, motion } from "framer-motion";
import { useRef } from "react";
import Container from "../ui/Container";
import AnimatedUnderline from "../ui/AnimatedUnderline";
import { FaRegCalendarAlt } from "react-icons/fa";
import { BsCalendarCheck } from "react-icons/bs";
import { LiaCarSideSolid } from "react-icons/lia";

const intro = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 1,
      staggerChildren: 0.25,
      delayChildren: 0.2,
    },
  },
};

const introChildren = {
  hidden: { opacity: 0, y: -100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, type: "spring", bounce: 0.5 },
  },
};

const icons = {
  initial: { y: 0 },
  animate: {
    y: 10,
    scale: 1,
    transition: {
      duration: 1,
      y: {
        duration: 2,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      },
    },
  },
};

const HowItWorks = () => {
  const view = useRef(null);
  const inView = useInView(view);
  return (
    <div id="how-it-works" className="py-14 sm:py-16 lg:py-20 bg-[#FFFAEB]">
      <Container>
        <div className="mb-10 md:mb-16 lg:mb-20">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[45px] font-semibold text-base-color mb-2 text-center">
            How It Works
          </h1>
          <AnimatedUnderline className="mx-auto" />
        </div>
        <motion.div
          className=" mx-auto grid grid-cols-1 md:grid-cols-3 justify-items-center items-center gap-5 text-center"
          ref={view}
          variants={intro}
          initial="hidden"
          animate={inView ? "visible" : ""}
        >
          <motion.div
            className="flex justify-center items-center gap-2 flex-col"
            variants={introChildren}
          >
            <motion.div
              variants={icons}
              initial="initial"
              animate="animate"
              className="p-5 rounded-full border-2 border-secondary-color mb-3 bg-secondary-color"
            >
              <BsCalendarCheck className="h-10 w-10 bg-primary  text-base-color "></BsCalendarCheck>
            </motion.div>
            <h2 className="text-primary dark:text-white text-lg md:text-xl lg:text-2xl font-bold">
              Plan Your Trip
            </h2>
            <p className="text-slate-700 dark:text-slate-300">
              Use our easy-to-navigate App to partner with your driver, whether
              that be for travel or delivery
            </p>
          </motion.div>

          <motion.div
            className="flex justify-center items-center gap-2 flex-col"
            variants={introChildren}
          >
            <motion.div
              variants={icons}
              initial="initial"
              animate="animate"
              className="p-5 rounded-full border-2 border-secondary-color mb-3 bg-secondary-color"
            >
              <FaRegCalendarAlt className="h-10 w-10 bg-primary  text-base-color "></FaRegCalendarAlt>
            </motion.div>
            <h2 className="text-primary dark:text-white text-lg md:text-xl lg:text-2xl font-bold">
              Book & Confirm
            </h2>
            <p className="text-slate-700 text-sm md:text-base dark:text-slate-300">
              Reserve your ride with just a few taps. Our system confirms your
              booking instantly, ensuring your ride is ready when you are.
            </p>
          </motion.div>

          <motion.div variants={introChildren}>
            <div className="flex justify-center items-center gap-2 flex-col">
              <motion.div
                variants={icons}
                initial="initial"
                animate="animate"
                className="p-5 rounded-full border-2 border-secondary-color mb-3 bg-secondary-color"
              >
                <LiaCarSideSolid className="h-10 w-10 bg-primary  text-base-color "></LiaCarSideSolid>
              </motion.div>
              <h2 className="text-primary dark:text-white text-2xl font-bold">
                Enjoy Your Journey
              </h2>
              <p className="text-slate-700 dark:text-slate-300">
                Relax and enjoy a safe, comfortable ride. Our rigorously vetted
                drivers ensure that your trip is pleasant and secure, every
                time.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </div>
  );
};

export default HowItWorks;
