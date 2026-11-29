"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { allIcons, AllImages } from "../../../public/assets/AllImages";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

// import required modules
import { Navigation } from "swiper/modules";
import Image from "next/image";
import Container from "../ui/Container";
import {
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdWork,
} from "react-icons/md";
import { BsPersonVcardFill } from "react-icons/bs";
import Link from "next/link";
import AnimatedUnderline from "../ui/AnimatedUnderline";

const teamMembers = [
  {
    id: 1,
    image: AllImages.teamLuca, // Using another image from AllImages
    name: "Luca Gibson",
    designation: "Founder & CEO",
  },
  {
    id: 2,
    image: AllImages.teamKaina, // Using AllImages.profile to refer to the image
    name: "Kaina Dinies Muchindu",
    designation: "Director & Co-Founder",
  },
  {
    id: 3,
    image: AllImages.teamAlyceSakala, // Using another image from AllImages
    name: "Alyce Sakala",
    designation: "Head of Business",
  },
  {
    id: 4,
    image: AllImages.teamKwziasSakala, // Using AllImages.profile again
    name: "Kezias Sakala",
    designation: "Fleet Manager",
  },
];

const OurTeams = () => {
  const ref = useRef(null);
  const isInView = useInView(ref);
  return (
    <motion.div
      id="meet-the-team"
      ref={ref}
      className="overflow-hidden py-14 sm:py-16 lg:py-20 "
    >
      <Container>
        <div className="mb-10">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[40px] font-semibold text-base-color text-center mb-2">
            Meet the Team
          </h1>
          <AnimatedUnderline className="mx-auto" />
        </div>

        <motion.div
          animate={isInView ? { y: 0, opacity: 1 } : { y: 400, opacity: 0 }}
          transition={{ duration: 1.5 }}
        >
          <div className="relative">
            <Swiper
              slidesPerView={1}
              spaceBetween={20}
              navigation={{
                nextEl: ".custom-next",
                prevEl: ".custom-prev",
              }}
              breakpoints={{
                640: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                },
                1400: {
                  slidesPerView: 4,
                  spaceBetween: 20,
                },
              }}
              modules={[Navigation]}
              className="mySwiper  py-10"
            >
              {teamMembers.map((teamMember, i) => (
                <SwiperSlide key={i}>
                  <div className="max-w-xs mx-auto rounded-lg shadow hover:shadow-lg transition-shadow duration-300">
                    {/* Image Section */}

                    <Image
                      src={teamMember.image} // Replace with your image path
                      alt={teamMember.name} // Dynamic alt text for accessibility
                      className="rounded-t-lg w-screen h-80 object-cover  object-top"
                    />

                    {/* Card Content */}
                    <div className="p-2">
                      <h3 className="text-xl  font-semibold text-base-color mb-0">
                        {teamMember.name}
                      </h3>
                      <div className="flex items-center gap-1">
                        {teamMember.designation}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            {/* Custom Navigation Buttons */}
            <div className="select-none custom-prev absolute top-[0%] right-28 z-10 cursor-pointer text-secondary-color bg-base-color rounded-full p-1 -mt-[20px]">
              <MdKeyboardArrowLeft className="size-8" />
            </div>
            <div className="select-none custom-next absolute top-[0%] right-5 z-10 cursor-pointer text-secondary-color bg-base-color rounded-full p-1 -mt-[20px]">
              <MdKeyboardArrowRight className="size-8" />
            </div>
          </div>
        </motion.div>
      </Container>
    </motion.div>
  );
};

export default OurTeams;
