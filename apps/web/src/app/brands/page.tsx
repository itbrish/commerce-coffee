import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Cpu } from 'lucide-react';
import { WhatsAppIcon } from '../../components/WhatsAppIcon';

export const metadata = {
  title: 'Supported Espresso Machine Brands | BREWPARTS',
  description: 'Daftar brand mesin espresso & grinder yang didukung oleh Brewparts: Nuova Simonelli, Victoria Arduino, La Marzocco, Rancilio, Wega, Iberital, Crem, Carimali, La Cimbali, Bezzera, Mazzer, Rocket & ECM.',
};

const BRANDS_DIRECTORY = [
  { name: 'Nuova Simonelli', slug: 'nuova-simonelli', origin: 'Italy', focus: 'Appia, Aurelia, Oscar & Musica Series' },
  { name: 'Victoria Arduino', slug: 'victoria-arduino', origin: 'Italy', focus: 'Black Eagle, Eagle One & White Eagle' },
  { name: 'La Marzocco', slug: 'la-marzocco', origin: 'Italy (Florence)', focus: 'Linea Classic, PB, Strada, Mini & Micra' },
  { name: 'Rancilio', slug: 'rancilio', origin: 'Italy (Parabiago)', focus: 'Classe 5, Classe 7, Epoca & Silvia Pro' },
  { name: 'Rocket Espresso', slug: 'rocket-espresso', origin: 'Italy (Milan)', focus: 'Appartamento, Mozzafiato & Boxer Commercial' },
  { name: 'ECM Germany', slug: 'ecm', origin: 'Germany', focus: 'Synchronika, Mechanika & E61 Series' },
  { name: 'Mazzer', slug: 'mazzer', origin: 'Italy (Venice)', focus: 'Super Jolly, Major, Robur & Kony Burrs' },
  { name: 'Wega', slug: 'wega', origin: 'Italy', focus: 'Polaris, IO, Atlas & Concept Series' },
  { name: 'La Cimbali', slug: 'la-cimbali', origin: 'Italy', focus: 'M27, M39, M100 & Traditional Commercial' },
  { name: 'Bezzera', slug: 'bezzera', origin: 'Italy', focus: 'BZ10, Mitica, Victoria & B2016' },
  { name: 'Carimali', slug: 'carimali', origin: 'Italy', focus: 'Bubble, Cento & Pratica Series' },
  { name: 'Iberital & Crem', slug: 'iberital', origin: 'Spain / Sweden', focus: 'IB7, Expression, Expobar & Diamant' },
];

export default function BrandsPage() {
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6281234567890';

  return (
    <div className="bg-[#F4F5F7] min-h-screen pb-16">
      {/* Dark Charcoal Header */}
      <section className="bg-[#141517] text-white border-b border-zinc-800 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#1F2227] border border-zinc-700 px-3 py-1 rounded-full">
            <Cpu className="w-3.5 h-3.5 text-[#E1251B]" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-300 font-semibold">
              SUPPORTED MACHINE BRANDS
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Brand Mesin Espresso yang Didukung
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            Brewparts menyediakan suku cadang OEM, komponen hidrolik, elektrikal, serta dukungan teknisi untuk berbagai merek mesin espresso komersial dan grinder ternama dunia.
          </p>
        </div>
      </section>

      {/* Brands Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRANDS_DIRECTORY.map((b) => (
            <div
              key={b.name}
              className="bg-white border border-zinc-200 hover:border-[#E1251B] rounded-xl p-6 flex flex-col justify-between space-y-5 transition-all shadow-2xs hover:shadow-md"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider bg-zinc-100 text-zinc-700 px-2.5 py-0.5 rounded font-semibold">
                    {b.origin}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#E1251B]" />
                </div>
                <h2 className="text-xl font-extrabold text-[#141517]">{b.name}</h2>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Supported Models: {b.focus}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                <Link
                  href={`/shop?brand=${b.slug}`}
                  className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#141517] hover:text-[#E1251B]"
                >
                  <span>Lihat Produk &amp; Parts</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent(`Halo Brewparts, saya mencari spare parts / servis untuk mesin brand ${b.name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-emerald-700 hover:underline"
                >
                  Tanya Part WA
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Brand Inquiry Banner */}
        <div className="bg-[#141517] text-white rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-zinc-800">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold">Merek Mesin Anda Tidak Ada di Daftar?</h3>
            <p className="text-xs sm:text-sm text-zinc-400">
              Sebagian besar komponen industri espresso (E61 group, Procon pump, Parker/ODE solenoid, fitting BSP) bersifat universal. Hubungi teknisi kami untuk pengecekan ukuran.
            </p>
          </div>
          <a
            href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Halo Brewparts, saya ingin menanyakan ketersediaan spare part untuk merek mesin kopi lain.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center space-x-2 bg-[#25D366] hover:bg-emerald-600 text-white px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" color="#ffffff" />
            <span>Konsultasi via WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
