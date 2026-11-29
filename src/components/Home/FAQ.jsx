"use client";
import React, { useRef, useState } from "react";
import Container from "../ui/Container";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import Accordion from "../ui/Accordion";

const FAQ = () => {
  const [activeButton, setActiveButton] = useState("general");
  const ref = useRef(null);
  const isInView = useInView(ref);
  const generalData = [
    {
      title: "How do I book a ride?",
      content:
        "Bruz are currently developing an App that will be available for all Android and IOS users. This is scheduled to be completed March 2025. In the meantime, if you wish to pre-book a ride you may do so by using the ‘Contact Us’ page on the website. A member of the team will then reach out and schedule your trip with one of our drivers.",
    },
    {
      title: "Can I schedule rides in advance?",
      content:
        "Yes, of course! Please use the ‘Contact Us’ page on the website. A member of the team will then reach out and schedule your trip with one of our drivers. ",
    },
    {
      title: "What payment methods are accepted?",
      content:
        "We offer 2 types of payment methods. As a Rider, you will have the choice of paying cash, or via Mobile Money. ",
    },
    {
      title: "Do you offer discounts for frequent users or businesses?",
      content:
        "Bruz have developed a loyalty scheme like no other! With every ride, you will gain 1x entry into our monthly draw to win a cash prize. Winners will be selected at random from our database but don’t forget, the more times you ride with us, the more chance you have of winning! ",
    },
    {
      title: "What safety measures are in place for drivers and passengers?",
      content: (
        <div className="text-sm md:text-base lg:text-lg">
          <p>
            Bruz take the safety of our riders and drivers very seriously. It is
            at the heart of what we do. Drivers are subject to a rigorous
            vetting process that includes an in-depth background check and their
            fingerprints being taken before they can be approved to work with
            us. Furthermore, all of our inventory cars are fitted with
            state-of-the-art tracking devices that track every movement taken.
            Should our riders feel unsafe at any point, they can also press the
            ‘Alert’ button on the App which will share the ride with a trusted
            person and notify the team at Bruz that something is wrong.
          </p>
          <br />
          <p>
            As far as safety is concerned for the drivers, they also have an
            ‘Alert’ button that connects directly to emergency services, should
            they feel threatened in any way.
          </p>
        </div>
      ),
    },
    {
      title: "How does the grocery delivery service work?",
      content:
        "Delivery is scheduled via the App. You will be able to see which participating businesses are available via Bruz and you can simply choose your delivery time and complete.",
    },
    {
      title: "Are there additional fees for grocery or food delivery?",
      content:
        "The delivery fee will be added to your bill before you checkout so there will be no nasty surprises. The total you see on your screen will be the total amount you pay.",
    },
    {
      title: "How do I book a self-drive vehicle?",
      content:
        "Please use the ‘Contact Us’ page for self-drive vehicles. We partner with 3rd-party agencies who can offer this service. This will be coming to the App soon, so please keep an eye out for this to be added!",
    },
  ];

  return (
    <motion.section
      id="faq"
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView && { opacity: 1 }}
      transition={{ duration: 0.1 }}
      className="py-14 sm:py-16 lg:py-20 overflow-hidden"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-5 text-secondary-color">
              Frequently{" "}
              <span className="text-base-color">Asked Questions</span>
            </h3>
            <p className="mb-5 text-base lg:text-lg">
              Everything you need to know about the product and billing. Can’t
              find the answer you’re looking for? Please chat to our friendly
              team.
            </p>
            <div className="flex flex-col gap-2">
              <div
                className="flex items-center gap-2"
                onClick={() => setActiveButton("general")}
              >
                {activeButton === "general" ? (
                  <div className="h-1 w-10 rounded-full bg-secondary-color"></div>
                ) : (
                  <div className="h-1 w-10 rounded-full bg-transparent"></div>
                )}
                <h3
                  className={`cursor-pointer text-lg md:text-xl text-base-color ${
                    activeButton === "general" && "font-bold"
                  }`}
                >
                  General
                </h3>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2">
            {activeButton === "general" ? (
              <div>
                {generalData.map((item, index) => (
                  <Accordion
                    key={index}
                    title={item.title}
                    content={item.content}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </motion.section>
  );
};

export default FAQ;
