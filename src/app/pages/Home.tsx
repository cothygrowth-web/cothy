import { BriefingForm } from '../components/BriefingForm';
import { SupabaseSetup } from '../components/SupabaseSetup';
import { isSupabaseConfigured } from '../lib/supabase';
import { useState, useEffect } from 'react';

export function Home() {
  const [configured, setConfigured] = useState(false);

  useEffect(() => {
    setConfigured(isSupabaseConfigured());
  }, []);

  if (!configured) {
    return <SupabaseSetup onConfigured={() => setConfigured(true)} />;
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-white/10 sticky top-0 z-50 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Unbounded, sans-serif' }}>
            Cothy
          </h1>
        </div>
      </header>

      {/* Form Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <BriefingForm />
      </section>
    </div>
  );
}