"use client";
import React, { useRef } from "react";
import Container from "../ui/Container";
import AnimatedUnderline from "../ui/AnimatedUnderline";
import Image from "next/image";
import {
  All,
  AllAboutUs,
  AllAboutUsAboutUs,
} from "../../../public/assets/AllImages";
import { motion, useInView } from "framer-motion";

const AboutUsDetails = () => {
  const view = useRef(null);
  const inView = useInView(view);
  return (
    <div className="py-14 sm:py-16 lg:py-20 ">
      <Container>
        {/* 1st page section  */}
        <div className="grid grid-cols-1 lg:grid-cols-2 justify-items-center items-center gap-10 ">
          <div className="!rounded-md">
            <Image
              alt="about_us"
              src={AllAboutUs.aboutUs1}
              width={0}
              height={0}
              sizes="100vw"
              className="w-screen rounded-md h-full object-cover"
            />
          </div>
          <div className="w-full ">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-base-color font-semibold mb-2  text-center tracking-wider">
              Our Vision
            </h2>
            <p className="w-full text-lg sm:text-xl mb-10 text-center">
              At Bruz Cars, we envision a world where transportation is not only
              accessible but also contributes positively to society. By
              fostering sustainable practices and community development, we
              strive to be more than just a service provider — we aim to be a
              trusted partner in your everyday journeys.
            </p>
          </div>
        </div>
        {/* 2nd page section  */}
        <div className="grid grid-cols-1 lg:grid-cols-2 justify-items-center items-center gap-10 mt-10 sm:mt-16 lg:mt-20">
          <div className="rounded-md order-first lg:order-last">
            <Image
              alt="about_us"
              src={AllAboutUs.aboutUs2}
              width={0}
              height={0}
              sizes="100vw"
              className="w-screen rounded-md h-full object-cover"
            />
          </div>
          <div className="w-full ">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-base-color font-semibold mb-2 text-center tracking-wider">
              Our Commitment
            </h2>
            <p className="w-full text-lg sm:text-xl mb-10  text-center">
              We are committed to the highest standards of safety and ethics.
              Our drivers undergo rigorous vetting, ensuring that every ride is
              not just comfortable but secure. Through partnerships with
              businesses and communities, we create opportunities that drive
              economic growth and social equity.
            </p>
          </div>
        </div>
        {/* 3rd page section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 justify-items-center items-center gap-10   mt-10 sm:mt-16 lg:mt-20">
          <div className="rounded-md">
            <Image
              alt="about_us"
              src={AllAboutUs.aboutUs3}
              width={0}
              height={0}
              sizes="100vw"
              className="w-screen rounded-md h-full object-cover"
            />
          </div>
          <div className="w-full ">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-base-color font-semibold mb-2 text-center tracking-wider">
              Our Impact
            </h2>
            <p className="w-full text-lg sm:text-xl mb-5  text-center">
              Since our inception, Bruz Cars has empowered hundreds of drivers
              and served thousands of satisfied customers. By prioritizing
              ethical practices and innovative solutions, we continue to make a
              lasting impact in the transportation industry and beyond
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AboutUsDetails;
