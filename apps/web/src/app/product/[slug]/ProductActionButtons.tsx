'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingCart, Scale, FileText, Cpu } from 'lucide-react';
import { useCartStore } from '../../../lib/cart-store';
import { useCompareStore } from '../../../lib/compare-store';
import { WhatsAppIcon } from '../../../components/WhatsAppIcon';

export function ProductActionButtons({ product }: { product: any }) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleCompare = useCompareStore((state) => state.toggleProduct);
  const compareItems = useCompareStore((state) => state.items);
  const isCompared = compareItems.some((i) => i.id === product.id);

  const catSlug = product.category?.slug || '';
  const isMachineOrEquipment = [
    'commercial-espresso-machines',
    'home-espresso-machines',
    'coffee-grinders',
    'coffee-accessories',
  ].includes(catSlug);

  const jenisParam =
    catSlug === 'coffee-grinders'
      ? 'grinder'
      : catSlug === 'coffee-accessories'
      ? 'tools'
      : 'espresso';

  const formatRupiah = (num: any) => {
    const val = typeof num === 'string' ? parseFloat(num) : Number(num);
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
  };

  const primaryImg = product.images?.find((img: any) => img.isPrimary)?.url || product.images?.[0]?.url;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      sku: product.sku,
      price: product.price,
      quantity: 1,
      imageUrl: primaryImg,
      brandName: product.brand?.name,
    });
  };

  const handleWhatsAppQuotation = () => {
    const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6281234567890';
    const text = `Halo Tim Brewparts, saya ingin *Request a Quotation* untuk produk:\n\n• Nama: *${product.name}*\n• Part No. / SKU: *${product.sku}*\n• Brand: ${product.brand?.name || '-'}\n• Estimasi Harga: ${formatRupiah(product.price)}\n\nMohon info ketersediaan stok, kompatibilitas mesin, dan penawaran resmi. Terima kasih.`;
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="space-y-3">
      {/* 1. Primary CTA: Request a Quotation (Brewparts Red) */}
      <button
        type="button"
        onClick={handleWhatsAppQuotation}
        className="w-full flex items-center justify-center space-x-2.5 bg-[#E1251B] hover:bg-[#C41E15] text-white py-3.5 px-5 rounded-xl text-xs sm:text-sm tracking-wider uppercase font-bold transition-all shadow-lg shadow-[#E1251B]/20 active:scale-[0.99] group"
      >
        <FileText className="w-4 h-4" />
        <span>REQUEST A QUOTATION</span>
        <div className="w-4 h-4 flex items-center justify-center group-hover:scale-110 transition-transform">
          <WhatsAppIcon className="w-4 h-4" color="#ffffff" />
        </div>
      </button>

      {/* 2. Secondary CTA: Add to Cart (Direct Purchase) */}
      <button
        type="button"
        onClick={handleAddToCart}
        className="w-full flex items-center justify-center space-x-2.5 bg-[#141517] hover:bg-zinc-800 text-white py-3.5 px-5 rounded-xl text-xs tracking-wider uppercase font-bold transition-all shadow-sm"
      >
        <ShoppingCart className="w-4 h-4" />
        <span>TAMBAH KE KERANJANG</span>
      </button>

      {/* 2B. Auto-Fill Machine Purchase Form */}
      {isMachineOrEquipment && (
        <Link
          href={`/machine?jenis=${jenisParam}&brand=${encodeURIComponent(
            product.brand?.name || ''
          )}&model=${encodeURIComponent(product.name || '')}&price=${encodeURIComponent(
            String(product.price || '')
          )}&status=${encodeURIComponent(
            product.stock > 0 ? 'Beli Unit Baru (Ready Stock)' : 'Beli Unit (Pre-Order / Indent)'
          )}&photo=${encodeURIComponent(primaryImg || '')}`}
          className="w-full flex items-center justify-center space-x-2.5 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 text-[#141517] py-3 px-5 rounded-xl text-xs tracking-wider uppercase font-bold transition-all"
        >
          <Cpu className="w-4 h-4 text-[#E1251B]" />
          <span>BELI / AJUKAN VIA FORM MACHINE</span>
        </Link>
      )}

      {/* 3. Technical Comparison */}
      <button
        type="button"
        onClick={() =>
          toggleCompare({
            id: product.id,
            name: product.name,
            slug: product.slug,
            price: product.price,
            imageUrl: primaryImg,
            brandName: product.brand?.name,
            specifications: product.specifications || {},
          })
        }
        className="w-full flex items-center justify-center space-x-2 text-zinc-600 hover:text-[#141517] border border-zinc-300 hover:border-zinc-500 bg-white rounded-xl py-2.5 text-xs tracking-wider uppercase font-semibold transition-colors"
      >
        <Scale className="w-3.5 h-3.5 text-[#E1251B]" />
        <span>{isCompared ? 'Hapus dari Komparasi' : 'Bandingkan Spesifikasi Teknis'}</span>
      </button>
    </div>
  );
}
