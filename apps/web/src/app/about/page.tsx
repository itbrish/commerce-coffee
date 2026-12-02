import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Wrench, Building2, CheckCircle2, ArrowRight, Cpu } from 'lucide-react';
import { WhatsAppIcon } from '../../components/WhatsAppIcon';

export const metadata = {
  title: 'About Us — Company Profile | BREWPARTS',
  description: 'Tentang Brewparts (PT Satu Saudara Sedarah): Spesialis spare parts mesin espresso, solusi teknis, maintenance & overhaul untuk industri kopi Indonesia.',
};

export default function AboutPage() {
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6281234567890';

  return (
    <div className="bg-[#F4F5F7] min-h-screen pb-16">
      {/* Dark Header */}
      <section className="bg-[#141517] text-white border-b border-zinc-800 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#1F2227] border border-zinc-700 px-3 py-1 rounded-full">
            <Building2 className="w-3.5 h-3.5 text-[#E1251B]" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-300 font-semibold">
              COMPANY PROFILE • PT SATU SAUDARA SEDARAH
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl">
            The Engineer You Can Trust
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            Brewparts hadir bukan sekadar sebagai toko online suku cadang, melainkan mitra teknis terpercaya bagi coffee shop, hotel, roastery, dan teknisi mesin espresso di seluruh Indonesia.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        {/* 3 Core Pillars: Company Profile, Our Expertise, Our Commitment */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-2xs">
            <div className="w-11 h-11 rounded-xl bg-[#141517] text-white flex items-center justify-center">
              <Building2 className="w-5 h-5 text-[#E1251B]" />
            </div>
            <h2 className="text-xl font-bold text-[#141517]">Company Profile</h2>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              Beroperasi di bawah badan hukum <strong>PT SATU SAUDARA SEDARAH</strong> dengan Head Office di Gedung Menara 165 Jakarta Selatan dan Technical Hub Workshop di Kelapa Dua, Kabupaten Tangerang.
            </p>
          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-2xs">
            <div className="w-11 h-11 rounded-xl bg-[#141517] text-white flex items-center justify-center">
              <Cpu className="w-5 h-5 text-[#E1251B]" />
            </div>
            <h2 className="text-xl font-bold text-[#141517]">Our Expertise</h2>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              Pengalaman teknis mendalam dalam sistem hidrolik rotary vane pump, termal dual-boiler, katup solenoid, elektrikal SSR/PID, serta pengadaan komponen OEM untuk belasan merek mesin espresso Italia &amp; Jerman.
            </p>
          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-2xs">
            <div className="w-11 h-11 rounded-xl bg-[#141517] text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#E1251B]" />
            </div>
            <h2 className="text-xl font-bold text-[#141517]">Our Commitment</h2>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              Menjaga downtime bar kopi Anda seminimal mungkin melalui ketersediaan suku cadang presisi, identifikasi part yang akurat, dan layanan maintenance, repair, serta overhaul yang transparan.
            </p>
          </div>
        </div>

        {/* Service Coverage & CTA */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold">
              Layanan Teknis Terpadu
            </span>
            <h3 className="text-2xl font-bold text-[#141517]">
              Dukungan Penuh untuk Bisnis Kopi &amp; F&amp;B Anda
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-zinc-700 pt-1">
              {[
                'Pengadaan Spare Parts OEM & Aftermarket',
                'Maintenance & Kalibrasi Berkala',
                'Emergency Repair & Troubleshooting',
                'Boiler Overhaul & Descaling Workshop',
              ].map((item) => (
                <div key={item} className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E1251B] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <Link
              href="/shop"
              className="w-full inline-flex items-center justify-center space-x-2 bg-[#E1251B] hover:bg-[#C41E15] text-white py-3.5 px-6 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Explore Spare Parts Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Halo Brewparts, saya ingin berdiskusi mengenai kerjasama B2B / pengadaan spare parts.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center space-x-2 bg-[#141517] hover:bg-zinc-800 text-white py-3.5 px-6 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" color="#25D366" />
              <span>Hubungi Tim Sales &amp; Teknisi</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
