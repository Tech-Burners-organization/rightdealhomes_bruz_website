/* eslint-disable react/no-unescaped-entities */
"use client";
import { contactUs } from "@/app/actions/ContactUs";
import { buttonVariants } from "@/lib/variants";
import { Button, Form, Input, Typography, Upload } from "antd";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiPhoneCall } from "react-icons/fi";
import { TfiEmail } from "react-icons/tfi";
import { toast } from "sonner";
import AnimatedUnderline from "../ui/AnimatedUnderline";
import Container from "../ui/Container";
import { sendDriverRegistrationAction } from "@/app/actions/RegistrationDriver";

const RegistrationAsDriver = () => {
  const ref = useRef(null);
  const isInView = useInView(ref);
  const [form] = Form.useForm();
  const TextArea = Input.TextArea;

  const onFinish = async (values) => {
    const toastId = toast.loading("Submitting Registration...");
    console.log(values);
    try {
      const data = await sendDriverRegistrationAction({ ...values });
      if (data.success) {
        toast.success("Registration Submitted Successfully", {
          id: toastId,
          duration: 2000,
        });
        form.resetFields(); // Reset the form fields after successful submission
      } else {
        toast.error(data.error, {
          id: toastId,
          duration: 2000,
        });
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong", {
        id: toastId,
        duration: 2000,
      });
    }
  };
  return (
    <motion.div ref={ref} className="py-20 overflow-hidden">
      <div>
        <div className="mb-5">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[45px] font-semibold text-base-color mb-2 text-center">
            Registration Form
          </h1>
          <AnimatedUnderline className="mx-auto" />
        </div>
        <p className="text-xl sm:text-2xl lg:text-3xl text-center text-base-color mb-16">
          Join a community of drivers and start earning on your schedule
        </p>
      </div>
      <Container>
        <div className="flex   justify-center items-center  w-full">
          {/* <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: -200, opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full h-full flex lg:justify-center lg:items-center mb-10 mt-0 lg:mb-0 lg:-mt-20"
          >
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl  text-base-color mb-10">
                Let's Chat
              </h1>
              <div className="flex items-center gap-3 mb-3">
                <FiPhoneCall className="text-secondary-color text-lg  sm:text-xl lg:text-3xl" />
 
              </div>
              <div className="flex items-center gap-3">
                <TfiEmail className="text-secondary-color text-lg  sm:text-xl lg:text-3xl" />
                <p className="text-base-color sm:text-lg lg:text-xl">
                  contact@bruzcars.com
                </p>
              </div>
            </div>
          </motion.div> */}
          <motion.div
            initial={{ x: 200, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: 200, opacity: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl w-full"
          >
            <Form
              form={form}
              layout="vertical"
              className=""
              onFinish={onFinish}
            >
              {/* Full Name Input */}
              <div>
                <Typography.Title level={5} style={{ color: "#222222" }}>
                  Full Name
                </Typography.Title>
                <Form.Item
                  name="name"
                  className="text-base-color"
                  rules={[
                    {
                      required: true,
                      message: "Full Name is Required",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter your full name"
                    className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color  "
                  />
                </Form.Item>
              </div>
              {/* Address Input */}
              <div>
                <Typography.Title level={5} style={{ color: "#222222" }}>
                  Address
                </Typography.Title>
                <Form.Item
                  name="address"
                  className="text-base-color"
                  rules={[
                    {
                      required: true,
                      message: "Address  is Required",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter your Address"
                    className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color  "
                  />
                </Form.Item>
              </div>

              {/* Email Input */}
              <div>
                <Typography.Title level={5} style={{ color: "#222222" }}>
                  Email
                </Typography.Title>
                <Form.Item
                  name="email"
                  className="text-base-color"
                  rules={[
                    {
                      required: true,
                      message: "Email is Required",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter your email"
                    className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                  />
                </Form.Item>
              </div>

              {/* Phone Number */}
              <div>
                <Typography.Title level={5} style={{ color: "#222222" }}>
                  Phone Number
                </Typography.Title>
                <Form.Item
                  name="phoneNumber"
                  className="text-base-color"
                  rules={[
                    {
                      required: true,
                      message: "Phone Number is Required",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter your Phone Number"
                    className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                  />
                </Form.Item>
              </div>

              {/* Driver’s License Number */}
              <div>
                <Typography.Title level={5} style={{ color: "#222222" }}>
                  Driver’s License Number
                </Typography.Title>
                <Form.Item
                  name="licenseNumber"
                  className="text-base-color"
                  rules={[
                    {
                      required: true,
                      message: "licenseNumber is Required",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter your License Number"
                    className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                  />
                </Form.Item>
              </div>

              {/* Vehicle Make Number */}
              <div>
                <Typography.Title level={5} style={{ color: "#222222" }}>
                  Vehicle Make
                </Typography.Title>
                <Form.Item
                  name="vehicleMake"
                  className="text-base-color"
                  rules={[
                    {
                      required: true,
                      message: "Vehicle Make is Required",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter your Vehicle Make"
                    className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                  />
                </Form.Item>
              </div>

              {/* Vehicle Vehicle Model */}
              <div>
                <Typography.Title level={5} style={{ color: "#222222" }}>
                  Vehicle Model
                </Typography.Title>
                <Form.Item
                  name="vehicleModel"
                  className="text-base-color"
                  rules={[
                    {
                      required: true,
                      message: "Vehicle Model is Required",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter your Vehicle Model"
                    className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                  />
                </Form.Item>
              </div>

              {/* Driver’s License Upload */}
              {/* <div>
                <Typography.Title
                  level={5}
                  style={{ color: "#222222", width: "100%" }}
                >
                  Upload Documentation/picture of their vehicle
                </Typography.Title>
                <Form.Item
                  name="vehicledocument"
                  className="text-base-color"
                  rules={[
                    {
                      required: true,
                      message: "Vehicle Document is Required",
                    },
                  ]}
                >
                  <Upload
                    name="vehicledocument"
                    listType="picture"
                    maxCount={1}
                    className="py-2 px-3 text-lg  text-base-color"
                    beforeUpload={() => false} // Prevent automatic upload
                  >
                    <Button className="bg-[#F7F8F8] text-base-color border-2 py-2 border-[#E6E7E6] px-10">
                      Click to Upload
                    </Button>
                  </Upload>
                </Form.Item>
              </div> */}

              <Form.Item className="lg:col-span-2">
                <motion.button
                  variants={buttonVariants}
                  whileTap="tap"
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 7,
                  }}
                  className="w-full py-3 border border-secondary-color hover:border-secondary-color text-xl text-base-color bg-secondary-color font-semibold rounded-lg"
                  htmltype="submit"
                >
                  Submit
                </motion.button>
              </Form.Item>
            </Form>
          </motion.div>
        </div>
      </Container>
    </motion.div>
  );
};

export default RegistrationAsDriver;
