/* eslint-disable react/no-unescaped-entities */
"use client";
import Image from "next/image";
import { allIcons, AllImages } from "../../../public/assets/AllImages";
import Link from "next/link";
import Container from "../ui/Container";
import { FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa6";
import { LuInstagram } from "react-icons/lu";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <div
      className="relative  lg:h-[450px]"
      style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
    >
      <div className="lg:fixed lg:bottom-0 h-auto w-full">
        <footer className="pt-16 pb-5 bg-[#111111]">
          <Container>
            <div className="flex flex-col lg:flex-row justify-between items-start  mx-auto mb-12">
              {/* 1st */}
              <div className="mb-10 lg:mb-0 lg:w-2/3 flex flex-col ">
                <Image
                  src={AllImages.logo}
                  alt="logo"
                  width={0}
                  height={0}
                  sizes="100vw"
                  className="w-[150px] md:w-[150px] lg:w-[150px]"
                />
                {/* <p className="text-primary-color mt-4  lg:text-lg mb-12 w-4/5">
                  At Advocate, Your Well-Being, Our Commitment. We provide
                  compassionate care, clear guidance, and unwavering support
                  throughout your home care journey.
                </p> */}
              </div>

              {/* 2nd */}
              <div className="lg:w-1/3 flex flex-col gap-6 ">
                <p className="font-semibold text-xl mb-2 text-secondary-color">
                  Links
                </p>
                <div className="flex text-primary-color flex-col gap-6">
                  <div>
                    <Link href="/about-us">About Us</Link>
                  </div>
                  <div>
                    <Link href="/our-offering">Our Offering</Link>
                  </div>
                  <div>
                    <Link href="/contact-us">Contact Us</Link>
                  </div>
                </div>
              </div>

              {/* 3rd */}
              <div className="lg:w-1/3 flex flex-col gap-6 justify-start mt-6 lg:mt-0">
                <div>
                  <p className="font-semibold text-xl mb-2 text-secondary-color">
                    Email us
                  </p>
                  <p className=" text-xl mb-2 text-primary-color">
                    contact@bruzcars.com
                  </p>
                </div>
              </div>
            </div>
            <div className="">
              <div className="border-t border-[#222222] mt-10"></div>
              <div className="flex flex-col lg:flex-row justify-between lg:items-center mt-10 gap-10 lg:gap-0 mb-10">
                <div>
                  <p className="text-center text-primary-color/50 text-lg ">
                    &copy; {currentYear} Bruz. All Rights Reserved.
                  </p>
                </div>

                <div className="flex flex-col lg:flex-row justify-between gap-5 lg:text-lg">
                  <Link href="/about-us">
                    <p className="text-primary-color/60">About Us</p>
                  </Link>

                  <Link href="/privacy-policy">
                    <p className="text-primary-color/60">Privacy Policy</p>
                  </Link>
                  <Link href="/terms-of-use">
                    <p className="text-primary-color/60">Terms of Use</p>
                  </Link>
                </div>

                <div className="flex flex-col lg:flex-row gap-5 lg:gap-0">
                  <div className="flex flex-wrap gap-3 mb-4">
                    <div className="pl-0 p-2 rounded-full ">
                      <Link href="#">
                        <FaFacebook className="text-secondary-color size-7" />
                      </Link>
                    </div>
                    <div className="p-2 rounded-full ">
                      <Link href="#">
                        <FaLinkedin className="text-secondary-color size-7" />
                      </Link>
                    </div>
                    <div className="p-2 rounded-full ">
                      <Link href="#">
                        <FaYoutube className="text-secondary-color size-7" />
                      </Link>
                    </div>
                    <div className="p-2 rounded-full ">
                      <Link href="#">
                        <LuInstagram className="text-secondary-color size-7" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </footer>
      </div>
    </div>
  );
}
