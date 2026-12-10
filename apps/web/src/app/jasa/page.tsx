'use client';

import React, { useState, useRef } from 'react';
import {
  Wrench,
  Settings,
  ShieldCheck,
  ClipboardCheck,
  ArrowRight,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { WhatsAppIcon } from '../../components/WhatsAppIcon';

type ServiceOption = {
  id: string;
  title: string;
  formTitle: string;
  code: string;
  desc: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
};

const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: 'instalasi',
    title: 'Jasa Instalasi',
    formTitle: 'Jasa Instalasi',
    code: 'SRV-01',
    desc: 'Instalasi mesin espresso baru/pindahan, penyambungan jalur air & drainase, water filtration, serta kalibrasi awal.',
    highlights: ['Cek kelistrikan & jalur air', 'Setting tekanan pompa 9 bar', 'Test ekstraksi & training dasar'],
    icon: Wrench,
  },
  {
    id: 'service-maintenance',
    title: 'Jasa Service & Maintenance',
    formTitle: 'Jasa Service & Maintenance',
    code: 'SRV-02',
    desc: 'Perbaikan troubleshooting mesin bermasalah maupun perawatan berkala (ganti gasket, shower screen, pembersihan group head).',
    highlights: ['Diagnosa komponen & elektrikal', 'Penggantian part keausan rutin', 'Kalibrasi suhu & steam pressure'],
    icon: Settings,
  },
  {
    id: 'overhaul',
    title: 'Overhaul',
    formTitle: 'Jasa Overhaul',
    code: 'SRV-03',
    desc: 'Bongkar total di Workshop Brewparts untuk descaling boiler, pembersihan kerak kapur pipa tembaga, dan peremajaan seal.',
    highlights: ['Descaling boiler & heat exchanger', 'Ganti total gasket, O-ring & valve', 'Uji tekanan & QC 24 jam'],
    icon: ShieldCheck,
  },
  {
    id: 'service-control',
    title: 'Service Control',
    formTitle: 'Jasa Service Control',
    code: 'SRV-04',
    desc: 'Kontrak kontrol perawatan terjadwal (preventive maintenance) bulanan/kuartalan untuk jaringan kafe, hotel, dan restoran.',
    highlights: ['Jadwal kunjungan teknisi rutin', 'Laporan kondisi mesin & logbook', 'Prioritas respon darurat & part'],
    icon: ClipboardCheck,
  },
];

export default function JasaPage() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('instalasi');
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    qty: '1',
    location: '',
    customer: '',
    pic: '',
    waNumber: '',
    email: '',
  });

  const activeService =
    SERVICE_OPTIONS.find((s) => s.id === selectedServiceId) || SERVICE_OPTIONS[0];

  const handleSelectService = (id: string) => {
    setSelectedServiceId(id);
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitWa = (e: React.FormEvent) => {
    e.preventDefault();
    const targetWa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6281234567890';

    const message = [
      `*PENGAJUAN LAYANAN BREWPARTS*`,
      `*Jenis Layanan:* ${activeService.formTitle}`,
      ``,
      `• *Brand:* ${formData.brand}`,
      `• *Model:* ${formData.model}`,
      `• *Qty:* ${formData.qty} unit`,
      `• *Location:* ${formData.location}`,
      `• *Customer:* ${formData.customer}`,
      `• *PIC:* ${formData.pic}`,
      `• *WA Nomor:* ${formData.waNumber}`,
      `• *Email:* ${formData.email}`,
      ``,
      `Mohon informasi jadwal teknisi dan estimasi biaya. Terima kasih.`,
    ].join('\n');

    window.open(`https://wa.me/${targetWa}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-[#F4F5F7] min-h-screen pb-20">
      {/* 1. Industrial Dark Charcoal Header */}
      <section className="bg-[#141517] text-white border-b border-zinc-800 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#1F2227] border border-zinc-700 px-3.5 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#E1251B]" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-300 font-semibold">
              BREWPARTS TECHNICAL SERVICES
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Pilihan Layanan Jasa Teknisi
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            Pilih jenis layanan teknis yang Anda butuhkan di bawah ini, lalu lengkapi formulir pengajuan untuk langsung terhubung ke tim teknisi Brewparts via WhatsApp.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 space-y-10">
        {/* 2. 4 SELECTION CARDS */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold">
              Step 1 — Pilih Jenis Layanan Jasa
            </span>
            <span className="text-xs text-zinc-500 font-mono">4 Layanan Tersedia</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICE_OPTIONS.map((srv) => {
              const Icon = srv.icon;
              const isSelected = srv.id === selectedServiceId;

              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => handleSelectService(srv.id)}
                  className={`text-left rounded-2xl p-6 border transition-all flex flex-col justify-between space-y-4 ${
                    isSelected
                      ? 'bg-[#141517] text-white border-[#E1251B] ring-2 ring-[#E1251B]/30 shadow-xl'
                      : 'bg-white text-[#141517] border-zinc-200 hover:border-[#E1251B] shadow-2xs hover:shadow-md'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isSelected
                            ? 'bg-[#E1251B] text-white'
                            : 'bg-[#F4F5F7] text-[#141517]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                          isSelected
                            ? 'bg-zinc-800 text-[#E1251B]'
                            : 'bg-zinc-100 text-zinc-500'
                        }`}
                      >
                        {srv.code}
                      </span>
                    </div>

                    <h2 className="text-lg font-extrabold leading-snug">{srv.title}</h2>
                    <p
                      className={`text-xs leading-relaxed ${
                        isSelected ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {srv.desc}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {srv.highlights.map((item) => (
                        <li
                          key={item}
                          className={`flex items-center space-x-2 text-[11px] ${
                            isSelected ? 'text-zinc-300' : 'text-zinc-600'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isSelected ? 'text-[#E1251B]' : 'text-emerald-600'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`pt-3 border-t flex items-center justify-between text-xs font-bold uppercase tracking-wider ${
                      isSelected
                        ? 'border-zinc-800 text-[#E1251B]'
                        : 'border-zinc-100 text-[#141517]'
                    }`}
                  >
                    <span>{isSelected ? 'Layanan Dipilih' : 'Pilih Layanan'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. WEB FORM PENGAJUAN JASA (LANGSUNG SUBMIT KE WHATSAPP) */}
        <div ref={formRef} className="scroll-mt-24">
          <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-md">
            {/* Form Header */}
            <div className="bg-[#141517] text-white px-6 sm:px-10 py-6 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold block">
                  Step 2 — Formulir Pengajuan Layanan ({activeService.code})
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {activeService.formTitle}
                </h2>
              </div>
              <div className="inline-flex items-center space-x-2 bg-zinc-800/90 border border-zinc-700 px-3.5 py-2 rounded-xl text-xs text-zinc-200">
                <WhatsAppIcon className="w-4 h-4" color="#25D366" />
                <span>Submit Langsung ke WhatsApp Teknisi</span>
              </div>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmitWa} className="p-6 sm:p-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {/* 1. Brand */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Brand *
                  </label>
                  <input
                    type="text"
                    name="brand"
                    required
                    value={formData.brand}
                    onChange={handleChange}
                    placeholder="Contoh: La Marzocco / Nuova Simonelli"
                    className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs sm:text-sm text-[#141517] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E1251B]/15"
                  />
                </div>

                {/* 2. Model */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Model *
                  </label>
                  <input
                    type="text"
                    name="model"
                    required
                    value={formData.model}
                    onChange={handleChange}
                    placeholder="Contoh: Linea PB 2 Group / Appia Life"
                    className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs sm:text-sm text-[#141517] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E1251B]/15"
                  />
                </div>

                {/* 3. Qty */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Qty (Unit) *
                  </label>
                  <input
                    type="number"
                    name="qty"
                    min="1"
                    required
                    value={formData.qty}
                    onChange={handleChange}
                    placeholder="1"
                    className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs sm:text-sm text-[#141517] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E1251B]/15 font-mono"
                  />
                </div>

                {/* 4. Location */}
                <div className="md:col-span-2 lg:col-span-3">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Location (Alamat Lokasi Mesin) *
                  </label>
                  <input
                    type="text"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Contoh: Jl. Kemang Raya No. 12, Jakarta Selatan / Tangerang"
                    className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs sm:text-sm text-[#141517] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E1251B]/15"
                  />
                </div>

                {/* 5. Customer */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Customer (Nama Cafe / Perusahaan) *
                  </label>
                  <input
                    type="text"
                    name="customer"
                    required
                    value={formData.customer}
                    onChange={handleChange}
                    placeholder="Contoh: PT Kopi Nusantara / Cafe Brew"
                    className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs sm:text-sm text-[#141517] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E1251B]/15"
                  />
                </div>

                {/* 6. PIC */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    PIC (Penanggung Jawab) *
                  </label>
                  <input
                    type="text"
                    name="pic"
                    required
                    value={formData.pic}
                    onChange={handleChange}
                    placeholder="Nama Lengkap PIC"
                    className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs sm:text-sm text-[#141517] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E1251B]/15"
                  />
                </div>

                {/* 7. WA Nomor */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    WA Nomor *
                  </label>
                  <input
                    type="tel"
                    name="waNumber"
                    required
                    value={formData.waNumber}
                    onChange={handleChange}
                    placeholder="Contoh: 0812xxxxxxxx"
                    className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs sm:text-sm text-[#141517] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E1251B]/15 font-mono"
                  />
                </div>

                {/* 8. Email */}
                <div className="md:col-span-2 lg:col-span-3">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="contoh@perusahaan.com"
                    className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs sm:text-sm text-[#141517] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E1251B]/15"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-zinc-500">
                  Data formulir <strong className="text-[#141517]">{activeService.formTitle}</strong> akan langsung dikirim ke WhatsApp resmi Brewparts untuk penjadwalan teknisi.
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center space-x-2.5 bg-[#E1251B] hover:bg-[#C41E15] text-white px-8 py-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#E1251B]/25 shrink-0 active:scale-[0.99]"
                >
                  <WhatsAppIcon className="w-5 h-5" color="#ffffff" />
                  <span>Submit ke WhatsApp</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
