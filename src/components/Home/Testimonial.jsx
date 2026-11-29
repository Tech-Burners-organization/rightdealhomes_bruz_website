/* eslint-disable react/no-unescaped-entities */
"use client";
import React, { Suspense, useRef } from "react";
import Container from "../ui/Container";
import { AllImages } from "../../../public/assets/AllImages";
import { FaStar } from "react-icons/fa6";
import { GoArrowRight } from "react-icons/go";
import { GoArrowLeft } from "react-icons/go";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade, Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import TestimonialCard from "../ui/Testimonial/TestimonialCard";
import { motion, useInView } from "framer-motion";
import AnimatedUnderline from "../ui/AnimatedUnderline";
import Revel from "../ui/Animation/Revel";

const testimonials = [
  {
    id: 2,
    image: AllImages.testimonia2, // Replace with your actual image path
    name: "Sarah M.",
    role: "Home Care Specialist",
    message:
      "Providing care at home has been a rewarding experience. It's great to see families feel empowered and supported. Our services ensure patients are treated with dignity and respect, improving their quality of life.",
  },
  {
    id: 3,
    image: AllImages.testimonia3, // Replace with your actual image path
    name: "John D.",
    role: "Caregiver",
    message:
      "As a caregiver, I feel supported knowing that I have all the resources I need to care for my patient. The care plan and regular follow-ups ensure we're providing the best possible support.",
  },
  {
    id: 4,
    image: AllImages.testimonia4, // Replace with your actual image path
    name: "Emily R.",
    role: "Home Care Manager",
    message:
      "Managing home care services has been incredibly fulfilling. Our team works hard to ensure the comfort and safety of patients. It's wonderful to see the positive impact our care has on both patients and their families.",
  },
];

const Testimonial = () => {
  const ref = useRef(null);
  const isInView = useInView(ref);

  return (
    <motion.div
      id="testimonials"
      ref={ref}
      className="py-16 select-none overflow-hidden"
    >
      <div>
        <div className="mb-14 sm:mb-16 lg:mb-20">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[45px] font-semibold text-base-color mb-2 text-center">
            What Our Clients Say
          </h1>
          <AnimatedUnderline className="mx-auto" />
        </div>
      </div>
      <div className="bg-[#fffaeb] py-20">
        <Container>
          <div className="relative bg-[#fffaeb] ">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5 }}
              className=""
            >
              <Swiper
                slidesPerView={1}
                spaceBetween={50}
                loop={true}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                pagination={{
                  clickable: true,
                }}
                navigation={{
                  nextEl: ".custom-next",
                  prevEl: ".custom-prev",
                }}
                breakpoints={{
                  640: {
                    slidesPerView: 1,
                    spaceBetween: 50,
                  },
                  768: {
                    slidesPerView: 1,
                    spaceBetween: 50,
                  },
                  1024: {
                    slidesPerView: 1,
                    spaceBetween: 50,
                  },
                }}
                modules={[EffectFade, Navigation, Pagination, Autoplay]}
                className="mySwiper px-5 md:px-10 py-10"
              >
                {testimonials.map((item) => (
                  <SwiperSlide key={item.id}>
                    <TestimonialCard item={item} />
                  </SwiperSlide>
                ))}
              </Swiper>
              {/* Custom Navigation Buttons */}
              <div className="custom-prev absolute top-[50%] left-4 z-144 cursor-pointer text-[#FFB31F] text-2xl bg-[#0B0B0B] rounded py-1 px-2 -ml-3 md:ml-0">
                <GoArrowLeft />
              </div>
              <div className="custom-next absolute top-[50%] right-4 z-10 cursor-pointer text-[#FFB31F] text-2xl bg-[#0B0B0B] rounded py-1 px-2 -mr-3 md:mr-0">
                <GoArrowRight />
              </div>
            </motion.div>
          </div>
        </Container>
      </div>
    </motion.div>
  );
};

export default Testimonial;
