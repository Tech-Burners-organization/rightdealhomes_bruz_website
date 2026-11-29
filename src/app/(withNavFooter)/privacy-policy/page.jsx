/* eslint-disable react/no-unescaped-entities */
import SectionBanner from "@/components/shared/SectionBanner";
import Container from "@/components/ui/Container";
import { Divider } from "antd";
import React from "react";
import { AllImages } from "../../../../public/assets/AllImages";

export const metadata = {
  title: "Privacy Policy",
};

const sectionBanner = {
  image: AllImages.privacyPolicy,
  title: "Privacy Policy",
};
export default function PrivacyPolicy() {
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
              At Bruz, we value your trust and are committed to safeguarding
              your privacy. This Privacy Policy outlines how we collect, use,
              and protect your personal and travel-related information when you
              use our services.
            </p>
            <p className="text-base-color text-justify leading-relaxed">
              By using Bruz, you agree to the practices described in this
              policy.
            </p>
          </div>

          {/* Information We Collect */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Information We Collect
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              To enhance your experience with Bruz, we collect the following
              types of information:
            </p>

            <h4 className="text-base-color font-semibold mb-2">
              Personal Information:
            </h4>
            <ul className="text-base-color text-justify leading-relaxed list-disc list-inside mb-5">
              <li>
                Full name, contact details (email, phone number), and profile
                picture
              </li>
              <li>Payment details for processing ride payments</li>
              <li>Emergency contact information</li>
            </ul>

            <h4 className="text-base-color font-semibold mb-2">
              Ride Information:
            </h4>
            <ul className="text-base-color text-justify leading-relaxed list-disc list-inside mb-5">
              <li>Pick-up and drop-off locations</li>
              <li>
                Travel history, including ride dates, times, and locations
              </li>
              <li>Driver and vehicle information for completed rides</li>
            </ul>

            <h4 className="text-base-color font-semibold mb-2">
              Technical Information:
            </h4>
            <ul className="text-base-color text-justify leading-relaxed list-disc list-inside">
              <li>Device information, including IP address and browser type</li>
              <li>Cookies and usage data for improving app functionality</li>
              <li>Location data for ride bookings and accurate navigation</li>
            </ul>
          </div>

          {/* How We Use Your Information */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              How We Use Your Information
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              We use your information for the following purposes:
            </p>
            <ul className="text-base-color text-justify leading-relaxed list-disc list-inside">
              <li>
                <span className="font-semibold">Ride Coordination:</span> To
                connect you with drivers and facilitate smooth ride experiences.
              </li>
              <li>
                <span className="font-semibold">Communication:</span> To provide
                ride updates, booking confirmations, and support notifications.
              </li>
              <li>
                <span className="font-semibold">Payment Processing:</span> To
                securely handle ride payments and refunds.
              </li>
              <li>
                <span className="font-semibold">Service Improvement:</span> To
                analyze usage data and improve our app and services.
              </li>
            </ul>
          </div>

          {/* Sharing Your Information */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Sharing Your Information
            </h3>
            <p className="text-base-color text-justify leading-relaxed mb-3">
              Your information may be shared in the following situations:
            </p>
            <ul className="text-base-color text-justify leading-relaxed list-disc list-inside">
              <li>
                <span className="font-semibold">With Drivers:</span> To
                facilitate ride bookings and provide your pick-up and drop-off
                locations.
              </li>
              <li>
                <span className="font-semibold">With Service Providers:</span>{" "}
                Trusted third parties for payment processing, app functionality,
                or support services.
              </li>
              <li>
                <span className="font-semibold">Legal Compliance:</span> When
                required to comply with legal obligations or protect the safety
                of our users.
              </li>
            </ul>
          </div>

          {/* Data Security */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Data Security
            </h3>
            <p className="text-base-color text-justify leading-relaxed">
              We implement industry-standard security measures to protect your
              information. However, no method of transmission over the internet
              or storage is completely secure. Please contact us immediately if
              you suspect unauthorized access to your data.
            </p>
          </div>

          {/* Your Rights */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Your Rights
            </h3>
            <ul className="text-base-color text-justify leading-relaxed list-disc list-inside">
              <li>Access and review your personal information</li>
              <li>Request corrections for any inaccuracies</li>
              <li>Withdraw consent for specific data usage</li>
              <li>Request deletion of your personal data and account</li>
            </ul>
          </div>

          {/* Changes to This Policy */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Changes to This Policy
            </h3>
            <p className="text-base-color text-justify leading-relaxed">
              We may update this Privacy Policy from time to time. Updates will
              be reflected on our website with an updated "Effective Date."
            </p>
          </div>

          {/* Contact Us */}
          <div className="md:text-lg lg:text-xl border border-secondary-color p-6 rounded-xl mb-5">
            <h3 className="text-base-color text-xl sm:text-2xl lg:text-3xl mb-5 font-semibold">
              Contact Us
            </h3>
            <p className="text-base-color text-justify leading-relaxed">
              For any questions or concerns regarding this Privacy Policy,
              please contact us:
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
