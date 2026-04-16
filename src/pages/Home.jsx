import React from 'react';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import ServicesSection from '../components/landing/ServicesSection';
import AboutSection from '../components/landing/AboutSection';
import ContactSection from '../components/landing/ContactSection';
import Footer from '../components/landing/Footer';

const IMAGES = {
  hero: 'https://media.base44.com/images/public/69dd6ed2d0d642391814113f/0831352b7_generated_898b5d23.png',
  about: 'https://media.base44.com/images/public/69dd6ed2d0d642391814113f/c0390c178_generated_d5cfae26.png',
  services: 'https://media.base44.com/images/public/69dd6ed2d0d642391814113f/b8e0397fd_generated_b6fe94dd.png',
  contact: 'https://media.base44.com/images/public/69dd6ed2d0d642391814113f/9b727afdb_generated_628c18a8.png',
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection heroImage={IMAGES.hero} />
      <ServicesSection />
      <AboutSection aboutImage={IMAGES.about} />
      <ContactSection contactImage={IMAGES.contact} />
      <Footer />
    </div>
  );
}