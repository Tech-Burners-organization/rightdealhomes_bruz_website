"use client";
import { useEffect, useState } from "react";
import { Button, Dropdown, ConfigProvider } from "antd";
import Image from "next/image";
import { IoChatbubbles, IoLogOut, IoMenu, IoPerson } from "react-icons/io5";
import { usePathname } from "next/navigation";
import { AllImages } from "../../../public/assets/AllImages";
import Link from "next/link";
import Container from "../ui/Container";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";

//* Animation Variants
const containerVariants = {
  hidden: {
    opacity: 0,
    transition: {
      staggerChildren: 0.2, // Stagger when hiding
      when: "afterChildren", // Wait until children are hidden
    },
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      when: "beforeChildren",
    },
  },
};

const childVariants = {
  hidden: {
    opacity: 0,
    y: -40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",
    },
  },
};

const Navbar = () => {
  const path = usePathname();
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(false);
  const [hovered2, setHovered2] = useState(false);
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 200) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    if (latest > 0) {
      setScrolled(true);
    } else setScrolled(false);
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleMobileMenuClick = () => {
    setMobileMenuVisible(!mobileMenuVisible);
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
  };

  const handleMouseEnter2 = () => {
    setHovered2(true);
  };

  const handleMouseLeave2 = () => {
    setHovered2(false);
  };

  const select = (index) => {
    setSelected(index);
    setMobileMenuVisible(false);
  };

  const menu = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "Our Services",
      link: "/our-services",
    },
    {
      name: "About us",
      link: "/about-us",
    },
    {
      name: "Become A Driver",
      link: "/become-a-driver",
    },
    {
      name: "Partner With Us",
      link: "/partner-with-us",
    },
  ];

  const HomeMenu = [
    {
      name: "Our Services",
      link: "/#our-services",
    },
    {
      name: "About us",
      link: "/#about-us",
    },
    {
      name: "How it works",
      link: "/#how-it-works",
    },
    {
      name: "Simple Steps",
      link: "/#simple-steps",
    },
    {
      name: "Meet the Team",
      link: "/#meet-the-team",
    },
    {
      name: "Testimonials",
      link: "/#testimonials",
    },
    {
      name: "FAQ",
      link: "/#faq",
    },
    {
      name: "Download App",
      link: "/#download-app",
    },
    {
      name: "Contact Us",
      link: "/#contact-us",
    },
  ];

  const HomeDropdown = HomeMenu.map((item, index) => ({
    key: String(index),
    label: (
      <Link href={item.link} key={index}>
        <Button
          className={`capitalize !border-t-0 border-r-0 border-l-0 border-b !rounded-none  font-semibold  w-full ${
            item.link === path
              ? "text-[#EFAF41] !border-secondary-color"
              : "text-primary-color !border-primary-color"
          }`}
          style={{
            backgroundColor: "transparent",
            color: item.link === path ? "text-[#EFAF41]" : "text-primary-color",
          }}
          onClick={() => select(index)}
        >
          {item.icon && (
            <Image
              src={item.icon}
              alt={item.name}
              className="inline-block mr-1 h-6 w-6 text-[#F3F3F3]"
            />
          )}
          {item.name}
        </Button>
      </Link>
    ),
  }));
  const dropdownItems = menu.map((item, index) => ({
    key: String(index),
    label: (
      <Link href={item.link} key={index}>
        <Button
          className={`capitalize !border-t-0 border-r-0 border-l-0 border-b !rounded-none  font-semibold  w-full ${
            item.link === path
              ? "text-[#EFAF41] !border-secondary-color"
              : "text-primary-color !border-primary-color"
          }`}
          style={{
            backgroundColor: "transparent",
            color: item.link === path ? "text-[#EFAF41]" : "text-primary-color",
          }}
          onClick={() => select(index)}
        >
          {item.icon && (
            <Image
              src={item.icon}
              alt={item.name}
              className="inline-block mr-1 h-6 w-6 text-[#F3F3F3]"
            />
          )}
          {item.name}
        </Button>
      </Link>
    ),
  }));

  dropdownItems.push({
    key: "contact-us",
    label: (
      <Link href="/contact-us">
        <Button
          className="py-2 pt-3 w-full bg-secondary-color border-secondary-color text-base-color font-semibold duration-200 delay-75 rounded-lg shadow-md  drop-shadow-md"
          onMouseEnter={handleMouseEnter2}
          onMouseLeave={handleMouseLeave2}
        >
          Contact Us
        </Button>
      </Link>
    ),
  });

  return (
    <motion.div
      variants={{
        visible: { y: 0 },
        hidden: { y: "-150%" },
      }}
      initial="hidden"
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className={`fixed top-0  left-0 w-full z-50 lg:overflow-hidden ${
        scrolled
          ? "isolate  bg-[#111111]/70 backdrop-filter backdrop-blur py-0 text-white shadow transition-all duration-500"
          : "!bg-transparent py-1 !shadow-none transition-all duration-500"
      } `}
    >
      <Container>
        <div className="flex items-center justify-between py-1 ">
          <div className="flex justify-between w-full items-center">
            <Link href="/">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                <Image
                  src={AllImages.logo}
                  alt="logo"
                  className={`w-auto h-14`}
                />
              </motion.div>
            </Link>
            <motion.div
              variants={containerVariants}
              initial={"hidden"}
              animate={"visible"}
              className="ml-8 hidden lg:flex lg:justify-center space-x-4 "
            >
              {menu.map((item, index) => (
                <Link href={item.link} key={index}>
                  <motion.button
                    variants={childVariants}
                    whileHover={{
                      scale: 1.1,
                      originZ: 0,
                      transition: {
                        type: "spring",
                        stiffness: 200,
                      },
                    }}
                    className={`flex flex-col items-center px-2 py-0 gap-0 cursor-pointer capitalize border-none font-medium xl:text-lg  shadow-none ${
                      item.link === path && "text-white rounded-none scale-105"
                    }`}
                    style={{
                      backgroundColor: "transparent",
                      color: path === item.link ? "#ffe6b9" : "white",
                    }}
                    onClick={() => select(index)}
                  >
                    {/* {item.icon && (
                      <Image
                        src={item.icon}
                        alt={item.name}
                        className="inline-block h-6 w-6"
                      />
                    )} */}
                    <p className="">{item.name}</p>
                    {item.link === path ? (
                      <p className="h-[2px] w-3 rounded-full bg-secondary-color"></p>
                    ) : (
                      <p className="h-[2px] w-3 rounded-full bg-transparent"></p>
                    )}
                  </motion.button>
                </Link>
              ))}
            </motion.div>
            <div className="lg:flex items-center hidden">
              {path === "/" ? (
                <ConfigProvider
                  theme={{
                    components: {
                      Dropdown: {
                        colorBgElevated: "#161616",
                      },
                    },
                  }}
                >
                  <Dropdown
                    trigger={["click"]}
                    menu={{ items: HomeDropdown }}
                    placement="bottomRight"
                  >
                    <Button
                      className="!bg-transparent !shadow-none !border-none"
                      shape="circle"
                      icon={
                        <IoMenu className="h-7 w-7 items-center justify-center -mt-1  hover:text-site-color text-secondary-color" />
                      }
                      onClick={handleMobileMenuClick}
                    />
                  </Dropdown>
                </ConfigProvider>
              ) : (
                <Link href="/contact-us">
                  <motion.button
                    initial={{ opacity: 0, x: 0 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0 }}
                    className={`
                    py-1 pt-2 px-6 transition-all duration-500 
                    bg-secondary-color text-base-color 
                    border border-secondary-color font-semibold rounded-lg
                   
                  `}
                  >
                    Contact Us
                  </motion.button>
                </Link>
              )}
            </div>
          </div>

          <div className="flex gap-2 items-center lg:hidden">
            <div className="lg:hidden">
              <ConfigProvider
                theme={{
                  components: {
                    Dropdown: {
                      colorBgElevated: "#161616",
                    },
                  },
                }}
              >
                <Dropdown
                  menu={{ items: dropdownItems }}
                  placement="bottomRight"
                >
                  <Button
                    className="!bg-transparent !shadow-none !border-none"
                    shape="circle"
                    icon={
                      <IoMenu className="h-7 w-7 items-center justify-center -mt-1  hover:text-site-color text-secondary-color" />
                    }
                    onClick={handleMobileMenuClick}
                  />
                </Dropdown>
              </ConfigProvider>
            </div>
          </div>
        </div>
      </Container>
    </motion.div>
  );
};

export default Navbar;
