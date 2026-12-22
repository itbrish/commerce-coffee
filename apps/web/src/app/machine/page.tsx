'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Coffee,
  Disc,
  Wrench,
  ArrowRight,
  CheckCircle2,
  Send,
  Upload,
  X,
  Image as ImageIcon,
  ShoppingBag,
} from 'lucide-react';
import { WhatsAppIcon } from '../../components/WhatsAppIcon';
import { getApiUrl } from '../../lib/api';

type MachineOption = {
  id: 'espresso' | 'grinder' | 'tools';
  title: string;
  jenisLabel: string;
  code: string;
  catalogHref: string;
  categorySlugs: string[];
  desc: string;
  examples: string[];
  icon: React.ComponentType<{ className?: string }>;
};

const MACHINE_OPTIONS: MachineOption[] = [
  {
    id: 'espresso',
    title: 'Espresso Machine',
    jenisLabel: 'Espresso',
    code: 'EQP-01',
    catalogHref: '/shop?category=commercial-espresso-machines',
    categorySlugs: ['commercial-espresso-machines', 'home-espresso-machines'],
    desc: 'Mesin espresso komersial multi-group, single group cafe, maupun mesin prosumer untuk bar dan roastery.',
    examples: ['La Marzocco', 'Victoria Arduino', 'Nuova Simonelli', 'Rancilio / Rocket'],
    icon: Coffee,
  },
  {
    id: 'grinder',
    title: 'Grinder',
    jenisLabel: 'Grinder',
    code: 'EQP-02',
    catalogHref: '/shop?category=coffee-grinders',
    categorySlugs: ['coffee-grinders'],
    desc: 'Precision burr grinder komersial flat/conical burr, gravimetric doser, maupun single-dose grinder.',
    examples: ['Mazzer', 'Eureka', 'Mahlkönig', 'Anfim / Mythos'],
    icon: Disc,
  },
  {
    id: 'tools',
    title: 'Tools',
    jenisLabel: 'Tools',
    code: 'EQP-03',
    catalogHref: '/shop?category=coffee-accessories',
    categorySlugs: ['coffee-accessories'],
    desc: 'Peralatan pendukung bar & kalibrasi presisi: tamper terkalibrasi, digital scale, portafilter, dan water filtration.',
    examples: ['Calibrated Tamper', 'Acaia Scale', 'Bottomless Portafilter', 'Water Filter System'],
    icon: Wrench,
  },
];

function formatNumberId(val: any): string {
  const num = typeof val === 'string' ? parseFloat(val) : Number(val);
  if (!num || Number.isNaN(num)) return '';
  return new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(num);
}

function MachinePageContent() {
  const searchParams = useSearchParams();
  const [selectedId, setSelectedId] = useState<'espresso' | 'grinder' | 'tools'>('espresso');
  const formRef = useRef<HTMLDivElement>(null);

  const [products, setProducts] = useState<any[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    status: 'Beli Unit Baru (Brand New)',
    price: '',
  });

  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState<string>('');
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string>('');
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);

  // Auto-fill from URL params when redirected from catalog / product detail
  useEffect(() => {
    const jenisParam = searchParams.get('jenis');
    const brandParam = searchParams.get('brand');
    const modelParam = searchParams.get('model');
    const priceParam = searchParams.get('price');
    const statusParam = searchParams.get('status');
    const photoParam = searchParams.get('photo');

    if (jenisParam === 'espresso' || jenisParam === 'grinder' || jenisParam === 'tools') {
      setSelectedId(jenisParam);
    }

    if (brandParam || modelParam || priceParam || statusParam || photoParam) {
      setFormData((prev) => ({
        brand: brandParam || prev.brand,
        model: modelParam || prev.model,
        price: priceParam ? formatNumberId(priceParam) : prev.price,
        status: statusParam || prev.status,
      }));
      if (photoParam) {
        setPhotoPreview(photoParam);
        setPhotoName(modelParam ? `${modelParam}.jpg` : 'unit-image.jpg');
        setUploadedPhotoUrl(
          photoParam.startsWith('http')
            ? photoParam
            : typeof window !== 'undefined'
            ? `${window.location.origin}${photoParam}`
            : photoParam
        );
      }
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  }, [searchParams]);

  // Fetch available machines/grinders/tools from API for quick selection
  useEffect(() => {
    const loadCatalog = async () => {
      try {
        const res = await fetch(`${getApiUrl()}/products?limit=50`);
        if (res.ok) {
          const json = await res.json();
          const items = Array.isArray(json?.data)
            ? json.data
            : Array.isArray(json?.data?.items)
            ? json.data.items
            : [];
          setProducts(items);
        }
      } catch (err) {
        console.warn('Could not load quick machine catalog:', err);
      }
    };
    loadCatalog();
  }, []);

  const activeOption =
    MACHINE_OPTIONS.find((m) => m.id === selectedId) || MACHINE_OPTIONS[0];

  const matchingProducts = products.filter((p) =>
    activeOption.categorySlugs.includes(p.category?.slug)
  );

  const handleSelectMachineType = (id: 'espresso' | 'grinder' | 'tools') => {
    setSelectedId(id);
    setSelectedProductId(null);
  };

  // Auto-select & auto-fill form when user picks a specific machine to buy
  const handlePickProductForForm = (prod: any) => {
    const primaryImg =
      prod.images?.find((img: any) => img.isPrimary)?.url ||
      prod.images?.[0]?.url ||
      '/images/hero-industrial-espresso.jpg';

    setSelectedProductId(prod.id);
    setFormData({
      brand: prod.brand?.name || 'Brewparts',
      model: prod.name || '',
      status: prod.stock > 0 ? 'Beli Unit Baru (Ready Stock)' : 'Beli Unit (Pre-Order / Indent)',
      price: formatNumberId(prod.price),
    });

    setPhotoPreview(primaryImg);
    setPhotoName(`${prod.slug || 'unit'}.jpg`);
    setUploadedPhotoUrl(
      primaryImg.startsWith('http')
        ? primaryImg
        : typeof window !== 'undefined'
        ? `${window.location.origin}${primaryImg}`
        : primaryImg
    );

    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

    setPhotoName(file.name);
    setIsUploadingPhoto(true);

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      setPhotoPreview(base64);

      try {
        const res = await fetch(`${getApiUrl()}/upload`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: file.name,
            base64,
          }),
        });
        if (res.ok) {
          const json = await res.json();
          const url = json?.data?.url || json?.data?.data?.url || json?.url;
          if (url) {
            const origin = typeof window !== 'undefined' ? window.location.origin : '';
            setUploadedPhotoUrl(origin ? `${origin}${url}` : url);
          }
        }
      } catch (err) {
        console.warn('Photo upload fallback to filename only:', err);
      } finally {
        setIsUploadingPhoto(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClearPhoto = () => {
    setPhotoPreview(null);
    setPhotoName('');
    setUploadedPhotoUrl('');
  };

  const handleSubmitWa = (e: React.FormEvent) => {
    e.preventDefault();
    const targetWa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6281234567890';

    const lines = [
      `*PENGAJUAN UNIT MACHINE BREWPARTS*`,
      `*Jenis Mesin:* ${activeOption.jenisLabel}`,
      ``,
      `• *Brand:* ${formData.brand}`,
      `• *Model:* ${formData.model}`,
      `• *Status:* ${formData.status}`,
      `• *Price:* ${formData.price ? `Rp ${formData.price}` : '-'}`,
      `• *Photo Mesin:* ${uploadedPhotoUrl || (photoName ? `${photoName} (akan dilampirkan di chat)` : 'Tidak ada foto')}`,
      ``,
      `Mohon informasi lebih lanjut dari tim Brewparts. Terima kasih.`,
    ];

    window.open(`https://wa.me/${targetWa}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
  };

  return (
    <div className="bg-[#F4F5F7] min-h-screen pb-20">
      {/* 1. Industrial Dark Charcoal Header */}
      <section className="bg-[#141517] text-white border-b border-zinc-800 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#1F2227] border border-zinc-700 px-3.5 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#E1251B]" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-300 font-semibold">
              BREWPARTS MACHINE &amp; EQUIPMENT
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Pilihan Jenis Machine
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            Pilih jenis mesin (Espresso Machine, Grinder, atau Tools), klik unit yang ingin dibeli untuk mengisi formulir otomatis, atau isi manual lalu submit ke WhatsApp Brewparts.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 space-y-10">
        {/* 2. 3 SELECTION CARDS: ESPRESSO MACHINE | GRINDER | TOOLS */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold">
              Step 1 — Pilih Jenis Machine
            </span>
            <span className="text-xs text-zinc-500 font-mono">3 Kategori Equipment</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MACHINE_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const isSelected = opt.id === selectedId;

              return (
                <div
                  key={opt.id}
                  onClick={() => handleSelectMachineType(opt.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') handleSelectMachineType(opt.id);
                  }}
                  className={`cursor-pointer rounded-2xl p-6 border transition-all flex flex-col justify-between space-y-5 ${
                    isSelected
                      ? 'bg-[#141517] text-white border-[#E1251B] ring-2 ring-[#E1251B]/30 shadow-xl'
                      : 'bg-white text-[#141517] border-zinc-200 hover:border-[#E1251B] shadow-2xs hover:shadow-md'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center ${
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
                        {opt.code}
                      </span>
                    </div>

                    <h2 className="text-xl font-extrabold">{opt.title}</h2>
                    <p
                      className={`text-xs leading-relaxed ${
                        isSelected ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {opt.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {opt.examples.map((ex) => (
                        <span
                          key={ex}
                          className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                            isSelected
                              ? 'bg-zinc-800 text-zinc-300'
                              : 'bg-zinc-100 text-zinc-600'
                          }`}
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`pt-4 border-t flex items-center justify-between text-xs font-bold uppercase tracking-wider ${
                      isSelected
                        ? 'border-zinc-800 text-[#E1251B]'
                        : 'border-zinc-100 text-[#141517]'
                    }`}
                  >
                    <span className="flex items-center space-x-1.5">
                      {isSelected && <CheckCircle2 className="w-4 h-4" />}
                      <span>{isSelected ? 'Jenis Dipilih' : `Pilih ${opt.title}`}</span>
                    </span>
                    <Link
                      href={opt.catalogHref}
                      onClick={(e) => e.stopPropagation()}
                      className={`text-[11px] underline ${
                        isSelected ? 'text-zinc-300 hover:text-white' : 'text-zinc-500 hover:text-[#E1251B]'
                      }`}
                    >
                      Lihat Katalog →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2B. QUICK PICK UNIT YANG MAU DIBELI (AUTO-FILL FORM) */}
        {matchingProducts.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#141517] font-bold">
                Pilih Unit {activeOption.title} yang Mau Dibeli (Otomatis Terisi ke Form)
              </span>
              <span className="text-xs text-zinc-500 font-mono">
                {matchingProducts.length} Unit Tersedia
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {matchingProducts.map((prod) => {
                const img =
                  prod.images?.find((i: any) => i.isPrimary)?.url ||
                  prod.images?.[0]?.url ||
                  '/images/hero-industrial-espresso.jpg';
                const isPicked = selectedProductId === prod.id;

                return (
                  <div
                    key={prod.id}
                    className={`bg-white rounded-xl border p-4 flex flex-col justify-between space-y-3 transition-all ${
                      isPicked
                        ? 'border-[#E1251B] ring-2 ring-[#E1251B]/25 shadow-md'
                        : 'border-zinc-200 hover:border-[#E1251B]'
                    }`}
                  >
                    <div>
                      <div className="relative h-36 w-full bg-[#F9FAFB] rounded-lg overflow-hidden border border-zinc-100 flex items-center justify-center mb-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img}
                          alt={prod.name}
                          className="max-h-full max-w-full object-contain p-2"
                        />
                        <span className="absolute top-2 left-2 bg-[#141517] text-white text-[9px] font-mono px-1.5 py-0.5 rounded">
                          {prod.brand?.name || 'OEM'}
                        </span>
                      </div>
                      <h3 className="text-xs font-bold text-[#141517] line-clamp-2">{prod.name}</h3>
                      <p className="font-price text-sm font-extrabold text-[#E1251B] mt-1">
                        Rp {formatNumberId(prod.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePickProductForForm(prod)}
                      className={`w-full py-2 px-3 rounded-lg text-[11px] font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors ${
                        isPicked
                          ? 'bg-[#E1251B] text-white'
                          : 'bg-[#141517] hover:bg-[#E1251B] text-white'
                      }`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{isPicked ? 'Terpilih di Form ✓' : 'Pilih Unit Ini'}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. WEB FORM MACHINE (JUDUL DINAMIS: Jenis Mesin: Espresso / Grinder / Tools) */}
        <div ref={formRef} className="scroll-mt-24">
          <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-md">
            {/* Form Header */}
            <div className="bg-[#141517] text-white px-6 sm:px-10 py-6 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold block">
                  Step 2 — Formulir Pengajuan Unit ({activeOption.code})
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  Jenis Mesin: {activeOption.jenisLabel}
                </h2>
              </div>
              <div className="inline-flex items-center space-x-2 bg-zinc-800/90 border border-zinc-700 px-3.5 py-2 rounded-xl text-xs text-zinc-200">
                <WhatsAppIcon className="w-4 h-4" color="#25D366" />
                <span>Submit Langsung ke WhatsApp</span>
              </div>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmitWa} className="p-6 sm:p-10 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Photo Mesin Upload */}
                <div className="lg:col-span-5 space-y-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700">
                    Photo Mesin
                  </label>
                  {photoPreview ? (
                    <div className="relative rounded-xl border border-zinc-300 bg-[#F9FAFB] p-3 space-y-2">
                      <div className="relative h-56 w-full rounded-lg overflow-hidden bg-white border border-zinc-200 flex items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photoPreview}
                          alt="Preview Photo Mesin"
                          className="max-h-full max-w-full object-contain p-2"
                        />
                        <button
                          type="button"
                          onClick={handleClearPhoto}
                          className="absolute top-2 right-2 bg-[#141517] hover:bg-[#E1251B] text-white p-1.5 rounded-full transition-colors"
                          title="Hapus Foto"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-600 px-1">
                        <span className="truncate">{photoName}</span>
                        <span className={isUploadingPhoto ? 'text-amber-600' : 'text-emerald-600 font-bold'}>
                          {isUploadingPhoto ? 'Mengunggah...' : uploadedPhotoUrl ? 'Siap dikirim' : 'Terlampir'}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center h-64 rounded-xl border-2 border-dashed border-zinc-300 hover:border-[#E1251B] bg-[#F9FAFB] hover:bg-zinc-50 cursor-pointer transition-colors p-6 text-center space-y-3">
                      <div className="w-12 h-12 rounded-full bg-zinc-200/80 flex items-center justify-center text-zinc-600">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-[#141517] block">
                          Klik untuk Upload Photo Mesin
                        </span>
                        <span className="text-[11px] text-zinc-500 block">
                          Atau pilih unit dari daftar di atas untuk otomatis terisi
                        </span>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                {/* Fields: Brand, Model, Status, Price */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Brand */}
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
                      placeholder={
                        selectedId === 'espresso'
                          ? 'Contoh: La Marzocco / Nuova Simonelli'
                          : selectedId === 'grinder'
                          ? 'Contoh: Mazzer / Eureka / Mahlkönig'
                          : 'Contoh: Acaia / Pullman / Brewparts'
                      }
                      className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs sm:text-sm text-[#141517] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E1251B]/15"
                    />
                  </div>

                  {/* Model */}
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
                      placeholder={
                        selectedId === 'espresso'
                          ? 'Contoh: Linea PB 2 Group / Appia Life'
                          : selectedId === 'grinder'
                          ? 'Contoh: Super Jolly V Pro / Mignon'
                          : 'Contoh: Lunar Scale / Tamper 58.5mm'
                      }
                      className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs sm:text-sm text-[#141517] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E1251B]/15"
                    />
                  </div>

                  {/* Status */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                      Status *
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs sm:text-sm text-[#141517] focus:outline-none focus:ring-2 focus:ring-[#E1251B]/15"
                    >
                      <option value="Beli Unit Baru (Brand New)">Beli Unit Baru (Brand New)</option>
                      <option value="Beli Unit Baru (Ready Stock)">Beli Unit Baru (Ready Stock)</option>
                      <option value="Beli Unit (Pre-Order / Indent)">Beli Unit (Pre-Order / Indent)</option>
                      <option value="Bekas / Second (Used)">Bekas / Second (Used)</option>
                      <option value="Refurbished / Rekondisi">Refurbished / Rekondisi</option>
                      <option value="Butuh Penawaran (Request Quotation)">Butuh Penawaran (Request Quotation)</option>
                      <option value="Trade-In / Jual Unit">Trade-In / Jual Unit</option>
                    </select>
                  </div>

                  {/* Price */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                      Price (IDR / Estimasi) *
                    </label>
                    <input
                      type="text"
                      name="price"
                      required
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="Contoh: 65.000.000"
                      className="w-full bg-[#F9FAFB] border border-zinc-300 focus:border-[#E1251B] rounded-lg px-4 py-3 text-xs sm:text-sm text-[#141517] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E1251B]/15 font-mono"
                    />
                  </div>

                  <div className="sm:col-span-2 bg-[#F4F5F7] border border-zinc-200 rounded-xl p-4 flex items-start space-x-3 text-xs text-zinc-600">
                    <ImageIcon className="w-4 h-4 text-[#E1251B] shrink-0 mt-0.5" />
                    <span>
                      Seluruh detail (<strong>Jenis Mesin: {activeOption.jenisLabel}</strong>, Photo Mesin, Brand, Model, Status, dan Price) akan otomatis diformat dan dikirim ke WhatsApp Brewparts.
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <Link
                  href={activeOption.catalogHref}
                  className="text-xs font-bold uppercase tracking-wider text-zinc-600 hover:text-[#E1251B] flex items-center space-x-1.5"
                >
                  <span>Atau jelajahi katalog {activeOption.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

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

export default function MachinePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F5F7] flex items-center justify-center text-sm text-zinc-500 font-mono">
          Loading Brewparts Machine Selection...
        </div>
      }
    >
      <MachinePageContent />
    </Suspense>
  );
}
