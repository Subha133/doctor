import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MediaSection from "@/components/MediaSection";
import SpecialtySection from "@/components/SpecialtySection";
import ReviewsSection from "@/components/ReviewsSection";
import BookingSection from "@/components/BookingSection";
import ScheduleSection from "@/components/ScheduleSection";
import ContactSection from "@/components/ContactSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MediaSection />
        <SpecialtySection />
        <ReviewsSection />
        <BookingSection />
        <ScheduleSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default Index;
