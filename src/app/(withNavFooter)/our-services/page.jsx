import OurOfferingDetails from "@/components/OurOffering/OurOfferingDetails";
import SectionBanner from "@/components/shared/SectionBanner";
import React from "react";
import { AllOffering } from "../../../../public/assets/AllImages";
import DownloadAppSection from "@/components/shared/DownloadAppSection";

const sectionBanner = {
  image: AllOffering.offeringBanner,
  title: "Our Services",
};

const page = () => {
  return (
    <div>
      <SectionBanner image={sectionBanner.image} title={sectionBanner.title} />
      <OurOfferingDetails />
      <DownloadAppSection />
    </div>
  );
};

export default page;
