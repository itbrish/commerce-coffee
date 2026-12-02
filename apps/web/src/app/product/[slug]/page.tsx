import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ShieldCheck, Truck, Wrench, ArrowLeft, Cpu, CheckCircle2 } from 'lucide-react';
import { fetchApi } from '../../../lib/api';
import { ProductActionButtons } from './ProductActionButtons';

async function getProduct(slug: string) {
  try {
    const res = await fetchApi<{ success: boolean; data: any }>(`products/${slug}`);
    return res.data || null;
  } catch (err) {
    console.error(`Error fetching product ${slug}:`, err);
    return null;
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProduct(params.slug);

  if (!product) {
    notFound();
  }

  const formatRupiah = (num: any) => {
    const val = typeof num === 'string' ? parseFloat(num) : Number(num);
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
  };

  const images = product.images || [];
  const primaryImg =
    images.find((img: any) => img.isPrimary)?.url ||
    images[0]?.url ||
    '/images/spareparts-flatlay.jpg';

  const specs: Record<string, string | number> = product.specifications || {
    part_number: product.sku,
    manufacturer: product.brand?.name || 'Brewparts OEM',
    category: product.category?.name || 'Espresso Spare Parts',
    ...(product.boilerType ? { boiler_type: product.boilerType } : {}),
    ...(product.pumpType ? { pump_type: product.pumpType } : {}),
    ...(product.powerWatts ? { power: `${product.powerWatts} W` } : {}),
    ...(product.voltage ? { voltage: product.voltage } : {}),
    ...(product.dimensions ? { dimensions: product.dimensions } : {}),
    ...(product.groupHeads ? { group_heads: product.groupHeads } : {}),
    ...(product.waterTankLitres ? { water_tank: `${product.waterTankLitres} L` } : {}),
    usage_grade: product.usageType === 'COMMERCIAL' ? 'Commercial Heavy-Duty' : 'Commercial & Prosumer',
  };

  return (
    <div className="bg-[#F4F5F7] min-h-screen pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 sm:space-y-12">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center space-x-2 text-xs uppercase tracking-wider text-zinc-500 overflow-x-auto whitespace-nowrap pb-1 font-mono">
          <Link href="/shop" className="hover:text-[#141517] flex items-center space-x-1.5 shrink-0 font-semibold">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Products</span>
          </Link>
          <span>/</span>
          <Link
            href={`/shop?category=${product.category?.slug || ''}`}
            className="hover:text-[#E1251B] shrink-0"
          >
            {product.category?.name || 'Spare Parts'}
          </Link>
          <span>/</span>
          <span className="text-[#141517] font-bold truncate">{product.name}</span>
        </div>

        {/* Main Showcase Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Gallery / Image Column (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative h-72 sm:h-96 md:h-[480px] w-full bg-white border border-zinc-200 rounded-2xl overflow-hidden flex items-center justify-center p-6 shadow-2xs">
              <Image
                src={primaryImg}
                alt={product.name}
                fill
                priority
                className="object-contain p-6"
                unoptimized
              />
              <span className="absolute top-4 left-4 bg-[#141517] text-white text-xs font-mono px-3 py-1 rounded-md font-bold">
                PART NO: {product.sku}
              </span>
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((img: any, idx: number) => (
                  <div
                    key={img.id || idx}
                    className="relative h-20 sm:h-24 bg-white border border-zinc-200 rounded-xl p-1.5 overflow-hidden cursor-pointer hover:border-[#E1251B] transition-colors"
                  >
                    <Image
                      src={img.url}
                      alt={img.altText || `${product.name} view ${idx + 1}`}
                      fill
                      className="object-contain p-1"
                      unoptimized
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Purchase & Details Sticky Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                {product.brand && (
                  <span className="text-[11px] font-mono uppercase tracking-wider bg-zinc-100 text-[#141517] px-2.5 py-1 rounded font-bold">
                    {product.brand.name}
                  </span>
                )}
                <span className="text-[11px] font-mono uppercase tracking-wider bg-[#E1251B]/10 text-[#E1251B] px-2.5 py-1 rounded font-bold">
                  {product.category?.name || 'Spare Part'}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#141517] leading-tight">
                {product.name}
              </h1>

              <p className="text-xs font-mono text-zinc-500">
                Part No. <span className="text-[#141517] font-bold">{product.sku}</span> · Manufacturer: {product.brand?.name || 'OEM Standard'}
              </p>
            </div>

            {/* Price & Availability Block */}
            <div className="p-4 bg-[#F4F5F7] border border-zinc-200 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">
                  Harga / Quotation Status
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    product.stock > 0
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {product.stock > 0 ? `READY STOCK (${product.stock} pcs)` : 'INDENT / BY QUOTATION'}
                </span>
              </div>
              <div className="font-price text-2xl sm:text-3xl font-extrabold text-[#141517] tracking-tight">
                {formatRupiah(product.price)}
              </div>
            </div>

            {/* Brief Overview */}
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              {product.shortDescription || product.description}
            </p>

            {/* Action Buttons */}
            <ProductActionButtons product={product} />

            {/* Technical Assurance Badges */}
            <div className="space-y-2.5 pt-4 border-t border-zinc-200 text-xs text-zinc-600">
              <div className="flex items-center space-x-3">
                <ShieldCheck className="w-4 h-4 text-[#E1251B] shrink-0" />
                <span>Garansi Kompatibilitas &amp; Kualitas Material Industrial</span>
              </div>
              <div className="flex items-center space-x-3">
                <Truck className="w-4 h-4 text-[#E1251B] shrink-0" />
                <span>Pengiriman Aman ke Seluruh Indonesia dari Workshop Tangerang</span>
              </div>
              <div className="flex items-center space-x-3">
                <Wrench className="w-4 h-4 text-[#E1251B] shrink-0" />
                <span>Tersedia Jasa Pemasangan &amp; Kalibrasi oleh Teknisi Brewparts</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Information, Technical Specifications & Machine Compatibility */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Product Information & Machine Compatibility */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-2xs">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold">
                  Product Information
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#141517]">
                  Deskripsi &amp; Referensi Teknis
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Compatibility Block */}
            <div className="bg-[#141517] text-white border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center space-x-2.5">
                <Cpu className="w-5 h-5 text-[#E1251B]" />
                <h3 className="text-lg font-bold">Machine Compatibility</h3>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Komponen ini dirancang sesuai standar spesifikasi pabrikan untuk brand{' '}
                <strong className="text-white">{product.brand?.name || 'Commercial Espresso Machines'}</strong>{' '}
                ({product.usageType === 'COMMERCIAL' ? 'Commercial Multi-Group Series' : 'Commercial & Prosumer Series'}).
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs text-zinc-300">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E1251B] shrink-0" />
                  <span>Verifikasi ukuran &amp; ulir standar OEM</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E1251B] shrink-0" />
                  <span>Konsultasi kecocokan tipe mesin gratis</span>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  href="/technical-support#identification"
                  className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#E1251B] hover:underline"
                >
                  <span>Tidak yakin cocok dengan mesin Anda? Cek dengan Teknisi →</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Technical Specifications Table */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xs">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1251B] font-bold">
                  Technical Data
                </span>
                <h2 className="text-xl font-bold text-[#141517]">
                  Spesifikasi Teknis
                </h2>
              </div>

              <div className="border border-zinc-200 rounded-xl divide-y divide-zinc-200 bg-[#F9FAFB] text-xs overflow-hidden">
                {Object.entries(specs).map(([key, val]) => (
                  <div key={key} className="p-3.5 flex justify-between gap-4">
                    <span className="font-semibold text-zinc-500 uppercase tracking-wider text-[11px] font-mono">
                      {key.replace(/_/g, ' ')}
                    </span>
                    <span className="font-bold text-[#141517] text-right">
                      {String(val)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
