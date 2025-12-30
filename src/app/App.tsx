import React from 'react';
import { Header } from './components/layout/Header';
import { Hero } from './components/home/Hero';
import { TrustBar } from './components/home/TrustBar';
import { ProductGrid } from './components/catalog/ProductGrid';
import { RFQForm } from './components/forms/RFQForm';
import { Footer } from './components/layout/Footer';
import { Toaster } from 'sonner';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-red-100 selection:text-red-900">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <ProductGrid />
        <section className="py-16 bg-slate-900 text-white">
          <div className="container mx-auto px-4 md:px-8 text-center">
             <h2 className="text-3xl font-bold mb-4">Ready to fulfil your agency's mission?</h2>
             <p className="text-slate-300 max-w-2xl mx-auto mb-8">
               Our team is standing by to assist with market research, quotes, and compliance questions.
               We respond to all government inquiries within 2 hours.
             </p>
          </div>
        </section>
        <RFQForm />
      </main>
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
}

export default App;
