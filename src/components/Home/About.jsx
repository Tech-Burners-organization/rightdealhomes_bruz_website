"use client";

import { useRef } from "react";

import { useInView } from "framer-motion";
import Container from "../ui/Container";
import AnimatedUnderline from "../ui/AnimatedUnderline";
import { motion } from "framer-motion";
import Image from "next/image";
import { AllImages } from "../../../public/assets/AllImages";
import { GiScales } from "react-icons/gi";
import { MdVerified } from "react-icons/md";
import { FaHandsHelping } from "react-icons/fa";
import { Button } from "antd";
import Link from "next/link";

const intro = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 1,
      staggerChildren: 0.4,
      delayChildren: 0.2,
    },
  },
};

const introChildren = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.2, type: "spring" },
  },
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref);
  return (
    <div id="about-us" className="py-14 sm:py-16 lg:py-20 overflow-hidden">
      <Container>
        <div className="mb-10 md:mb-16 lg:mb-20">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[45px] font-semibold text-base-color mb-2 text-center">
            About Us
          </h1>
          <AnimatedUnderline className="mx-auto" />
        </div>
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
        >
          <div>
            <motion.div
              variants={intro}
              initial="hidden"
              animate={isInView ? "visible" : ""}
              className="flex flex-col items-start gap-5"
            >
              <motion.div
                variants={introChildren}
                className="flex items-center gap-5"
              >
                <div className="p-2 bg-secondary-color rounded-full">
                  <GiScales className="size-10 text-base-color" />
                </div>
                <div className="py-2 text-left">
                  <h4 className="text-lg sm:text-xl xl:text-2xl font-semibold tracking-wider mb-3">
                    Ethical and Trustworthy Service
                  </h4>
                  <p className="mt-1 text-base xl:text-lg tracking-wide">
                    We are founded on the principles of ethics, trust, and
                    family values, striving to transform transportation into a
                    positive experience for all.
                  </p>
                </div>
              </motion.div>
              <motion.div
                variants={introChildren}
                className="flex items-center gap-5"
              >
                <div className="p-2 bg-secondary-color rounded-full">
                  <MdVerified className="size-10 text-base-color" />
                </div>
                <div className="py-2 text-left">
                  <h4 className="text-lg sm:text-xl xl:text-2xl font-semibold tracking-wider mb-3">
                    Committed to Safety and Quality
                  </h4>
                  <p className="mt-1 text-base xl:text-lg tracking-wide">
                    Our mission is to provide safe, reliable, and ethical
                    transportation services. Safety is paramount, which is why
                    we ensure our drivers meet the highest standards through
                    rigorous vetting.
                  </p>
                </div>
              </motion.div>
              <motion.div
                variants={introChildren}
                className="flex items-center gap-5"
              >
                <div className="p-2 bg-secondary-color rounded-full">
                  <FaHandsHelping className="size-10 text-base-color" />
                </div>
                <div className="py-2 text-left">
                  <h4 className="text-lg sm:text-xl xl:text-2xl font-semibold tracking-wider mb-3">
                    Driven by Legacy and Community
                  </h4>
                  <p className="mt-1 text-base xl:text-lg tracking-wide">
                    Inspired by a family legacy of care, integrity, and
                    community support, we aim to uphold these values in modern
                    transportation, ensuring your well-being is always our top
                    priority.
                  </p>
                </div>
              </motion.div>
            </motion.div>
            {/* Button  */}
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : ""}
              transition={{ duration: 1, delay: 0.4 }}
              className="w-fit"
            >
              {" "}
              <Link href="/about">
                <Button
                  className="!bg-base-color !border !border-base-color mt-10 !px-10 !py-5 !text-lg !sm:text-xl !lg:text-2xl
            !text-secondary-color !font-semibold !rounded !shadow-[0px_0px_40px_0px_rgba(0,0,0,0.08)]"
                >
                  {" "}
                  Read More ...{" "}
                </Button>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ x: 200, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : ""}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <Image
              src={AllImages.aboutVideo}
              width={0}
              height={0}
              alt="hero-banner"
              className="rounded-xl w-full h-full aspect-square object-cover"
            />
          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default About;
