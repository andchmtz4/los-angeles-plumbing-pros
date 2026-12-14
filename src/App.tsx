/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ChatWidget } from './components/ChatWidget';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MobileCallBar } from './components/MobileCallBar';
import { Navbar } from './components/Navbar';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { ServicesSection } from './components/ServicesSection';
import { TrustSection } from './components/TrustSection';
import { type ServiceValue } from './data/business';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceValue>(
    'Emergency Plumbing Repairs',
  );
  const [prefillArea, setPrefillArea] = useState<string>('');

  return (
    <div className="min-h-screen bg-[#070d1e] text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection onSelectService={setSelectedService} />
        <TrustSection />
        <ServiceAreaSection onSelectNeighborhood={setPrefillArea} />
        <ContactSection selectedService={selectedService} prefillArea={prefillArea} />
        <FaqSection />
      </main>
      <Footer />
      <MobileCallBar />
      <ChatWidget />
    </div>
  );
}
