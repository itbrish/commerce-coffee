'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Wrench,
  FileText,
  HelpCircle,
  Search,
  MapPin,
  Clock,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Cpu,
} from 'lucide-react';
import { WhatsAppIcon } from '../../components/WhatsAppIcon';

const TECHNICAL_FAQS = [
  {
    q: 'Bagaimana cara mengetahui ukuran gasket group head yang cocok untuk mesin saya?',
    a: 'Ukur diameter luar, diameter dalam, dan ketebalan gasket lama (umumnya 8.0mm atau 8.5mm untuk group head E61, serta ukuran spesifik untuk La Marzocco, Nuova Simonelli, atau Rancilio). Anda juga bisa mengirimkan foto mesin atau gasket ke WhatsApp Teknisi kami.',
  },
  {
    q: 'Apa perbedaan Solenoid Valve 2-Way dan 3-Way?',
    a: 'Solenoid 2-Way hanya membuka dan menutup aliran air, sedangkan Solenoid 3-Way memiliki jalur pembuangan (exhaust) untuk melepaskan tekanan sisa pada portafilter setelah ekstraksi selesai agar ampas kopi tidak muncrat ("coffee sneeze"). Pastikan juga mengecek voltase koil (220-240V AC atau 24V DC).',
  },
  {
    q: 'Kapan Rotary Vane Pump harus diganti?',
    a: 'Jika tekanan ekstraksi tidak lagi stabil di 9 bar meskipun bypass screw sudah disetel, atau pompa mengeluarkan suara decitan kasar/bergetar keras akibat keausan vane grafit internal, maka pump head perlu diganti.',
  },
  {
    q: 'Berapa lama jadwal penggantian rutin spare parts untuk kafe komersial?',
    a: 'Untuk kafe dengan volume menengah-tinggi: Group Gasket & Shower Screen disarankan diganti setiap 4–6 bulan, Anti-Vacuum Valve & OPV dicek setiap 6–12 bulan, dan Descaling/Overhaul boiler dilakukan setiap 12–18 bulan tergantung kualitas air.',
  },
];

const TECHNICAL_DOCS = [
  {
    code: 'DOC-E61-01',
    title: 'E61 Thermosyphon Group Head Diagram',
    desc: 'Referensi komponen group head: shower screen, dispersion block, silicone gasket 8.5mm, cam shaft, dan mushroom valve.',
    categorySlug: 'gasket-mesin-kopi',
  },
  {
    code: 'DOC-HYD-02',
    title: 'Rotary Vane Pump & Hydraulic Circuit',
    desc: 'Skema pemasangan Procon / Fluid-o-Tech pump head, clamp V-band, brass fittings 1/8–3/8 BSP, dan bypass valve.',
    categorySlug: 'pump-head-rotary-vane-pump',
  },
  {
    code: 'DOC-BLR-03',
    title: 'Boiler Safety, Expansion & Solenoid Assembly',
    desc: 'Panduan identifikasi anti-vacuum valve, expansion OPV, 3-way Parker/ODE solenoid valve, dan SSR heating control.',
    categorySlug: 'solenoid-valve',
  },
];

export default function TechnicalSupportPage() {
  const [partQuery, setPartQuery] = useState('');
  const [machineBrand, setMachineBrand] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6281234567890';

  const handlePartsIdentificationWa = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Halo Tim Teknisi Brewparts, saya butuh bantuan *Parts Identification*:\n\n• Nama Part / Part Number: ${partQuery || '-'}\n• Brand / Tipe Mesin: ${machineBrand || '-'}\n\nMohon dibantu pengecekan kecocokan dan ketersediaan stoknya.`;
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="bg-[#F4F5F7] min-h-screen pb-16">
      {/* Dark Charcoal Header */}
      <section className="bg-[#141517] text-white border-b border-zinc-800 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#1F2227] border border-zinc-700 px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#E1251B]" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-300 font-semibold">
              BREWPARTS TECHNICAL SUPPORT HUB
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl">
            Technical Support &amp; Parts Identification
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            Pusat informasi teknis mesin espresso Brewparts. Identifikasi kode part number, akses panduan exploded diagram, hingga konsultasi langsung dengan teknisi berpengalaman.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        {/* 1. PARTS IDENTIFICATION TOOL */}
        <section id="identification" className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center space-x-2 text-[#E1251B]">
              <Wrench className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-[0.2em] font-bold">
                01 / Parts Identification
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141517]">
              Identifikasi Spare Parts Mesin Anda
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              Masukkan <strong>Part Number</strong> atau <strong>Nama Komponen</strong> beserta merek mesin espresso Anda. Anda bisa langsung mencari di katalog atau mengirimkannya ke tim teknisi kami via WhatsApp Business.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs text-zinc-700">
              <span className="bg-[#F4F5F7] border border-zinc-200 px-3 py-1.5 rounded-lg font-mono">
                • Part Number (SKU / OEM Code)
              </span>
              <span className="bg-[#F4F5F7] border border-zinc-200 px-3 py-1.5 rounded-lg font-mono">
                • Foto Komponen Fisik
              </span>
              <span className="bg-[#F4F5F7] border border-zinc-200 px-3 py-1.5 rounded-lg font-mono">
                • Brand &amp; Model Mesin
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handlePartsIdentificationWa} className="bg-[#141517] text-white p-6 rounded-xl space-y-4 border border-zinc-800">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Part Name atau Part Number *
                </label>
                <input
                  type="text"
                  required
                  value={partQuery}
                  onChange={(e) => setPartQuery(e.target.value)}
                  placeholder="Contoh: Solenoid Parker 3-Way / Gasket E61 / BP-PMP-007"
                  className="w-full bg-[#1C1E22] border border-zinc-700 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Brand &amp; Tipe Mesin Espresso *
                </label>
                <input
                  type="text"
                  required
                  value={machineBrand}
                  onChange={(e) => setMachineBrand(e.target.value)}
                  placeholder="Contoh: Nuova Simonelli Appia II 2 Group / La Marzocco Linea PB"
                  className="w-full bg-[#1C1E22] border border-zinc-700 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <Link
                  href={`/shop${partQuery ? `?search=${encodeURIComponent(partQuery)}` : ''}`}
                  className="flex items-center justify-center space-x-2 bg-zinc-800 hover:bg-zinc-700 text-white py-3 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <Search className="w-4 h-4" />
                  <span>Cari di Katalog</span>
                </Link>
                <button
                  type="submit"
                  className="flex items-center justify-center space-x-2 bg-[#E1251B] hover:bg-[#C41E15] text-white py-3 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" color="#ffffff" />
                  <span>Tanya Teknisi WA</span>
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* 2. TECHNICAL DOCUMENTS & EXPLODED DIAGRAM REFERENCES */}
        <section id="documents" className="space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold">
              02 / Technical Documents &amp; Diagrams
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141517]">
              Referensi Diagram &amp; Modul Komponen
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600">
              Panduan pengelompokan komponen dan referensi perakitan untuk memudahkan pemilihan spare parts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TECHNICAL_DOCS.map((doc) => (
              <div key={doc.code} className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between space-y-5 shadow-2xs">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold bg-[#141517] text-white px-2.5 py-1 rounded">
                      {doc.code}
                    </span>
                    <FileText className="w-5 h-5 text-[#E1251B]" />
                  </div>
                  <h3 className="text-base font-bold text-[#141517]">{doc.title}</h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">{doc.desc}</p>
                </div>

                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
                  <Link
                    href={`/shop?category=${doc.categorySlug}`}
                    className="text-xs font-bold uppercase tracking-wider text-[#E1251B] hover:underline flex items-center space-x-1"
                  >
                    <span>Lihat Parts Terkait</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={`https://wa.me/${waNumber}?text=${encodeURIComponent(`Halo Brewparts, saya ingin meminta dokumen teknis / exploded diagram untuk ${doc.title} (${doc.code}).`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-zinc-600 hover:text-[#141517] underline"
                  >
                    Request Diagram
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. FAQ SPARE PARTS */}
        <section id="faq" className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-10 space-y-6 shadow-2xs">
          <div className="flex items-center space-x-2 text-[#E1251B]">
            <HelpCircle className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-[0.2em] font-bold">
              03 / Frequently Asked Questions
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#141517]">
            Pertanyaan Umum Seputar Spare Parts &amp; Servis
          </h2>

          <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
            {TECHNICAL_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left gap-4"
                  >
                    <span className="text-sm font-bold text-[#141517]">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#E1251B]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mt-3 pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. SERVICE SUPPORT & CONTACT TECHNICIAN */}
        <section className="bg-[#141517] text-white rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-zinc-800">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center space-x-2 text-[#E1251B]">
              <Cpu className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-[0.2em] font-bold">
                04 / Service Support &amp; Workshop
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Butuh Kunjungan Teknisi atau Overhaul Workshop?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Tim teknisi Brewparts siap menangani maintenance rutin, perbaikan mendadak, kalibrasi tekanan, hingga kontrak servis berkala untuk bisnis F&amp;B Anda.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs text-zinc-300">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#E1251B] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Brewparts Technical Workshop</span>
                  <span>Jl. Mawaddah XI No.14, Kelapa Dua, Tangerang, Banten 15810</span>
                </div>
              </div>
              <div className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-[#E1251B] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Jam Operasional Teknisi</span>
                  <span>Senin – Sabtu: 08:30 – 18:00 WIB</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Halo Brewparts Service Support, saya ingin menjadwalkan servis / konsultasi dengan teknisi.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center space-x-2.5 bg-[#25D366] hover:bg-emerald-600 text-white py-3.5 px-6 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" color="#ffffff" />
              <span>Contact Technician via WhatsApp</span>
            </a>
            <a
              href="https://maps.google.com/?q=Jl.+Mawaddah+XI+No.14,+Kelapa+Dua,+Tangerang"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center space-x-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white py-3.5 px-6 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#E1251B]" />
              <span>Buka Lokasi Workshop di Maps</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
