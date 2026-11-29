"use client";
import React, { useRef, useState } from "react";
import Container from "../ui/Container";
import Image from "next/image";
import { Button } from "antd";
import { allIcons, AllImages } from "../../../public/assets/AllImages";
import ComingSoonModal from "../ui/ComingSoonModal";
import { motion, useInView } from "framer-motion";
import Revel from "../ui/Animation/Revel";

const mobile = {
  initial: { y: 400, opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 1.5,
    },
  },
};

const DownloadAppSection = () => {
  const view = useRef(null);
  const inView = useInView(view);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <section
      id="download-app"
      className="overflow-hidden pt-14 sm:pt-16 lg:pt-20   bg-[#FFFAEB]"
    >
      <Container className="max-w-[1450px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 items-center">
          <div className="text-start lg:justify-self-start mt-10 lg:mt-0 ">
            <Revel className="pt-2">
              <h2 className="text-base-color text-3xl md:text-4xl xl:text-5xl font-bold mb-5">
                Safe and Reliable Transportation Made Simple
              </h2>
            </Revel>
            <Revel className="pt-2">
              <p className="text-base-color md:text-lg lg:text-xl mb-10">
                Join Bruz Cars today and experience convenience like never
                before. Your trusted partner for rides, deliveries, and car
                hire.
              </p>
            </Revel>

            <div className="flex justify-start items-center gap-2">
              <Button
                onClick={() => {
                  showModal();
                }}
                className=" text-start gap-1 py-8  md:w-[200px] bg-base-color border-none rounded-xl"
              >
                <Image
                  src={allIcons.playstore}
                  alt="play_store"
                  width={0}
                  height={0}
                  sizes="100vw"
                  className="h-[20px] w-[20px] sm:h-[30px] sm:w-[30px] md:h-[40px] md:w-[40px]"
                />
                <div>
                  <p className="text-xs text-primary-color mb-1">
                    Download on the
                  </p>
                  <h4 className="text-primary-color text-sm sm:text-lg md:text-xl">
                    Google Play
                  </h4>
                </div>
              </Button>
              <Button
                onClick={() => {
                  showModal();
                }}
                className=" text-start gap-1 py-8  md:w-[200px] bg-base-color border-none rounded-xl"
              >
                <Image
                  src={allIcons.appleStore}
                  alt="apple_store"
                  width={0}
                  height={0}
                  sizes="100vw"
                  className="h-[20px] w-[20px] sm:h-[30px] sm:w-[30px] md:h-[40px] md:w-[40px]"
                />
                <div>
                  <p className="text-xs text-primary-color mb-1">
                    Download on the
                  </p>
                  <h4 className="text-primary-color text-sm sm:text-lg md:text-xl">
                    Apple Store
                  </h4>
                </div>
              </Button>
            </div>
          </div>
          <motion.div
            ref={view}
            variants={mobile}
            initial="initial"
            // animate=""
            animate={inView ? "animate" : ""}
            className="justify-self-center lg:justify-self-end order-first lg:order-last"
          >
            <Image
              src={AllImages.smartPhone}
              alt="play_store"
              width={0}
              height={0}
              sizes="100vw"
              className=""
            />
          </motion.div>
        </div>
      </Container>
      <ComingSoonModal
        isModalOpen={isModalOpen}
        handleCancel={handleCancel}
        message={"Our Apps Will Be Available Soon."}
      />
    </section>
  );
};

export default DownloadAppSection;
