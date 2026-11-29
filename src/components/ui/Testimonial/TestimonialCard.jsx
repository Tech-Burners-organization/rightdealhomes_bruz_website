import Image from "next/image";
import React from "react";
import { FaStar } from "react-icons/fa6";

const TestimonialCard = ({ item }) => {
  return (
    <div className="flex flex-col justify-stretch items-center xl:gap-10 bg-transparent overflow-hidden">
      <div className="flex flex-col items-center md:items-start md:px-5 xl:px-10 py-5 text-center">
        <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-3xl font-medium mb-1 md:mb-4 tracking-wide">
          {item.message}
        </h1>
        <Image
          src={item.image}
          alt="Testimonial"
          width={0}
          height={0}
          sizes="100vw"
          className=" h-20 w-20 rounded-full object-cover mx-auto mt-5"
        />
        <p className="w-full text-lg sm:text-xl lg:text-2xl mt-5  text-center mb-1 ">
          {item.name}
        </p>{" "}
        <p className="  lg:text-lg w-full font-medium text-center mb-3">
          {item.role}
        </p>
        <div className="w-fit mx-auto flex items-center justify-center">
          <div className="w-fit mx-auto text-center flex gap-2 items-center justify-center">
            <FaStar className="size-5 text-[#FEC84B]" />
            <FaStar className="size-5 text-[#FEC84B]" />
            <FaStar className="size-5 text-[#FEC84B]" />
            <FaStar className="size-5 text-[#FEC84B]" />
            <FaStar className="size-5 text-[#FEC84B]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
