"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Container from "../ui/Container";
import AnimatedUnderline from "../ui/AnimatedUnderline";
import Image from "next/image";
import { AllImages } from "../../../public/assets/AllImages";

const ourOfferingData = [
  {
    id: 1,
    images: AllImages.offer1,
    title: "Book A Ride",
    description: "Safe and trusted transportation, anytime, anywhere.",
  },
  {
    id: 2,
    images: AllImages.offer2,
    title: "Book A Delivery",
    description:
      "Reliable delivery solutions for groceries, parcels, and corporate needs.",
  },
  {
    id: 3,
    images: AllImages.offer3,
    title: "Hire a Car",
    description: "Flexible car hire options for long-term and short-term use.",
  },
];

const OurOffering = () => {
  const ref = useRef(null);
  const isInView = useInView(ref);
  return (
    <motion.div
      id="our-services"
      ref={ref}
      className="overflow-hidden py-14 sm:py-16 lg:py-20 mt-10"
    >
      <Container>
        <div className="mb-10 md:mb-16 lg:mb-20">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[40px] font-semibold text-base-color text-center mb-2">
            Our Services
          </h1>
          <AnimatedUnderline className="mx-auto" />
        </div>
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ourOfferingData.map((item) => (
            <motion.div
              initial={{
                x: item.id === 1 ? -200 : item.id === 3 ? 200 : 0,
                y: item.id === 2 ? 200 : 0,
                opacity: 0,
              }}
              animate={isInView ? { x: 0, y: 0, opacity: 1 } : ""}
              transition={{
                duration: 1,
              }}
              key={item.id}
              className="w-full sm:w-auto md:w-full h-full sm:h-[400px] mx-auto md:h-full relative rounded-xl shadow-[0px_0px_40px_0px_rgba(0,0,0,0.08)]"
            >
              <div>
                <Image
                  alt="our-offering1 ronded-xl"
                  src={item.images}
                  width={0}
                  height={0}
                  sizes="100vw"
                  className="w-full sm:w-auto md:w-full h-full sm:h-[400px] mx-auto md:h-full aspect-square rounded-xl"
                />
                <div className="absolute inset-0 bg-black/60 rounded-xl "></div>
              </div>
              <div className="absolute inset-0 h-full flex flex-col justify-center items-center gap-2 p-[5%]">
                <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-semibold  tracking-wider text-primary-color">
                  {item.title}
                </div>
                <div className="text-center text-white text-sm sm:text-base lg:text-lg xl:text-xl">
                  {item.description}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </motion.div>
  );
};

export default OurOffering;
