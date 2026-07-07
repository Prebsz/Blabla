import { useState } from 'react';
import Layout from '../components/Layout';

const steps = [
  {
    number: '01',
    icon: '🤖',
    title: 'Gratis AI-rådgivning',
    price: 'Gratis',
    text: 'Beskriv problemet eller last opp bilder. Elråd AI stiller oppfølgingsspørsmål og anbefaler neste steg.',
  },
  {
    number: '02',
    icon: '📞',
    title: '10 minutter telefonsupport',
    price: '150 kr inkl. mva.',
    text: 'Hvis AI ikke løser problemet, kan kunden snakke med en elektroinstallatør som allerede har saken foran seg.',
  },
  {
    number: '03',
    icon: '⚡',
    title: 'Uforpliktende tilbud',
    price: 'Lead til elektriker: 300 kr eks. mva.',
    text: 'Elråd lager et ferdig salgsgrunnlag med bilder, historikk og AI-analyse som kan sendes til lokal elektriker.',
  },
];

const benefits = [
  ['🧠', 'AI + fagkompetanse', 'Rådene bygges rundt elektro-faglig logikk, ikke bare en vanlig chatbot.'],
  ['📷', 'Bildeopplasting', 'Kunden kan legge ved bilder av sikringsskap, stikkontakt, komfyr, elbillader eller andre feil.'],
  ['🛡️', 'Trygg veiledning', 'Tjenesten skal skille mellom enkel feilsøking og arbeid som krever autorisert elektriker.'],
  ['📍', 'Lokale elektrikere', 'Når saken krever fysisk oppmøte, kan den sendes videre som et kvalifisert lead.'],
];

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const plainFormData = Object.fromEntries(formData.entries());

    const sendToAPI = async (data) => {
      try {
        await fetch('/api/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
      } catch (error) {
        console.error('Feil ved sending til API:', error);
      }
    };

    const file = formData.get('bilde');
    if (file && file.size > 0) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        plainFormData.bilde = reader.result;
        await sendToAPI(plainFormData);
        setLoading(false);
        setSubmitted(true);
      };
      reader.readAsDataURL(file);
    } else {
      await sendToAPI(plainFormData);
      setLoading(false);
      setSubmitted(true);
    }
  };

  return (
    <Layout>
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-200">
              Gratis AI først · Telefonsupport ved behov · Tilbud fra lokal elektriker
            </div>
            <h1 className="max-w-4xl text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              Få hjelp med elektriske problemer – helt gratis
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Last opp bilder eller beskriv problemet ditt. Elråd AI hjelper deg med å finne den mest sannsynlige årsaken og anbefaler neste steg.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="#start" className="rounded-full bg-emerald-400 px-7 py-4 text-center font-black text-slate-950 shadow-xl shadow-emerald-500/20 transition hover:bg-emerald-300">
                Start gratis AI-rådgivning
              </a>
              <a href="#slik-fungerer-det" className="rounded-full border border-white/15 px-7 py-4 text-center font-bold text-white transition hover:bg-white/10">
                Se hvordan det fungerer
              </a>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-4 text-sm text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><strong className="block text-white">0 kr</strong>AI-rådgivning</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><strong className="block text-white">150 kr</strong>10 min support</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><strong className="block text-white">300 kr</strong>Lead eks. mva.</div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur">
            <div className="rounded-[1.5rem] bg-slate-950 p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-sm text-slate-400">Elråd sak</p>
                  <p className="font-bold">#EL-2026-004523</p>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-bold text-emerald-300">Aktiv</span>
              </div>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Problem</p>
                  <p className="mt-1 font-semibold">Sikringen går når komfyren slås på.</p>
                </div>
                <div className="rounded-2xl bg-emerald-400/10 p-4">
                  <p className="text-sm text-emerald-200">AI vurdering</p>
                  <p className="mt-1 text-sm text-slate-200">Mulig feil på apparat eller kurs. Anbefaler kontrollspørsmål og bilde av sikringsskap før videre tiltak.</p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl bg-white/5 p-4"><span className="text-slate-400">Risiko</span><strong className="block text-yellow-300">Middels</strong></div>
                  <div className="rounded-2xl bg-white/5 p-4"><span className="text-slate-400">Neste steg</span><strong className="block text-white">Support</strong></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="slik-fungerer-det" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="font-bold text-emerald-300">Elråds 3-trinnsmodell</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">Vi hjelper deg hele veien</h2>
            <p className="mt-4 text-lg text-slate-300">Kunden starter gratis. Bare hvis problemet ikke løses, går saken videre til betalt support eller tilbud fra elektriker.</p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {steps.map((step) => (
              <article key={step.number} className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-xl">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-4xl">{step.icon}</span>
                  <span className="text-5xl font-black text-white/10">{step.number}</span>
                </div>
                <h3 className="mt-8 text-2xl font-black text-white">{step.title}</h3>
                <p className="mt-3 text-sm font-bold text-emerald-300">{step.price}</p>
                <p className="mt-4 leading-7 text-slate-300">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 sm:p-10">
          <h2 className="text-3xl font-black text-white">Hvorfor velge Elråd?</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map(([icon, title, text]) => (
              <div key={title} className="rounded-3xl bg-white/[0.05] p-5">
                <div className="text-3xl">{icon}</div>
                <h3 className="mt-4 font-black text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="start" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-bold text-emerald-300">Start her</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-white">Beskriv problemet ditt</h2>
            <p className="mt-4 text-slate-300">Dette er første versjon av gratis AI-inngangen. I neste sprint bygger vi en smartere veiviser med oppfølgingsspørsmål, bildeanalyse, saksnummer og rapport.</p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white p-6 text-slate-900 shadow-2xl">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
                <textarea name="problem" className="min-h-32 w-full rounded-2xl border border-slate-200 p-4 outline-none ring-emerald-400 transition focus:ring-2" placeholder="Beskriv problemet. F.eks. sikringen går, lyset blinker, stikkontakten virker ikke..." required />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input name="boenhet" type="text" className="rounded-2xl border border-slate-200 p-4 outline-none ring-emerald-400 transition focus:ring-2" placeholder="Type bolig" required />
                  <input name="aarstall" type="text" className="rounded-2xl border border-slate-200 p-4 outline-none ring-emerald-400 transition focus:ring-2" placeholder="Ca. årstall på anlegget" required />
                </div>
                <input name="bilde" type="file" className="w-full rounded-2xl border border-dashed border-slate-300 p-4 text-sm" />
                <input name="email" type="email" className="w-full rounded-2xl border border-slate-200 p-4 outline-none ring-emerald-400 transition focus:ring-2" placeholder="E-postadresse" required />
                <button type="submit" className="w-full rounded-full bg-slate-950 px-6 py-4 font-black text-white transition hover:bg-slate-800">
                  {loading ? 'Sender...' : 'Send til Elråd AI'}
                </button>
                <p className="text-center text-xs text-slate-500">Gratis AI-rådgivning. Ved behov kan du senere velge telefonsupport eller tilbud fra lokal elektriker.</p>
              </form>
            ) : (
              <div className="rounded-3xl bg-emerald-50 p-8 text-center">
                <h3 className="text-2xl font-black text-slate-950">Takk! Saken er sendt inn.</h3>
                <p className="mt-3 text-slate-700">Du vil få svar fra Elråd AI. Neste sprint bygger vi saksnummer, rapport og videre valg for support/tilbud.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-emerald-400/15 to-cyan-400/10 p-8 sm:p-10">
          <p className="font-bold text-emerald-200">Bygget på fagkompetanse</p>
          <h2 className="mt-3 text-3xl font-black text-white">Elråd er utviklet av Preben Nygård</h2>
          <p className="mt-4 max-w-3xl leading-8 text-slate-300">Autorisert elektroinstallatør med erfaring innen feilsøking, installasjon, prosjektarbeid og elkontroll. Målet er å gjøre det enklere for privatpersoner å forstå elektriske problemer og komme trygt videre.</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
            <span className="rounded-full bg-white/10 px-4 py-2">Elektroinstallatør</span>
            <span className="rounded-full bg-white/10 px-4 py-2">Elektriker gruppe L</span>
            <span className="rounded-full bg-white/10 px-4 py-2">NEK 405-2-3 kontrollør</span>
          </div>
        </div>
      </section>
    </Layout>
  );
}
