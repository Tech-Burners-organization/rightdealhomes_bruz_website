import ContactUs from "@/components/ContactUs/ContactUs";
import SectionBanner from "@/components/shared/SectionBanner";

import React from "react";
import { AllAboutUs } from "../../../../public/assets/AllImages";
import OurTeams from "@/components/shared/OurTeams";
import Container from "@/components/ui/Container";
import HowItWorks from "@/components/Home/HowItWorks";
import AboutUsDetails from "@/components/AbouUs/AboutUsDetails";
import DownloadAppSection from "@/components/shared/DownloadAppSection";

export const metadata = {
  title: "About Bruz",
};

const sectionBanner = {
  image: AllAboutUs.aboutUsBanner,
  title: "About Bruz",
  description:
    "Welcome to Bruz Cars, a company dedicated to redefining transportation with safety, reliability, and community impact at its core. Our mission is simple: to provide ethical and sustainable solutions for individuals, families, and businesses worldwide. Founded on values of charitability, Bruz began their own journey by offering a program that allowed drivers to earn their own vehicle over time, empowering them the earn more than just a wage. It became a great opportunity to build a sustainable future for themselves. We believe in improving the quality of life for everyone and and so, our services are designed to make life more convenient.",
};
const page = () => {
  return (
    <div className="">
      <SectionBanner
        image={sectionBanner.image}
        title={sectionBanner.title}
        description={sectionBanner.description}
      />
      {/* <HowItWorks /> */}
      <AboutUsDetails />
      <OurTeams />
      <DownloadAppSection />
    </div>
  );
};

export default page;
