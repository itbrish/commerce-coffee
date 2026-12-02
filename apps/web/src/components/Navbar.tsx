'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  Scale,
  ChevronDown,
  ArrowRight,
  Wrench,
  Cpu,
  FileText,
  HelpCircle,
} from 'lucide-react';
import { useCartStore } from '../lib/cart-store';
import { useCompareStore } from '../lib/compare-store';
import { WhatsAppIcon } from './WhatsAppIcon';

const PRODUCT_CATEGORIES = [
  { name: 'Pump Head Rotary Vane Pump', slug: 'pump-head-rotary-vane-pump', tag: 'Pumps & Motors' },
  { name: 'Solenoid Valve', slug: 'solenoid-valve', tag: 'Valves & Solenoids' },
  { name: 'Expansion Valve Anti Vaccum', slug: 'expansion-valve-anti-vaccum', tag: 'Valves & Boiler Safety' },
  { name: 'Gasket Mesin Kopi', slug: 'gasket-mesin-kopi', tag: 'Group Head & Seals' },
  { name: 'Keypad Button', slug: 'keypad-button', tag: 'Control & Membrane' },
  { name: 'Elektrikal', slug: 'elektrikal', tag: 'Heating, SSR & Relay' },
  { name: 'Fitting Nepel Nut', slug: 'fitting-nepel-nut', tag: 'Hydraulic & Fittings' },
];

const SUPPORTED_BRANDS = [
  { name: 'La Marzocco', slug: 'la-marzocco', origin: 'Florence, Italy' },
  { name: 'Victoria Arduino', slug: 'victoria-arduino', origin: 'Belforte, Italy' },
  { name: 'Nuova Simonelli', slug: 'nuova-simonelli', origin: 'Marche, Italy' },
  { name: 'Rocket Espresso', slug: 'rocket-espresso', origin: 'Milano, Italy' },
  { name: 'Rancilio', slug: 'rancilio', origin: 'Parabiago, Italy' },
  { name: 'ECM Germany', slug: 'ecm', origin: 'Heidelberg, Germany' },
  { name: 'Mazzer', slug: 'mazzer', origin: 'Venice, Italy' },
];

export function Navbar() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'products' | 'brands' | 'support' | null>(null);
  const [mobileSection, setMobileSection] = useState<'products' | 'brands' | 'support' | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navRef = useRef<HTMLDivElement>(null);

  const totalCartItems = useCartStore((state) => state.getTotalItems());
  const openCart = useCartStore((state) => state.openCart);
  const compareCount = useCompareStore((state) => state.items.length);
  const openCompare = useCompareStore((state) => state.openCompare);

  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6281234567890';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
      setSearchOpen(false);
    }
  };

  return (
    <header ref={navRef} className="sticky top-0 z-40 bg-[#141517]/95 backdrop-blur-md border-b border-zinc-800 text-white">
      {/* Top Industrial Technical Bar */}
      <div className="bg-[#0B0C0E] border-b border-zinc-800/80 text-zinc-400 text-[10px] tracking-[0.18em] uppercase py-1.5 px-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-2 truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E1251B] animate-pulse shrink-0" />
          <span className="truncate font-medium text-zinc-300">
            ESPRESSO MACHINE SPARE PARTS &amp; TECHNICAL SOLUTIONS • PT SATU SAUDARA SEDARAH
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-4 shrink-0 text-[10px] font-mono text-zinc-400">
          <Link href="/technical-support" className="hover:text-white transition-colors">
            PARTS IDENTIFICATION
          </Link>
          <span className="text-zinc-700">|</span>
          <a
            href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Halo Brewparts Technical Support, saya ingin tanya ketersediaan spare parts.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center space-x-1"
          >
            <span>WHATSAPP TECHNICAL SUPPORT</span>
          </a>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Left: Mobile Trigger + Brand */}
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden text-zinc-300 hover:text-white p-2 -ml-2 rounded-lg hover:bg-zinc-800"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <Link href="/" onClick={() => setOpenDropdown(null)} className="flex items-center space-x-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-lg bg-[#E1251B] flex items-center justify-center shadow-lg shadow-[#E1251B]/25 group-hover:bg-[#C41E15] transition-colors">
              <Cpu className="w-5 h-5 text-white stroke-[2.2]" />
            </div>
            <div>
              <span className="text-lg sm:text-xl tracking-[0.12em] text-white font-extrabold block leading-none uppercase">
                BREWPARTS
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.22em] text-zinc-400 uppercase font-mono block mt-1">
                THE ENGINEER YOU CAN TRUST
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Main Industrial Navigation */}
        <nav className="hidden xl:flex items-center space-x-7 text-[12px] tracking-[0.14em] uppercase font-semibold text-zinc-300">
          <Link
            href="/"
            onClick={() => setOpenDropdown(null)}
            className="hover:text-white transition-colors py-2"
          >
            Home
          </Link>

          {/* PRODUCTS DROPDOWN */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'products' ? null : 'products')}
              className={`flex items-center space-x-1 hover:text-white transition-colors py-2 ${openDropdown === 'products' ? 'text-[#E1251B]' : ''}`}
            >
              <span>Products</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === 'products' ? 'rotate-180 text-[#E1251B]' : 'text-zinc-500'}`} />
            </button>

            {openDropdown === 'products' && (
              <div className="absolute top-full left-0 mt-2 w-[480px] bg-[#1C1E22] border border-zinc-700/90 shadow-2xl rounded-xl p-4 z-50 grid grid-cols-12 gap-4">
                <div className="col-span-7 space-y-1 border-r border-zinc-800 pr-3">
                  <div className="px-2 pb-2 mb-1 border-b border-zinc-800 text-[10px] tracking-[0.2em] uppercase text-zinc-400 font-mono">
                    Parts by Category
                  </div>
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/shop?category=${cat.slug}`}
                      onClick={() => setOpenDropdown(null)}
                      className="group flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-zinc-800/80 transition-colors"
                    >
                      <div>
                        <span className="block text-xs font-medium text-white group-hover:text-[#E1251B] normal-case tracking-normal">
                          {cat.name}
                        </span>
                        <span className="block text-[10px] text-zinc-400 normal-case tracking-normal">
                          {cat.tag}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#E1251B]" />
                    </Link>
                  ))}
                </div>

                <div className="col-span-5 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="px-2 pb-2 mb-1 border-b border-zinc-800 text-[10px] tracking-[0.2em] uppercase text-zinc-400 font-mono">
                      Quick Filters
                    </div>
                    <Link
                      href="/shop"
                      onClick={() => setOpenDropdown(null)}
                      className="block px-2.5 py-2 rounded-lg text-xs text-zinc-200 hover:bg-zinc-800 hover:text-white normal-case tracking-normal"
                    >
                      Semua Katalog Produk
                    </Link>
                    <Link
                      href="/shop?category=commercial-espresso-machines"
                      onClick={() => setOpenDropdown(null)}
                      className="block px-2.5 py-2 rounded-lg text-xs text-zinc-200 hover:bg-zinc-800 hover:text-white normal-case tracking-normal"
                    >
                      Parts by Machine Model
                    </Link>
                    <Link
                      href="/shop?category=spare-parts"
                      onClick={() => setOpenDropdown(null)}
                      className="block px-2.5 py-2 rounded-lg text-xs text-zinc-200 hover:bg-zinc-800 hover:text-white normal-case tracking-normal"
                    >
                      Search by Part Number
                    </Link>
                    <Link
                      href="/#services"
                      onClick={() => setOpenDropdown(null)}
                      className="block px-2.5 py-2 rounded-lg text-xs text-zinc-200 hover:bg-zinc-800 hover:text-white normal-case tracking-normal"
                    >
                      Jasa Service &amp; Overhaul
                    </Link>
                  </div>

                  <Link
                    href="/shop"
                    onClick={() => setOpenDropdown(null)}
                    className="mt-4 block text-center py-2.5 px-3 rounded-lg bg-[#E1251B] hover:bg-[#C41E15] text-white text-[11px] font-bold tracking-wider uppercase transition-colors"
                  >
                    Explore All Parts →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* BRANDS DROPDOWN */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'brands' ? null : 'brands')}
              className={`flex items-center space-x-1 hover:text-white transition-colors py-2 ${openDropdown === 'brands' ? 'text-[#E1251B]' : ''}`}
            >
              <span>Brands</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === 'brands' ? 'rotate-180 text-[#E1251B]' : 'text-zinc-500'}`} />
            </button>

            {openDropdown === 'brands' && (
              <div className="absolute top-full left-0 mt-2 w-80 bg-[#1C1E22] border border-zinc-700/90 shadow-2xl rounded-xl p-3 z-50">
                <div className="px-2.5 pb-2 mb-2 border-b border-zinc-800 flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-zinc-400 font-mono">
                    Supported Machine Brands
                  </span>
                </div>
                <div className="space-y-0.5">
                  {SUPPORTED_BRANDS.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/shop?brand=${b.slug}`}
                      onClick={() => setOpenDropdown(null)}
                      className="group flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-zinc-800/80 transition-colors"
                    >
                      <div>
                        <span className="block text-xs font-semibold text-white group-hover:text-[#E1251B] normal-case tracking-normal">
                          {b.name}
                        </span>
                        <span className="block text-[10px] text-zinc-400 normal-case tracking-normal">
                          {b.origin}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#E1251B]" />
                    </Link>
                  ))}
                </div>
                <div className="mt-2 pt-2 border-t border-zinc-800">
                  <Link
                    href="/brands"
                    onClick={() => setOpenDropdown(null)}
                    className="block text-center py-2 px-3 rounded-lg bg-zinc-800 hover:bg-[#E1251B] text-white text-[11px] font-semibold tracking-wider uppercase transition-colors"
                  >
                    Lihat Semua Supported Brands →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* TECHNICAL SUPPORT DROPDOWN */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'support' ? null : 'support')}
              className={`flex items-center space-x-1 hover:text-white transition-colors py-2 ${openDropdown === 'support' ? 'text-[#E1251B]' : ''}`}
            >
              <span>Support</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === 'support' ? 'rotate-180 text-[#E1251B]' : 'text-zinc-500'}`} />
            </button>

            {openDropdown === 'support' && (
              <div className="absolute top-full left-0 mt-2 w-72 bg-[#1C1E22] border border-zinc-700/90 shadow-2xl rounded-xl p-3 z-50 space-y-1">
                <Link
                  href="/technical-support#identification"
                  onClick={() => setOpenDropdown(null)}
                  className="flex items-center space-x-3 px-3 py-2.5 rounded-lg hover:bg-zinc-800/80 transition-colors group"
                >
                  <Wrench className="w-4 h-4 text-[#E1251B] shrink-0" />
                  <div>
                    <span className="block text-xs font-semibold text-white normal-case tracking-normal">Parts Identification</span>
                    <span className="block text-[10px] text-zinc-400 normal-case tracking-normal">Cek part number &amp; kecocokan</span>
                  </div>
                </Link>
                <Link
                  href="/technical-support#documents"
                  onClick={() => setOpenDropdown(null)}
                  className="flex items-center space-x-3 px-3 py-2.5 rounded-lg hover:bg-zinc-800/80 transition-colors group"
                >
                  <FileText className="w-4 h-4 text-[#E1251B] shrink-0" />
                  <div>
                    <span className="block text-xs font-semibold text-white normal-case tracking-normal">Technical Documents</span>
                    <span className="block text-[10px] text-zinc-400 normal-case tracking-normal">Exploded diagram &amp; katalog</span>
                  </div>
                </Link>
                <Link
                  href="/technical-support#faq"
                  onClick={() => setOpenDropdown(null)}
                  className="flex items-center space-x-3 px-3 py-2.5 rounded-lg hover:bg-zinc-800/80 transition-colors group"
                >
                  <HelpCircle className="w-4 h-4 text-[#E1251B] shrink-0" />
                  <div>
                    <span className="block text-xs font-semibold text-white normal-case tracking-normal">FAQ Spare Parts</span>
                    <span className="block text-[10px] text-zinc-400 normal-case tracking-normal">Panduan teknis umum</span>
                  </div>
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/about"
            onClick={() => setOpenDropdown(null)}
            className="hover:text-white transition-colors py-2"
          >
            About
          </Link>

          <Link
            href="/contact"
            onClick={() => setOpenDropdown(null)}
            className="hover:text-white transition-colors py-2"
          >
            Contact
          </Link>
        </nav>

        {/* Right: Utility Menu (Search, Compare, WhatsApp, Cart / Quotation) */}
        <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
          {/* Search Trigger (Desktop & Tablet) */}
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="p-2 text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
            title="Search Part Name or Part Number"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Compare Trigger */}
          {compareCount > 0 && (
            <button
              type="button"
              onClick={openCompare}
              className="relative p-2 text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors flex items-center space-x-1 text-xs font-mono"
              title="Compare Technical Specs"
            >
              <Scale className="w-5 h-5 text-[#E1251B]" />
              <span className="hidden sm:inline text-[11px]">({compareCount})</span>
            </button>
          )}

          {/* WhatsApp Business Quick CTA */}
          <a
            href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Halo Brewparts, saya ingin konsultasi teknis & pemesanan spare parts mesin espresso.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center space-x-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white px-3 py-2 rounded-lg text-[11px] font-semibold tracking-wider uppercase transition-colors"
            title="WhatsApp Business Technical Support"
          >
            <WhatsAppIcon className="w-4 h-4" color="#25D366" />
            <span className="hidden lg:inline">WhatsApp</span>
          </a>

          {/* Cart / Request Quotation Trigger */}
          <button
            type="button"
            onClick={openCart}
            className="relative p-2 sm:px-3 sm:py-2 bg-[#E1251B] hover:bg-[#C41E15] text-white rounded-lg transition-colors flex items-center space-x-2 shadow-md shadow-[#E1251B]/20 active:scale-95"
            aria-label="Cart & Quotation"
          >
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden md:inline text-[11px] font-bold uppercase tracking-wider">
              Quotation
            </span>
            {totalCartItems > 0 && (
              <span className="bg-white text-[#141517] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-extrabold">
                {totalCartItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Industrial Search Bar */}
      {searchOpen && (
        <div className="border-t border-zinc-800 bg-[#1C1E22] px-4 sm:px-6 py-3">
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto relative flex items-center">
            <Search className="w-4 h-4 text-zinc-400 absolute left-4 pointer-events-none" />
            <input
              type="text"
              autoFocus
              placeholder="Search by part name, part number (SKU), machine brand or model..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#141517] border border-zinc-700 focus:border-[#E1251B] rounded-lg pl-11 pr-28 py-2.5 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none font-sans"
            />
            <div className="absolute right-1.5 flex items-center space-x-1">
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-zinc-400 hover:text-white p-1.5"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="bg-[#E1251B] hover:bg-[#C41E15] text-white px-4 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-zinc-800 bg-[#181A1D] px-5 py-5 space-y-4 max-h-[80vh] overflow-y-auto">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              placeholder="Search part name or SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#141517] border border-zinc-700 rounded-lg pl-10 pr-20 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E1251B]"
            />
            <button
              type="submit"
              className="absolute right-1.5 bg-[#E1251B] text-white px-3 py-1 rounded text-[11px] font-bold uppercase"
            >
              Cari
            </button>
          </form>

          <nav className="flex flex-col space-y-2 text-xs tracking-[0.15em] uppercase font-semibold text-zinc-200">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#E1251B]">
              Home
            </Link>

            {/* Mobile Products Accordion */}
            <div className="border-y border-zinc-800 py-2">
              <button
                type="button"
                onClick={() => setMobileSection(mobileSection === 'products' ? null : 'products')}
                className="w-full flex items-center justify-between py-1.5 text-white"
              >
                <span>Products</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileSection === 'products' ? 'rotate-180 text-[#E1251B]' : ''}`} />
              </button>
              {mobileSection === 'products' && (
                <div className="pl-3 pt-2 space-y-2 normal-case tracking-normal font-normal text-zinc-300">
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/shop?category=${cat.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1 hover:text-[#E1251B]"
                    >
                      • {cat.name}
                    </Link>
                  ))}
                  <Link
                    href="/shop"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block pt-1 text-xs font-bold text-[#E1251B]"
                  >
                    Semua Katalog Produk →
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Brands Accordion */}
            <div className="border-b border-zinc-800 pb-2">
              <button
                type="button"
                onClick={() => setMobileSection(mobileSection === 'brands' ? null : 'brands')}
                className="w-full flex items-center justify-between py-1.5 text-white"
              >
                <span>Brands</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileSection === 'brands' ? 'rotate-180 text-[#E1251B]' : ''}`} />
              </button>
              {mobileSection === 'brands' && (
                <div className="pl-3 pt-2 space-y-2 normal-case tracking-normal font-normal text-zinc-300">
                  {SUPPORTED_BRANDS.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/shop?brand=${b.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1 hover:text-[#E1251B]"
                    >
                      • {b.name}
                    </Link>
                  ))}
                  <Link
                    href="/brands"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block pt-1 text-xs font-bold text-[#E1251B]"
                  >
                    Lihat Semua Brand →
                  </Link>
                </div>
              )}
            </div>

            <Link href="/technical-support" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#E1251B]">
              Technical Support
            </Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#E1251B]">
              About Us
            </Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#E1251B]">
              Contact
            </Link>
          </nav>

          <a
            href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Halo Brewparts, saya ingin konsultasi spare parts & teknisi.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-emerald-600 text-white py-3 rounded-lg text-xs tracking-wider uppercase font-bold"
          >
            <WhatsAppIcon className="w-4 h-4" color="#ffffff" />
            <span>WhatsApp Business Support</span>
          </a>
        </div>
      )}
    </header>
  );
}
