import RegistrationAsPartner from "@/components/PartnerWithUs/RegisterAsPatner";
import SectionBanner from "@/components/shared/SectionBanner";
import React from "react";
import { AllImages } from "../../../../public/assets/AllImages";

const partnerWithUsPage = () => {
  const sectionBanner = {
    image: AllImages.partnerBanner,
    title: "Partner With Us",
    description:
      "We’re looking to collaborate with businesses like yours! Whether you’re a hotel providing VIP transportation, a shop offering delivery services, or any business that values excellence, let’s work together to create value for our customers.",
  };
  return (
    <div>
      <SectionBanner
        image={sectionBanner.image}
        title={sectionBanner.title}
        description={sectionBanner.description}
      />

      <div>
        <RegistrationAsPartner />
      </div>
    </div>
  );
};

export default partnerWithUsPage;
