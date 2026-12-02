import React from 'react';
import Link from 'next/link';
import { Building2, Wrench, Clock, ShieldCheck, Cpu, Mail, Phone } from 'lucide-react';

export function Footer() {
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6281234567890';

  return (
    <footer className="bg-[#0F1012] text-zinc-400 font-sans border-t border-zinc-800 pt-16 sm:pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-14">
        {/* Col 1: Brand Info (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E1251B] flex items-center justify-center">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-xl text-white tracking-[0.12em] uppercase block font-extrabold leading-none">
                BREWPARTS
              </span>
              <span className="text-[9px] tracking-[0.22em] uppercase text-zinc-400 font-mono block mt-1">
                THE ENGINEER YOU CAN TRUST
              </span>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-zinc-400 max-w-sm">
            Pusat pengadaan suku cadang mesin espresso komersial, identifikasi part number OEM, serta layanan maintenance, repair &amp; overhaul oleh teknisi tersertifikasi.
          </p>
          <div className="space-y-1.5 text-xs pt-1">
            <div className="flex items-center space-x-2 text-zinc-300">
              <Mail className="w-3.5 h-3.5 text-[#E1251B]" />
              <span>support@brewparts.id</span>
            </div>
            <div className="flex items-center space-x-2 text-zinc-300">
              <Phone className="w-3.5 h-3.5 text-[#E1251B]" />
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp Business Technical Support
              </a>
            </div>
          </div>
        </div>

        {/* Col 2: Navigation & Support (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs uppercase tracking-[0.2em] text-white font-bold border-b border-zinc-800 pb-2">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/shop" className="hover:text-white transition-colors">Products Catalog</Link></li>
            <li><Link href="/brands" className="hover:text-white transition-colors">Supported Brands</Link></li>
            <li><Link href="/technical-support" className="hover:text-white transition-colors">Technical Support</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Col 3: Head Office (3 cols) */}
        <div className="lg:col-span-3 space-y-3">
          <div className="flex items-center space-x-2 border-b border-zinc-800 pb-2">
            <Building2 className="w-3.5 h-3.5 text-[#E1251B]" />
            <h4 className="text-xs uppercase tracking-[0.18em] text-white font-bold">
              Head Office
            </h4>
          </div>
          <div className="text-xs leading-relaxed space-y-1.5 text-zinc-300">
            <p className="font-bold text-white tracking-wide">
              PT SATU SAUDARA SEDARAH
            </p>
            <p className="text-zinc-400">
              Gedung Menara 165 Lantai 4<br />
              Jl. TB Simatupang Kav. 1<br />
              Kel. Cilandak Timur, Kec. Pasar Minggu<br />
              Kota Adm. Jakarta Selatan
            </p>
            <div className="pt-1 text-[11px] text-zinc-400 flex items-center space-x-1.5 font-mono">
              <Clock className="w-3 h-3 text-[#E1251B] shrink-0" />
              <span>Senin – Jumat: 09:00 – 17:00 WIB</span>
            </div>
          </div>
        </div>

        {/* Col 4: Workshop & Service Center (3 cols) */}
        <div className="lg:col-span-3 space-y-3">
          <div className="flex items-center space-x-2 border-b border-zinc-800 pb-2">
            <Wrench className="w-3.5 h-3.5 text-[#E1251B]" />
            <h4 className="text-xs uppercase tracking-[0.18em] text-white font-bold">
              Workshop &amp; Service Center
            </h4>
          </div>
          <div className="text-xs leading-relaxed space-y-1.5 text-zinc-300">
            <p className="font-bold text-white tracking-wide">
              Brewparts Technical Hub
            </p>
            <p className="text-zinc-400">
              Jl. Mawaddah XI No.14, Klp. Dua<br />
              Kecamatan Kelapa Dua<br />
              Kabupaten Tangerang, Banten 15810
            </p>
            <div className="pt-1 text-[11px] text-zinc-400 space-y-1">
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="w-3 h-3 text-[#E1251B] shrink-0" />
                <span>Maintenance, Repair, Overhaul &amp; Contract</span>
              </div>
              <Link href="/technical-support" className="text-[#E1251B] hover:underline font-medium block pt-0.5">
                Request Technical Support →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 border-t border-zinc-800/80 pt-7 flex flex-col md:flex-row items-center justify-between text-[11px] text-zinc-500 gap-4">
        <div>
          &copy; {new Date().getFullYear()} <span className="text-zinc-200 font-semibold">BREWPARTS</span>. All rights reserved. PT Satu Saudara Sedarah.
        </div>
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono">
          <Link href="/shop" className="hover:text-zinc-300 transition-colors">Parts Catalog</Link>
          <span className="text-zinc-700">•</span>
          <Link href="/technical-support" className="hover:text-zinc-300 transition-colors">Technical Docs</Link>
          <span className="text-zinc-700">•</span>
          <span className="text-zinc-400">Genuine OEM &amp; Aftermarket Parts</span>
        </div>
      </div>
    </footer>
  );
}
