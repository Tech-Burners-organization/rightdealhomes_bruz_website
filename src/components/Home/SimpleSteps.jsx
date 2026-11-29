"use client";

import Image from "next/image";
import Container from "../ui/Container";
import { motion, useInView } from "framer-motion";
import { ConfigProvider, Modal } from "antd";
import { allIcons, AllImages } from "../../../public/assets/AllImages";
import individualsLine from "../../../public/assets/icons/individualsLine.svg";
import employersLine from "../../../public/assets/icons/employersLine.svg";
import healthcareProvidersLines from "../../../public/assets/icons/healthcareProvidersLines.svg";
import insuranceCompaniesLines from "../../../public/assets/icons/insuranceCompaniesLines.svg";

import { useRef, useState } from "react";
import AnimatedUnderline from "../ui/AnimatedUnderline";
import { MdLocationOn } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";
import { AiOutlineCreditCard } from "react-icons/ai";
import { RiCarLine } from "react-icons/ri";
import { GiCheckMark } from "react-icons/gi";

const circleData = [
  {
    id: 1,
    image: (
      <MdLocationOn className="h-10 w-10 bg-primary  text-secondary-color "></MdLocationOn>
    ),
    title: "Enter Your Destination",
    description: (
      <div>
        <p className=" sm:text-lg ">
          Easily input your destination in our app to get started. Our intuitive
          interface ensures a hassle-free experience, helping you find the best
          route for your journey.
        </p>
      </div>
    ),
  },
  {
    id: 2,
    image: (
      <GiCheckMark className="h-10 w-10 bg-primary  text-secondary-color "></GiCheckMark>
    ),
    title: "Confirm Pick-Up Location",
    description: (
      <div>
        <p className=" sm:text-lg ">
          Select your pick-up location with precision. Whether you&apos;re at
          home, the office, or a public place, our app allows you to pinpoint
          your location for a smooth start to your ride.
        </p>
      </div>
    ),
  },
  {
    id: 3,
    image: (
      <AiOutlineCreditCard className="h-10 w-10 bg-primary  text-secondary-color "></AiOutlineCreditCard>
    ),
    title: "Choose Your Payment Method",
    description: (
      <div>
        <p className=" sm:text-lg ">
          Flexibility is key! Choose from multiple secure payment options,
          including credit/debit cards, mobile wallets, or cash, ensuring a
          seamless transaction every time.
        </p>
      </div>
    ),
  },
  {
    id: 4,
    image: (
      <RiCarLine className="h-10 w-10 bg-primary  text-secondary-color "></RiCarLine>
    ),
    title: " Ride with Confidence",
    description: (
      <div>
        <p className=" sm:text-lg ">
          Once booked, a nearby driver will promptly pick you up. Track their
          real-time arrival and enjoy a safe, comfortable ride with Bruz, where
          reliability meets convenience.
        </p>
      </div>
    ),
  },
  {
    id: 5,
    image: allIcons.insurance,
    title: "Public Health",
    description: (
      <div>
        <p className=" sm:text-lg ">
          Advance community health with data-driven tools and insights.
        </p>
        <p className="mt-5 sm:text-lg ">
          <span className="font-bold ">Chronic Disease Management: </span>
          Support preventative care and effective management of chronic
          conditions at scale.
        </p>
        <p className="mt-5 sm:text-lg ">
          <span className="font-bold ">Data Insights for Policy: </span>
          Leverage real-time analytics to guide impactful public health
          policies.
        </p>
        <p className="mt-5 sm:text-lg ">
          <span className="font-bold ">Improved Population Health: </span>
          Drive better health outcomes across communities with coordinated care
          solutions.
        </p>
      </div>
    ),
  },
];

const SimpleSteps = () => {
  //* It's Use to Show Modal
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);

  const showViewModal = (record) => {
    setCurrentRecord(record);
    setIsViewModalVisible(true);
  };

  const handleCancel = () => {
    setCurrentRecord(null);
    setIsViewModalVisible(false);
  };

  const view = useRef(null);
  const inView = useInView(view);
  return (
    <div id="simple-steps" className="py-20 overflow-hidden ">
      <Container>
        <div>
          {" "}
          <div className="mb-10 md:mb-16 lg:mb-20">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[45px] font-semibold text-base-color mb-2 text-center">
              Simple Steps to Book Your Ride
            </h1>
            <AnimatedUnderline className="mx-auto" />
          </div>
          <div
            ref={view}
            className="grid sm:grid-cols-3 gap-5 justify-items-center items-center relative"
          >
            {/* First 2 Circle  */}
            <div className="flex flex-col justify-between gap-y-5 sm:gap-y-60 ">
              <div className="flex  justify-between items-center ">
                <motion.div
                  initial={{ x: -100, opacity: 0 }}
                  animate={inView ? { x: 0, opacity: 1 } : ""}
                  transition={{
                    duration: 1,
                  }}
                  onClick={() => showViewModal(circleData[0])}
                  className="cursor-pointer bg-[#F7F8F8] h-auto flex gap-2 items-center p-4 rounded border border-base-color w-60 sm:text-lg lg:text-xl"
                  style={{ boxShadow: "0px 0px 3px 1px #FFFAEB" }}
                >
                  <MdLocationOn className="h-10 w-10 bg-primary  text-secondary-color "></MdLocationOn>
                  <p> Enter Your Destination</p>
                </motion.div>
                <Image
                  src={individualsLine}
                  alt="line"
                  className="hidden sm:block absolute right-[57%] top-[10%] -z-10"
                />
              </div>
              <div className="flex  justify-between items-center ">
                <motion.div
                  initial={{ x: -100, opacity: 0 }}
                  animate={inView ? { x: 0, opacity: 1 } : ""}
                  transition={{
                    duration: 1,
                  }}
                  onClick={() => showViewModal(circleData[1])}
                  className="cursor-pointer bg-[#F7F8F8] h-auto flex gap-5 items-center p-4 rounded border border-base-color w-60 sm:text-lg lg:text-xl"
                  style={{ boxShadow: "0px 0px 3px 1px #FFFAEB" }}
                >
                  <GiCheckMark className="h-10 w-10 bg-primary  text-secondary-color "></GiCheckMark>
                  <p> Confirm Pick-Up Location</p>
                </motion.div>
                <Image
                  src={employersLine}
                  alt="line"
                  className="hidden sm:block absolute right-[55%] top-[65%] -z-10"
                />
              </div>
            </div>
            {/* Logo  */}
            <div>
              <motion.div
                className="bg-[#FFB31F]/10 rounded-full flex justify-center items-center"
                initial={{ padding: 8, margin: 0 }}
                animate={{ padding: 4, margin: 4 }}
                transition={{
                  duration: 0.7, // Duration for smooth animation
                  ease: "easeInOut", // Smooth easing
                  repeat: Infinity, // Repeat indefinitely
                  repeatType: "reverse", // Reverse after each cycle
                }}
              >
                <motion.div
                  className="bg-[#FFB31F]/20 rounded-full flex justify-center items-center"
                  initial={{ padding: 12, margin: 0 }}
                  animate={{ padding: 8, margin: 4 }}
                  transition={{
                    duration: 0.7,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                >
                  <motion.div
                    className="bg-[#FFB31F]/30 rounded-full flex justify-center items-center"
                    initial={{ padding: 16, margin: 0 }}
                    animate={{ padding: 12, margin: 4 }}
                    transition={{
                      duration: 0.7,
                      ease: "easeInOut",
                      repeat: Infinity,
                      repeatType: "reverse",
                    }}
                  >
                    <motion.div
                      className="bg-[#FFB31F]/40 rounded-full flex justify-center items-center"
                      initial={{ padding: 20, margin: 0 }}
                      animate={{ padding: 16, margin: 4 }}
                      transition={{
                        duration: 0.7,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatType: "reverse",
                      }}
                    >
                      <div className="bg-[#FFB31F]/50 w-20 h-20 sm:w-24 sm:h-24 lg:w-40 lg:h-40 rounded-full flex justify-center items-center p-5">
                        <Image
                          src={AllImages.logo}
                          alt="logo"
                          width={0} // Set a fixed width and height for the image
                          height={0}
                          sizes="100vw"
                          className="w-full h-auto"
                        />
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
            {/* Secound 2 Circle  */}
            <div className="flex flex-col justify-between gap-y-5 sm:gap-y-60 ">
              <div className="flex  justify-between items-center ">
                <motion.div
                  initial={{ x: 100, opacity: 0 }}
                  animate={inView ? { x: 0, opacity: 1 } : ""}
                  transition={{
                    duration: 1,
                  }}
                  onClick={() => showViewModal(circleData[2])}
                  className="cursor-pointer bg-[#F7F8F8] h-auto flex gap-5 items-center p-4 rounded border border-base-color w-60 sm:text-lg lg:text-xl"
                  style={{ boxShadow: "0px 0px 3px 1px #FFFAEB" }}
                >
                  <AiOutlineCreditCard className="h-10 w-10 bg-primary  text-secondary-color "></AiOutlineCreditCard>
                  <p>Choose Your Payment Method</p>
                </motion.div>
                <Image
                  src={healthcareProvidersLines}
                  alt="line"
                  className="hidden sm:block absolute sm:right-[10%] md:right-[15%] lg:right-[27%] top-[10%] -z-10"
                />
              </div>
              <div className="flex  justify-between items-center ">
                <motion.div
                  initial={{ x: 100, opacity: 0 }}
                  animate={inView ? { x: 0, opacity: 1 } : ""}
                  transition={{
                    duration: 1,
                  }}
                  onClick={() => showViewModal(circleData[3])}
                  className="cursor-pointer bg-[#F7F8F8] h-auto flex gap-5 items-center p-4 rounded border border-base-color w-60 sm:text-lg lg:text-xl"
                  style={{ boxShadow: "0px 0px 3px 1px #FFFAEB" }}
                >
                  <RiCarLine className="h-10 w-10 bg-primary  text-secondary-color "></RiCarLine>
                  <p> Ride with Confidence</p>
                </motion.div>
                <Image
                  src={insuranceCompaniesLines}
                  alt="line"
                  className="hidden sm:block absolute sm:right-[10%] md:right-[15%] lg:right-[27%] top-[70%] -z-10"
                />
              </div>
            </div>
          </div>
        </div>

        <ConfigProvider
          theme={{
            components: {
              Modal: {
                contentBg: "#FFF4F3",
              },
            },
          }}
        ></ConfigProvider>
        <Modal
          open={isViewModalVisible}
          onCancel={handleCancel}
          footer={null}
          centered
          className="lg:!w-[500px]"
        >
          <div className="p-5">
            <div className="flex items-center mb-5 gap-2">
              <div>{currentRecord?.image}</div>
              <h4 className="text-base-color text-lg sm:text-xl lg:text-2xl">
                {currentRecord?.title}
              </h4>
            </div>
            <div>{currentRecord?.description}</div>
          </div>
        </Modal>
      </Container>
    </div>
  );
};

export default SimpleSteps;
