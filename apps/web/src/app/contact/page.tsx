'use client';

import React, { useState } from 'react';
import { Building2, Wrench, MapPin, Clock, Send, Mail } from 'lucide-react';
import { WhatsAppIcon } from '../../components/WhatsAppIcon';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState('Request Quotation Spare Parts');
  const [message, setMessage] = useState('');

  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6281234567890';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Halo Brewparts, saya *${name}*${company ? ` (${company})` : ''}.\n\nTopik: *${subject}*\nPesan:\n${message}`;
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="bg-[#F4F5F7] min-h-screen pb-16">
      {/* Dark Charcoal Header */}
      <section className="bg-[#141517] text-white border-b border-zinc-800 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#1F2227] border border-zinc-700 px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#25D366]" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-300 font-semibold">
              CONTACT BREWPARTS
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Hubungi Tim Brewparts
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            Butuh penawaran harga B2B (Quotation), bantuan identifikasi spare part, atau jadwal kunjungan workshop? Hubungi tim sales dan teknisi kami.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Contact Form */}
        <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-[#141517] mb-1">Kirim Pesan / Request Quotation</h2>
          <p className="text-xs text-zinc-500 mb-6">
            Pesan Anda akan langsung terhubung ke WhatsApp Business resmi Brewparts untuk respon cepat.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Anda"
                  className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-2.5 text-xs text-[#141517] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Nama Cafe / Perusahaan
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Contoh: Kopi Nusantara"
                  className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-2.5 text-xs text-[#141517] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                Keperluan
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-2.5 text-xs text-[#141517] focus:outline-none"
              >
                <option value="Request Quotation Spare Parts">Request Quotation Spare Parts</option>
                <option value="Identifikasi Part Number / Foto">Identifikasi Part Number / Foto</option>
                <option value="Jadwal Maintenance / Repair / Overhaul">Jadwal Maintenance / Repair / Overhaul</option>
                <option value="Pengadaan Mesin Espresso Komersial">Pengadaan Mesin Espresso Komersial</option>
                <option value="Contract Service B2B">Contract Service B2B</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                Detail Pesan / Part Number / Tipe Mesin *
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan nama spare part, part number, atau keluhan mesin kopi Anda..."
                className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-2.5 text-xs text-[#141517] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center space-x-2 bg-[#E1251B] hover:bg-[#C41E15] text-white py-3.5 px-6 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
            >
              <Send className="w-4 h-4" />
              <span>Kirim via WhatsApp Business</span>
            </button>
          </form>
        </div>

        {/* Right: Office & Workshop Cards */}
        <div className="lg:col-span-5 space-y-6">
          {/* Head Office */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-3 shadow-2xs">
            <div className="flex items-center space-x-2 text-[#E1251B]">
              <Building2 className="w-5 h-5" />
              <h3 className="text-base font-bold text-[#141517]">Head Office</h3>
            </div>
            <p className="text-xs font-bold text-[#141517] uppercase tracking-wider">
              PT SATU SAUDARA SEDARAH
            </p>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Gedung Menara 165 Lantai 4<br />
              Jalan TB Simatupang Kav. 1, Kel. Cilandak Timur, Kec. Pasar Minggu<br />
              Kota Administrasi Jakarta Selatan
            </p>
            <div className="pt-1 flex items-center space-x-2 text-[11px] font-mono text-zinc-500">
              <Clock className="w-3.5 h-3.5 text-[#E1251B]" />
              <span>Senin – Jumat: 09:00 – 17:00 WIB</span>
            </div>
          </div>

          {/* Workshop */}
          <div className="bg-[#141517] text-white border border-zinc-800 rounded-2xl p-6 space-y-3">
            <div className="flex items-center space-x-2 text-[#E1251B]">
              <Wrench className="w-5 h-5" />
              <h3 className="text-base font-bold">Workshop &amp; Service Center</h3>
            </div>
            <p className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
              Brewparts Technical Hub
            </p>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Jl. Mawaddah XI No.14, Klp. Dua<br />
              Kecamatan Kelapa Dua, Kabupaten Tangerang<br />
              Banten 15810
            </p>
            <div className="pt-1 flex items-center space-x-2 text-[11px] font-mono text-zinc-400">
              <Clock className="w-3.5 h-3.5 text-[#E1251B]" />
              <span>Senin – Sabtu: 08:30 – 18:00 WIB</span>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <a
                href="https://maps.google.com/?q=Jl.+Mawaddah+XI+No.14,+Kelapa+Dua,+Tangerang"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center space-x-1.5 bg-zinc-800 hover:bg-zinc-700 text-white py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#E1251B]" />
                <span>Google Maps</span>
              </a>
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center space-x-1.5 bg-[#25D366] hover:bg-emerald-600 text-white py-2.5 px-3 rounded-lg text-xs font-bold transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" color="#ffffff" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-5 flex items-center space-x-3 text-xs text-zinc-700">
            <Mail className="w-4 h-4 text-[#E1251B] shrink-0" />
            <span>Email Resmi: <strong className="text-[#141517]">support@brewparts.id</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
