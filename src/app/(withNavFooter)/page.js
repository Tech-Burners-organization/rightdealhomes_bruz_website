// import Testimonial from "@/components/Home/Testimonial";
import Banner from "@/components/Home/Banner";
import FAQ from "@/components/Home/FAQ";
import ContactUs from "@/components/ContactUs/ContactUs";
import HowItWorks from "@/components/Home/HowItWorks";
import DownloadAppSection from "@/components/shared/DownloadAppSection";
import OurTeams from "@/components/shared/OurTeams";
import OurOffering from "@/components/Home/OurOffering";
import SimpleSteps from "@/components/Home/SimpleSteps";
import About from "@/components/Home/About";

const HomePage = () => {
  return (
    <div className="">
      <Banner />
      <OurOffering />
      <About />
      <HowItWorks />
      <SimpleSteps />
      <OurTeams />
      {/* <Testimonial /> */}
      <FAQ />
      <DownloadAppSection />
      <ContactUs />
    </div>
  );
};

export default HomePage;
