import { useState } from 'react';
import Layout from '../components/Layout';

export default function Kontakt() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const plainFormData = Object.fromEntries(formData.entries());

    try {
      await fetch('/api/kontakt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(plainFormData),
      });
      setSubmitted(true);
    } catch (error) {
      console.error('Feil ved innsending:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-bold text-emerald-300">Trinn 2</p>
            <h1 className="mt-3 text-5xl font-black text-white">Bestill 10 minutter telefonsupport</h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Hvis gratis AI-rådgivning ikke løste problemet, kan du bestille en kort samtale med elektroinstallatør.
            </p>
            <div className="mt-8 rounded-3xl border border-emerald-400/30 bg-emerald-400/10 p-6">
              <p className="text-sm font-bold text-emerald-200">Pris</p>
              <p className="mt-2 text-4xl font-black text-white">150 kr inkl. mva.</p>
              <p className="mt-3 text-slate-300">Estimert tid: 10 minutter.</p>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 text-slate-900 shadow-2xl">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input name="navn" type="text" className="w-full rounded-2xl border border-slate-200 p-4 outline-none ring-emerald-400 transition focus:ring-2" placeholder="Fullt navn" required />
                <input name="telefon" type="text" className="w-full rounded-2xl border border-slate-200 p-4 outline-none ring-emerald-400 transition focus:ring-2" placeholder="Telefonnummer" required />
                <input name="adresse" type="text" className="w-full rounded-2xl border border-slate-200 p-4 outline-none ring-emerald-400 transition focus:ring-2" placeholder="Adresse" required />
                <input name="postnummer" type="text" className="w-full rounded-2xl border border-slate-200 p-4 outline-none ring-emerald-400 transition focus:ring-2" placeholder="Postnummer" required />
                <input name="email" type="email" className="w-full rounded-2xl border border-slate-200 p-4 outline-none ring-emerald-400 transition focus:ring-2" placeholder="E-postadresse" required />
                <button type="submit" className="w-full rounded-full bg-slate-950 px-6 py-4 font-black text-white transition hover:bg-slate-800">
                  {loading ? 'Sender...' : 'Send forespørsel om telefonsupport'}
                </button>
                <p className="text-center text-xs text-slate-500">Betalingsløsning bygges i senere sprint. Dette skjemaet sender forespørselen til Elråd.</p>
              </form>
            ) : (
              <div className="rounded-3xl bg-emerald-50 p-8 text-center">
                <h2 className="text-2xl font-black text-slate-950">Takk! Vi har mottatt forespørselen.</h2>
                <p className="mt-3 text-slate-700">Du blir kontaktet for 10 minutters telefonsupport.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
