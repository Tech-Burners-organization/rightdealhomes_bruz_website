import SectionBanner from "@/components/shared/SectionBanner";
import React from "react";
import {
  AllAboutUs,
  AllBecomeADrive,
} from "../../../../public/assets/AllImages";
import RegistrationAsDriver from "@/components/BecomeADrive/RegistrationAsDriver";

const BecomeADriverPage = () => {
  const sectionBanner = {
    image: AllBecomeADrive.becomeadriverBanner,
    title: "Become a Driver with Bruz Crew!",
    description:
      "Are you ready to be your own boss? Join the Bruz Crew today! We’re looking for dedicated drivers to help us provide top-notch service to our customers. Simply fill out the form below to get started.",
  };
  return (
    <div>
      <SectionBanner
        image={sectionBanner.image}
        title={sectionBanner.title}
        description={sectionBanner.description}
      />

      <div>
        <RegistrationAsDriver />
      </div>
    </div>
  );
};

export default BecomeADriverPage;
