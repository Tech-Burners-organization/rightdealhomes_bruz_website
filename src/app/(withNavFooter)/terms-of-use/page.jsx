/* eslint-disable react/no-unescaped-entities */
import Container from "@/components/ui/Container";
import { Divider } from "antd";
import React from "react";
import { AllImages } from "../../../../public/assets/AllImages";
import SectionBanner from "@/components/shared/SectionBanner";

export const metadata = {
  title: "Terms of Use",
};

const sectionBanner = {
  image: AllImages.privacyPolicy,
  title: "Terms of Use",
};

export default function TermsOfUse() {
  return (
    <div className="min-h-screen mb-20">
      <SectionBanner image={sectionBanner.image} title={sectionBanner.title} />
      <Container>
        <div className="mt-20">
          {/* Introduction */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Introduction
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              These Terms and Conditions ("Terms") govern your use of Bruz's
              services, including our website, mobile applications, and any
              related offerings. By accessing or using Bruz, you agree to be
              bound by these Terms.
            </p>
            <p className="text-base-color text-justify leading-relaxed">
              If you do not agree with any part of these Terms, please refrain
              from using our services.
            </p>
          </div>

          {/* Use of Services & Eligibility */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Use of Services
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              Bruz provides ride-sharing and transportation services to connect
              passengers with drivers. Our services are designed for personal
              and professional use. Misuse of our platform for unlawful or
              unauthorized purposes is strictly prohibited.
            </p>
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold mt-10">
              Eligibility
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              You must be at least 18 years of age to use Bruz's services. By
              creating an account, you confirm that the information you provide
              is accurate, complete, and up-to-date.
            </p>
          </div>

          {/* Fees and Payment */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Fees and Payment
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-5">
              Bruz operates on a fare-based system. By booking a ride, you agree
              to pay the applicable fees displayed at the time of booking.
            </p>
            <h4 className="text-base-color font-semibold mb-3">
              Refund Policy:
            </h4>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              Refunds are not provided for cancellations made after the ride
              begins or for any unused services. Partial refunds may apply in
              the case of driver no-shows or disputes resolved in favor of the
              passenger.
            </p>
            <h4 className="text-base-color font-semibold mb-3">
              Cancellation Policy:
            </h4>
            <p className="text-base-color text-justify leading-relaxed">
              You may cancel a ride before the driver arrives. Cancellation fees
              may apply if the cancellation is made after a driver has been
              dispatched.
            </p>
          </div>

          {/* Passenger Responsibilities */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Passenger Responsibilities
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              <span className="font-semibold">Accurate Information:</span>{" "}
              Passengers are required to provide accurate details during
              booking, including pick-up and drop-off locations.
            </p>
            <p className="text-base-color text-justify leading-relaxed">
              <span className="font-semibold">Appropriate Conduct:</span>{" "}
              Passengers are expected to behave respectfully toward drivers and
              other passengers. Any inappropriate, abusive, or unlawful behavior
              may result in account suspension or termination.
            </p>
          </div>

          {/* Limitation of Services */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Limitation of Services
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              Bruz acts as a platform connecting passengers and drivers. We are
              not responsible for the actions, omissions, or performance of
              drivers. Bruz does not guarantee the availability or timeliness of
              rides.
            </p>
          </div>

          {/* Intellectual Property */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Intellectual Property
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              All content, trademarks, and materials on the Bruz platform,
              including text, images, and software, are the property of Bruz and
              protected by intellectual property laws. Unauthorized use or
              reproduction is prohibited.
            </p>
          </div>

          {/* Termination */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Termination
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              Bruz reserves the right to suspend or terminate your account at
              any time if you violate these Terms or engage in activities deemed
              harmful to the Bruz community.
            </p>
          </div>

          {/* Limitation of Liability */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Limitation of Liability
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              Bruz is not liable for any damages, losses, or injuries arising
              from the use of our services. All services are provided "as-is"
              and "as-available" without any warranties.
            </p>
          </div>

          {/* Changes to Terms */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Changes to Terms
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              Bruz reserves the right to modify these Terms at any time. Updates
              will be communicated through our website or mobile application.
              Continued use of our services constitutes acceptance of the
              updated Terms.
            </p>
          </div>

          {/* Contact Us */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Contact Us
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              If you have any questions or concerns about these Terms, please
              contact us at:
            </p>
            <ul className="text-base-color text-justify leading-relaxed list-disc list-inside">
              <li>Email: support@bruz.com</li>
              <li>Phone: 123-456-7890</li>
            </ul>
          </div>
        </div>
      </Container>
    </div>
  );
}
