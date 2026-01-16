import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/HeroSection";
import EventsSection from "@/components/sections/EventsSection";
import MenuSection from "@/components/sections/MenuSection";
import BookingSection from "@/components/sections/BookingSection";
import GallerySection from "@/components/sections/GallerySection";
import AlidedaBanner from "@/components/sections/AlidedaBanner";
import Footer from "@/components/layout/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <EventsSection />
      <MenuSection />
      <BookingSection />
      <GallerySection />
      <AlidedaBanner />
      <Footer />
    </main>
  );
};

export default Index;
