import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowDown,
  Search,
  Settings,
  ShieldCheck,
  Wrench,
  Cpu,
  CheckCircle2,
  FileText,
  Gauge,
  Flame,
  Droplets,
  Zap,
} from 'lucide-react';
import { fetchApi } from '../lib/api';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

async function getFeaturedProducts() {
  try {
    const res = await fetchApi<{ success: boolean; data: any }>('products?featured=true&limit=6');
    if (Array.isArray(res.data)) return res.data;
    if (res.data && Array.isArray(res.data.items)) return res.data.items;
    return [];
  } catch (err) {
    console.error('Error fetching featured products:', err);
    return [];
  }
}

async function getCategories() {
  try {
    const res = await fetchApi<{ success: boolean; data: any[] }>('categories');
    return Array.isArray(res.data) ? res.data : [];
  } catch (err) {
    console.error('Error fetching categories:', err);
    return [];
  }
}

const SUPPORTED_MACHINE_BRANDS = [
  { name: 'Nuova Simonelli', slug: 'nuova-simonelli' },
  { name: 'Victoria Arduino', slug: 'victoria-arduino' },
  { name: 'La Marzocco', slug: 'la-marzocco' },
  { name: 'Rancilio', slug: 'rancilio' },
  { name: 'Rocket Espresso', slug: 'rocket-espresso' },
  { name: 'ECM Germany', slug: 'ecm' },
  { name: 'Mazzer', slug: 'mazzer' },
  { name: 'Wega', slug: 'wega' },
  { name: 'La Cimbali', slug: 'la-cimbali' },
  { name: 'Bezzera', slug: 'bezzera' },
  { name: 'Carimali', slug: 'carimali' },
  { name: 'Iberital & Crem', slug: 'iberital' },
];

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
  ]);

  const formatRupiah = (num: any) => {
    const val = typeof num === 'string' ? parseFloat(num) : Number(num);
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
  };

  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6281234567890';

  return (
    <div className="bg-[#F4F5F7] text-[#141517]">
      {/* 1. HERO SECTION (INDUSTRIAL DARK CHARCOAL) */}
      <section className="bg-[#141517] text-white pt-10 sm:pt-14 pb-12 sm:pb-16 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
          {/* Top Headline Block */}
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center space-x-2 bg-[#1F2227] border border-zinc-700/80 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#E1251B]" />
              <span className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-zinc-300 font-semibold font-mono">
                ESPRESSO MACHINE PARTS &amp; SERVICE
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              The Right Parts.{' '}
              <span className="text-zinc-200 block sm:inline">The Right Performance.</span>
            </h1>

            <p className="text-sm sm:text-lg text-zinc-400 font-normal leading-relaxed max-w-2xl">
              Your trusted partner for espresso machine spare parts, technical support and professional service.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center space-x-2.5 bg-[#E1251B] hover:bg-[#C41E15] text-white px-7 py-3.5 rounded-lg text-xs sm:text-sm font-bold tracking-wider uppercase transition-all shadow-lg shadow-[#E1251B]/25 active:scale-[0.98]"
              >
                <span>SHOP PRODUCTS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Halo Brewparts, saya ingin Request Quotation untuk spare parts / jasa teknis mesin espresso.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2.5 bg-transparent hover:bg-zinc-800/80 border border-zinc-600 text-white px-7 py-3.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all"
              >
                <span>REQUEST QUOTATION</span>
              </a>
            </div>
          </div>

          {/* 3-PART SELECTION HUB: JASA | SPAREPART | MACHINE */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 pt-2">
            {/* 1. JASA */}
            <Link
              href="/jasa"
              className="group bg-[#1C1E22] hover:bg-[#22252A] border border-zinc-700/80 hover:border-[#E1251B] rounded-2xl p-6 transition-all flex flex-col justify-between space-y-5 shadow-lg"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-[#E1251B] text-white flex items-center justify-center shadow-md shadow-[#E1251B]/25">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-400 group-hover:text-[#E1251B] uppercase">
                    01 / SERVICE
                  </span>
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-white tracking-tight uppercase">
                    JASA
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                    Jasa Instalasi, Service &amp; Maintenance, Overhaul Boiler, serta Service Control kontrak rutin teknisi.
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#E1251B]">
                <span>Pilih Layanan Jasa</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 2. SPAREPART */}
            <Link
              href="/shop"
              className="group bg-[#1C1E22] hover:bg-[#22252A] border border-zinc-700/80 hover:border-[#E1251B] rounded-2xl p-6 transition-all flex flex-col justify-between space-y-5 shadow-lg"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-zinc-800 group-hover:bg-[#E1251B] text-white flex items-center justify-center transition-colors">
                    <Settings className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-400 group-hover:text-[#E1251B] uppercase">
                    02 / PARTS
                  </span>
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-white tracking-tight uppercase">
                    SPAREPART
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                    Gasket Silikon, Solenoid Valve, Rotary Vane Pump, Keypad, Elektrikal, Expansion Valve &amp; Brass Fitting.
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#E1251B]">
                <span>Cari Sparepart</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 3. MACHINE */}
            <Link
              href="/shop?category=commercial-espresso-machines"
              className="group bg-[#1C1E22] hover:bg-[#22252A] border border-zinc-700/80 hover:border-[#E1251B] rounded-2xl p-6 transition-all flex flex-col justify-between space-y-5 shadow-lg"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-zinc-800 group-hover:bg-[#E1251B] text-white flex items-center justify-center transition-colors">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-400 group-hover:text-[#E1251B] uppercase">
                    03 / EQUIPMENT
                  </span>
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-white tracking-tight uppercase">
                    MACHINE
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                    Mesin Espresso Komersial Multi-Group, Home Prosumer &amp; Precision Grinder dari brand Italia dan Jerman.
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#E1251B]">
                <span>Lihat Mesin Kopi</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>

          {/* Industrial Hero Visual Box */}
          <div className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-[#0B0C0E] h-[280px] sm:h-[420px] lg:h-[480px] shadow-2xl">
            <Image
              src="/images/hero-industrial-espresso.jpg"
              alt="Brewparts Industrial Espresso Machine & Engineering"
              fill
              priority
              className="object-cover object-center"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141517] via-transparent to-black/30" />

            {/* Technical Callout Tags */}
            <div className="hidden sm:flex absolute top-5 left-5 items-center space-x-2 bg-[#141517]/85 backdrop-blur-md border border-zinc-700 px-3 py-1.5 rounded-md text-[10px] font-mono tracking-wider text-zinc-200 uppercase">
              <Flame className="w-3.5 h-3.5 text-[#E1251B]" />
              <span>BOILER &amp; THERMAL SYSTEM</span>
            </div>
            <div className="hidden sm:flex absolute top-5 right-5 items-center space-x-2 bg-[#141517]/85 backdrop-blur-md border border-zinc-700 px-3 py-1.5 rounded-md text-[10px] font-mono tracking-wider text-zinc-200 uppercase">
              <Gauge className="w-3.5 h-3.5 text-[#E1251B]" />
              <span>ROTARY VANE 9-BAR PUMP</span>
            </div>
            <div className="hidden md:flex absolute bottom-14 right-6 items-center space-x-2 bg-[#141517]/85 backdrop-blur-md border border-zinc-700 px-3 py-1.5 rounded-md text-[10px] font-mono tracking-wider text-zinc-200 uppercase">
              <Settings className="w-3.5 h-3.5 text-[#E1251B]" />
              <span>GROUP HEAD &amp; SOLENOID ASSEMBLY</span>
            </div>

            {/* Center Down Scroll Indicator */}
            <a
              href="#find-parts"
              aria-label="Scroll to Find Your Parts"
              className="absolute bottom-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#1C1E22]/90 border border-zinc-600 hover:border-[#E1251B] flex items-center justify-center text-white transition-colors"
            >
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. FIND YOUR PARTS (SEARCH + 4 CORE SPARE PART CATEGORIES) */}
      <section id="find-parts" className="bg-[#0B0C0E] text-white py-12 sm:py-16 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Find Your Parts</h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              Search by part name, part number, machine brand or model.
            </p>
          </div>

          {/* Industrial Search Bar */}
          <form action="/shop" method="GET" className="relative max-w-3xl">
            <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              name="search"
              placeholder="Search spare parts (e.g. Gasket E61, Parker Solenoid, Procon Pump, BP-PMP-007)..."
              className="w-full bg-[#141517] border border-zinc-700 focus:border-[#E1251B] rounded-xl pl-12 pr-32 py-3.5 sm:py-4 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#E1251B]/25 transition-all"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#E1251B] hover:bg-[#C41E15] text-white px-5 py-2 sm:py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Find Parts
            </button>
          </form>

          {/* 4 Quick Spare Part Categories Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
            {[
              {
                title: 'Pumps & Motors',
                desc: 'Rotary vane pumps, Procon, Fluid-o-Tech & vibration pumps',
                href: '/shop?category=pump-head-rotary-vane-pump',
                icon: Gauge,
              },
              {
                title: 'Valves & Solenoids',
                desc: '2-way / 3-way solenoid valves, expansion & anti-vacuum valves',
                href: '/shop?category=solenoid-valve',
                icon: Droplets,
              },
              {
                title: 'Group Heads & Gaskets',
                desc: 'Silicone E61 gaskets, shower screens, diffusers & keypads',
                href: '/shop?category=gasket-mesin-kopi',
                icon: Settings,
              },
              {
                title: 'Electrical & Fittings',
                desc: 'SSR relays, heating elements, brass fittings, nepel & nuts',
                href: '/shop?category=elektrikal',
                icon: Zap,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group bg-[#141517] border border-zinc-800 hover:border-[#E1251B] rounded-xl p-5 space-y-3 transition-all"
                >
                  <div className="w-9 h-9 rounded-lg bg-zinc-800/80 group-hover:bg-[#E1251B]/15 flex items-center justify-center text-zinc-300 group-hover:text-[#E1251B] transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{item.desc}</p>
                  </div>
                  <div className="flex items-center space-x-1.5 text-xs font-medium text-zinc-300 group-hover:text-[#E1251B] pt-1">
                    <span>Explore parts</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHY BREWPARTS? (CLEAN WHITE INDUSTRIAL PILLARS) */}
      <section className="bg-white border-b border-zinc-200 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-zinc-200">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold">
                Why Brewparts?
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#141517] mt-1">
                Reliable Parts · Technical Expertise · After-Sales Support
              </h2>
            </div>
            <Link
              href="/about"
              className="text-xs font-bold uppercase tracking-wider text-[#141517] hover:text-[#E1251B] flex items-center space-x-1.5"
            >
              <span>Company Profile</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            <div className="flex items-start space-x-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#F4F5F7] border border-zinc-200 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#E1251B]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#141517]">OEM &amp; Precision Spare Parts</h3>
                <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                  Suku cadang original dan aftermarket teruji untuk ketahanan suhu tinggi dan tekanan 9 bar komersial.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#F4F5F7] border border-zinc-200 flex items-center justify-center shrink-0">
                <Wrench className="w-5 h-5 text-[#E1251B]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#141517]">Parts Identification Support</h3>
                <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                  Tim teknisi membantu mencocokkan Part Number, ukuran gasket, voltase koil, hingga tipe mesin Anda.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#F4F5F7] border border-zinc-200 flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5 text-[#E1251B]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#141517]">Maintenance &amp; Overhaul Hub</h3>
                <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                  Didukung workshop resmi di Kelapa Dua Tangerang untuk repair, descaling boiler, dan kontrak servis kafe.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT CATEGORIES SHOWCASE + SPARE PARTS FLATLAY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold">
              Spare Parts &amp; Machinery Directory
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141517] mt-1">
              Product Categories
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-bold uppercase tracking-wider text-[#141517] hover:text-[#E1251B] flex items-center space-x-1.5"
          >
            <span>Lihat Semua Kategori</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Highlight Banner with Industrial Flat-lay Photo */}
        <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm">
          <div className="lg:col-span-5 relative h-60 sm:h-72 lg:h-auto bg-[#F4F5F7]">
            <Image
              src="/images/spareparts-flatlay.jpg"
              alt="Brewparts Precision Espresso Machine Spare Parts"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <span className="inline-block text-[10px] font-mono uppercase tracking-widest bg-zinc-100 text-zinc-700 px-2.5 py-1 rounded font-semibold">
                READY STOCK COMPONENTS
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#141517]">
                Complete Spare Parts for Commercial &amp; Prosumer Espresso Machines
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Temukan komponen vital mesin kopi mulai dari Rotary Vane Pump, Solenoid Valve, Gasket Silikon, Keypad Membrane, Heating Element, hingga Brass Fitting.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {categories.slice(0, 6).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/shop?category=${cat.slug}`}
                  className="px-3 py-2.5 rounded-lg bg-[#F4F5F7] hover:bg-[#141517] hover:text-white border border-zinc-200 hover:border-[#141517] text-xs font-semibold text-[#141517] transition-all flex items-center justify-between group"
                >
                  <span className="truncate">{cat.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 text-zinc-400 group-hover:text-[#E1251B]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS / BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14 sm:pb-20 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-zinc-200 pb-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold">
              Featured Catalog
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141517] mt-1">
              Featured Spare Parts &amp; Equipment
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-bold uppercase tracking-wider text-[#141517] hover:text-[#E1251B] flex items-center space-x-1.5"
          >
            <span>Explore Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((prod) => {
            const primaryImg =
              prod.images?.find((img: any) => img.isPrimary)?.url ||
              prod.images?.[0]?.url ||
              '/images/spareparts-flatlay.jpg';
            return (
              <div
                key={prod.id}
                className="group bg-white border border-zinc-200 hover:border-[#E1251B] rounded-xl transition-all duration-200 p-5 flex flex-col justify-between shadow-2xs hover:shadow-md"
              >
                <div>
                  <Link
                    href={`/product/${prod.slug}`}
                    className="relative h-52 w-full bg-[#F9FAFB] rounded-lg flex items-center justify-center overflow-hidden border border-zinc-100 mb-4"
                  >
                    <Image
                      src={primaryImg}
                      alt={prod.name}
                      fill
                      className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                      unoptimized
                    />
                    <span className="absolute top-2.5 left-2.5 bg-[#141517] text-white text-[10px] font-mono px-2 py-0.5 rounded font-semibold">
                      {prod.sku}
                    </span>
                    <span
                      className={`absolute top-2.5 right-2.5 text-[10px] font-bold px-2 py-0.5 rounded ${
                        prod.stock > 0
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {prod.stock > 0 ? 'IN STOCK' : 'INDENT'}
                    </span>
                  </Link>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 uppercase">
                      <span>{prod.brand?.name || 'OEM Part'}</span>
                      <span>{prod.category?.name || 'Spare Part'}</span>
                    </div>
                    <Link href={`/product/${prod.slug}`}>
                      <h3 className="text-base font-bold text-[#141517] group-hover:text-[#E1251B] transition-colors line-clamp-1">
                        {prod.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                      {prod.shortDescription || prod.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-zinc-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-zinc-400 block font-semibold">
                      Harga / Quotation
                    </span>
                    <span className="font-price text-base font-extrabold text-[#141517]">
                      {formatRupiah(prod.price)}
                    </span>
                  </div>

                  <Link
                    href={`/product/${prod.slug}`}
                    className="inline-flex items-center space-x-1.5 bg-[#141517] group-hover:bg-[#E1251B] text-white px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. SUPPORTED MACHINE BRANDS */}
      <section className="bg-white border-y border-zinc-200 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold">
                Multi-Brand Compatibility
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#141517] mt-1">
                Supported Espresso Machine Brands
              </h2>
            </div>
            <Link
              href="/brands"
              className="text-xs font-bold uppercase tracking-wider text-[#141517] hover:text-[#E1251B] flex items-center space-x-1.5"
            >
              <span>All Supported Brands</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {SUPPORTED_MACHINE_BRANDS.map((brand) => (
              <Link
                key={brand.name}
                href={`/shop?brand=${brand.slug}`}
                className="bg-[#F4F5F7] hover:bg-[#141517] text-[#141517] hover:text-white border border-zinc-200 hover:border-[#141517] rounded-xl py-4 px-3 text-center transition-all flex flex-col items-center justify-center group"
              >
                <span className="text-xs sm:text-sm font-bold tracking-tight">{brand.name}</span>
                <span className="text-[10px] text-zinc-500 group-hover:text-zinc-300 font-mono mt-1">
                  Parts &amp; Service
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TECHNICAL SUPPORT & AFTER-SALES SERVICES */}
      <section id="services" className="bg-[#141517] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold">
                Technical Support &amp; After-Sales Service
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white">
                Bukan Sekadar Spare Parts — Solusi Teknis Menyeluruh
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Workshop teknis kami melayani perawatan berkala, perbaikan darurat kafe, overhaul boiler, hingga kontrak servis B2B.
              </p>
            </div>
            <Link
              href="/technical-support"
              className="inline-flex items-center justify-center space-x-2 bg-[#E1251B] hover:bg-[#C41E15] text-white px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
            >
              <FileText className="w-4 h-4" />
              <span>Buka Pusat Technical Support</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Maintenance Service',
                desc: 'Pembersihan rutin group head, kalibrasi tekanan pompa 9 bar, dan penggantian gasket & shower screen.',
              },
              {
                title: 'Repair & Troubleshooting',
                desc: 'Penanganan masalah kelistrikan, kebocoran boiler, solenoid mampet, dan suhu ekstraksi tidak stabil.',
              },
              {
                title: 'Overhaul & Descaling',
                desc: 'Bongkar total pembersihan kerak kapur (calcium scale) pada boiler dan jalur hidrolik tembaga.',
              },
              {
                title: 'Contract Service (B2B)',
                desc: 'Paket perawatan terjadwal untuk jaringan coffee shop, hotel, dan restoran dengan prioritas spare part.',
              },
            ].map((srv, idx) => (
              <div
                key={srv.title}
                className="bg-[#1C1E22] border border-zinc-800 rounded-xl p-6 space-y-3"
              >
                <div className="text-xs font-mono text-[#E1251B] font-bold">0{idx + 1}</div>
                <h3 className="text-base font-bold text-white">{srv.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{srv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. COMPANY INTRODUCTION & WHATSAPP CONTACT CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold">
              PT SATU SAUDARA SEDARAH
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141517]">
              Need Help Identifying a Spare Part?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              Kirimkan foto komponen, kode part number, atau tipe mesin espresso Anda kepada tim teknisi Brewparts. Kami siap membantu memastikan part yang Anda pesan 100% presisi dan kompatibel.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs text-zinc-700">
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#E1251B]" />
                <span>Workshop Kelapa Dua, Tangerang</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#E1251B]" />
                <span>Head Office Menara 165, Jakarta Selatan</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Halo Brewparts Technical Team, saya butuh bantuan identifikasi spare part mesin kopi.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center space-x-2.5 bg-[#25D366] hover:bg-emerald-600 text-white px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors shadow-md"
            >
              <WhatsAppIcon className="w-5 h-5" color="#ffffff" />
              <span>Chat WhatsApp Technical Team</span>
            </a>
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center space-x-2 bg-[#141517] hover:bg-zinc-800 text-white px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
            >
              <span>Lihat Alamat &amp; Form Kontak</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
