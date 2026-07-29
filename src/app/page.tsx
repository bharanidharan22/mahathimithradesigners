import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingButtons from '@/components/layout/FloatingButtons';
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import DesignGallery from '@/components/sections/DesignGallery';
import WorkProcess from '@/components/sections/WorkProcess';
import Testimonials from '@/components/sections/Testimonials';
import InstagramFeed from '@/components/sections/InstagramFeed';
import FAQ from '@/components/sections/FAQ';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0B0B0D] overflow-x-hidden">
        <Hero />
        <Services />
        <DesignGallery />
        <WorkProcess />
        <Testimonials />
        <InstagramFeed />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
