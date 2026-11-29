import ContactUs from "@/components/ContactUs/ContactUs";
import SectionBanner from "@/components/shared/SectionBanner";
import React from "react";
import { AllImages } from "../../../../public/assets/AllImages";

export const metadata = {
  title: "Contact Us",
};

const sectionBanner = {
  image: AllImages.contactUs,
  title: "Contact Us",
  description:
    "We’re here to help! If you have any questions or concerns, please don’t hesitate to reach out to us. We’re always happy to assist you.",
};

const page = () => {
  return (
    <div className="">
      <SectionBanner
        image={sectionBanner.image}
        title={sectionBanner.title}
        description={sectionBanner.description}
      />
      <ContactUs />
    </div>
  );
};

export default page;
