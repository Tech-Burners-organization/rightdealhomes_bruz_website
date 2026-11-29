"use client";

import Image from "next/image";
import React, { useState } from "react";

import { AllImages } from "../../../public/assets/AllImages";

import { Swiper, SwiperSlide } from "swiper/react";
import { FiExternalLink } from "react-icons/fi";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

// import required modules
import { EffectFade, Autoplay } from "swiper/modules";
import Link from "next/link";
import { Button } from "antd";
import Container from "../ui/Container";
import ComingSoonModal from "../ui/ComingSoonModal";

export default function Banner() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <section className="relative h-screen flex items-center justify-center ">
      <Swiper
        spaceBetween={0}
        draggable={false}
        effect={"fade"}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        modules={[EffectFade, Autoplay]}
        className="mySwiper h-screen w-full "
      >
        <SwiperSlide>
          <Image
            src={AllImages.herobanner1}
            alt="banner-image"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover" }}
            className="absolute inset-0 w-full h-full object-center"
          />
          <div className="absolute inset-0 bg-black opacity-60"></div>
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={AllImages.herobanner2}
            alt="banner-image"
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
            className="absolute inset-0 w-full h-full object-center"
          />
          <div className="absolute inset-0 bg-black opacity-60"></div>
        </SwiperSlide>
      </Swiper>

      <div className="absolute w-full h-screen z-10 text-primary-color text-center flex justify-center items-center">
        <Container>
          <div>
            <h1 className=" mx-auto lg:text-5xl sm:text-4xl text-3xl font-semibold tracking-wider">
              Safe, Reliable, and Ethical Transportation at Your Fingertips.
            </h1>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-5 sm:gap-10 mt-12 ">
              {/* <Link href="/contact-us"> */}
              <button
                onClick={() => {
                  showModal();
                }}
                // icon={<FiExternalLink className="size-5" />}
                prefix={<FiExternalLink className="size-5" />}
                type="primary"
                className="tracking-wider flex text-bold justify-center items-center gap-2 px-10 py-2 text-lg sm:text-xl md:text-2xl bg-secondary-color border border-secondary-color text-base-color font-semibold rounded-full shadow-[0px_0px_40px_0px_rgba(0,0,0,0.08)]"
              >
                Download The Bruz App!
              </button>
              {/* </Link> */}
            </div>
          </div>
        </Container>
      </div>
      <ComingSoonModal
        isModalOpen={isModalOpen}
        handleCancel={handleCancel}
        message={"Our Apps Will Be Available Soon."}
      />
    </section>
  );
}
