/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatsappPain from './components/WhatsappPain';
import HowItWorks from './components/HowItWorks';
import StockSimulator from './components/StockSimulator';
import BentoBenefits from './components/BentoBenefits';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafbfc] text-gray-800 antialiased selection:bg-brand-green/20 selection:text-emerald-900">
      {/* Dynamic Header / Top Bar */}
      <Navbar />

      {/* Main Structural Blocks */}
      <main>
        {/* Hero Section containing core graphics and initial interactive mockup */}
        <Hero />

        {/* WhatsApp Pain vs Suppgo order block */}
        <WhatsappPain />

        {/* 5 steps process mapping raw food supply catalogs and order confirmations */}
        <HowItWorks />

        {/* Simulated stocks controller allowing live interaction and savings calculations */}
        <StockSimulator />

        {/* Bento features list showing why restaurants rely on us */}
        <BentoBenefits />
      </main>

      {/* Comprehensive, informative footer with email and legal details */}
      <Footer />
    </div>
  );
}
