"use client";
import React, { useRef } from "react";
import Container from "../ui/Container";
import AnimatedUnderline from "../ui/AnimatedUnderline";
import Image from "next/image";
import { AllOffering } from "../../../public/assets/AllImages";
import { motion, useInView } from "framer-motion";

const OurOfferingDetails = () => {
  const view = useRef(null);
  const inView = useInView(view);
  return (
    <div className="py-14 sm:py-16 lg:py-20 ">
      <Container>
        <div className="mb-10 md:mb-16 lg:mb-20">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[45px] font-semibold text-base-color mb-2 text-center">
            How It Works
          </h1>
          <AnimatedUnderline className="mx-auto" />
        </div>
        {/* 1st page section  */}
        <div className="grid grid-cols-1 lg:grid-cols-2 justify-items-center items-center gap-10 mt-16">
          <div className="!rounded-md">
            <Image
              alt="about_us"
              src={AllOffering.ourOffering1}
              width={0}
              height={0}
              sizes="100vw"
              className="w-screen rounded-md h-full object-cover"
            />
          </div>
          <div className="w-full ">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-base-color font-semibold mb-2  text-center tracking-wider">
              Book a Ride
            </h2>
            <p className="w-full text-lg sm:text-xl mb-10 text-center">
              Safe and trusted transportation, anytime, anywhere
            </p>
            <h4 className="text-lg sm:text-xl lg:text-2xl text-base-color font-semibold mb-3">
              Features:
            </h4>
            <ul className="list-disc list-inside">
              <li className="text-base-color text-lg sm:text-xl mb-4">
                <span className="font-semibold tracking-wider">
                  Quick Booking via Our App:{" "}
                </span>
                Enjoy a seamless and user-friendly experience with our app,
                allowing you to book your rides within seconds.
              </li>
              <li className="text-base-color text-lg sm:text-xl mb-4">
                <span className="font-semibold tracking-wider">
                  24/7 Availability:{" "}
                </span>
                Our service operates around the clock, ensuring you have access
                to reliable transportation whenever you need.
              </li>
              <li className="text-base-color text-lg sm:text-xl mb-4">
                <span className="font-semibold tracking-wider">
                  Affordable and Transparent Pricing:{" "}
                </span>
                Get a clear, upfront breakdown of your ride cost before booking.
                We ensure fair and competitive pricing with no hidden fees.
              </li>
            </ul>
          </div>
        </div>
        {/* 2nd page section  */}
        <div className="grid grid-cols-1 lg:grid-cols-2 justify-items-center items-center gap-10 mt-10 sm:mt-16 lg:mt-20">
          <div className="rounded-md order-first lg:order-last">
            <Image
              alt="about_us"
              src={AllOffering.ourOffering2}
              width={0}
              height={0}
              sizes="100vw"
              className="w-screen rounded-md h-full object-cover"
            />
          </div>
          <div className="w-full ">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-base-color font-semibold mb-2 text-center tracking-wider">
              Book A Delivery
            </h2>
            <p className="w-full text-lg sm:text-xl mb-10  text-center">
              Reliable Delivery Solutions
            </p>
            <h4 className="text-lg sm:text-xl lg:text-2xl text-base-color font-semibold mb-3">
              Features:
            </h4>
            <ul className="list-disc pl-5">
              <li className="text-base-color text-lg sm:text-xl mb-4">
                <span className="font-semibold tracking-wider">
                  Fast and Reliable Deliveries:{" "}
                </span>
                Ensure your packages are delivered promptly and securely,
                whether it’s for personal needs or business requirements.
              </li>
              <li className="text-base-color text-lg sm:text-xl mb-4">
                <span className="font-semibold tracking-wider">
                  Real-Time Tracking:{" "}
                </span>
                Stay informed at every step of the delivery process with
                real-time tracking.
              </li>
              <li className="text-base-color text-lg sm:text-xl mb-4">
                <span className="font-semibold tracking-wider">
                  Flexible Scheduling Options:{" "}
                </span>
                Choose between same-day delivery for urgent needs or scheduled
                deliveries for convenience.
              </li>
            </ul>
          </div>
        </div>
        {/* 3rd page section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 justify-items-center items-center gap-10   mt-10 sm:mt-16 lg:mt-20">
          <div className="rounded-md">
            <Image
              alt="about_us"
              src={AllOffering.ourOffering3}
              width={0}
              height={0}
              sizes="100vw"
              className="w-screen rounded-md h-full object-cover"
            />
          </div>
          <div className="w-full ">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-base-color font-semibold mb-2 text-center tracking-wider">
              Hire A Car
            </h2>
            <p className="w-full text-lg sm:text-xl mb-5  text-center">
              Flexible Car Hire Options
            </p>
            <h4 className="text-lg sm:text-xl lg:text-2xl text-base-color font-semibold mb-3 tracking-wider">
              Features:
            </h4>
            <ul className="list-disc pl-5">
              <li className="text-base-color text-lg sm:text-xl mb-4 ">
                <span className="font-semibold tracking-wider">
                  Variety of Vehicles:{" "}
                </span>
                Select from a wide range of vehicles to meet your needs,
                including compact cars for city driving.
              </li>
              <li className="text-base-color text-lg sm:text-xl mb-4">
                <span className="font-semibold tracking-wider">
                  Seamless Online Booking:{" "}
                </span>
                Use our easy-to-navigate platform to book your preferred vehicle
                with just a few clicks.
              </li>
              <li className="text-base-color text-lg sm:text-xl mb-4">
                <span className="font-semibold tracking-wider">
                  No Hidden Fees:{" "}
                </span>
                Enjoy transparent pricing with a detailed breakdown of costs
                displayed upfront.
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default OurOfferingDetails;
