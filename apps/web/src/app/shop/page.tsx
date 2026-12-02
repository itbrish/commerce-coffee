import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Filter, X, Search, PackageCheck } from 'lucide-react';
import { fetchApi } from '../../lib/api';

async function getProducts(searchParams: { category?: string; brand?: string; search?: string }) {
  try {
    const query = new URLSearchParams();
    if (searchParams.category) query.append('category', searchParams.category);
    if (searchParams.brand) query.append('brand', searchParams.brand);
    if (searchParams.search) query.append('search', searchParams.search);
    query.append('limit', '50');

    const res = await fetchApi<{ success: boolean; data: any }>(`products?${query.toString()}`);
    if (Array.isArray(res.data)) {
      return { items: res.data, total: res.data.length };
    }
    if (res.data && Array.isArray(res.data.items)) {
      return { items: res.data.items, total: res.data.total || res.data.items.length };
    }
    return { items: [], total: 0 };
  } catch (err) {
    console.error('Error fetching products:', err);
    return { items: [], total: 0 };
  }
}

async function getFilters() {
  try {
    const [catRes, brandRes] = await Promise.all([
      fetchApi<{ success: boolean; data: any[] }>('categories'),
      fetchApi<{ success: boolean; data: any[] }>('brands'),
    ]);
    return {
      categories: Array.isArray(catRes.data) ? catRes.data : [],
      brands: Array.isArray(brandRes.data) ? brandRes.data : [],
    };
  } catch (err) {
    console.error('Error fetching filters:', err);
    return { categories: [], brands: [] };
  }
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: { category?: string; brand?: string; search?: string };
}) {
  const [data, filters] = await Promise.all([
    getProducts(searchParams),
    getFilters(),
  ]);

  const formatRupiah = (num: any) => {
    const val = typeof num === 'string' ? parseFloat(num) : Number(num);
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
  };

  const activeFiltersCount = [searchParams.category, searchParams.brand, searchParams.search].filter(Boolean).length;

  return (
    <div className="bg-[#F4F5F7] min-h-screen pb-16">
      {/* Industrial Dark Charcoal Catalog Banner */}
      <div className="bg-[#141517] text-white border-b border-zinc-800 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#E1251B] font-bold">
                BREWPARTS INDUSTRIAL CATALOG
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Spare Parts &amp; Espresso Equipment
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
                Menampilkan <strong className="text-white">{data.total}</strong> komponen dan unit mesin espresso. Cari berdasarkan nama part, Part Number (SKU), atau brand mesin.
              </p>
            </div>

            {/* Inline Catalog Search by Name / Part Number */}
            <form action="/shop" method="GET" className="w-full md:w-96 relative flex items-center">
              {searchParams.category && (
                <input type="hidden" name="category" value={searchParams.category} />
              )}
              {searchParams.brand && (
                <input type="hidden" name="brand" value={searchParams.brand} />
              )}
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                name="search"
                defaultValue={searchParams.search || ''}
                placeholder="Cari Part Name atau Part Number (SKU)..."
                className="w-full bg-[#1C1E22] border border-zinc-700 focus:border-[#E1251B] rounded-lg pl-10 pr-20 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-1.5 bg-[#E1251B] hover:bg-[#C41E15] text-white px-3 py-1.5 rounded text-[11px] font-bold uppercase tracking-wider transition-colors"
              >
                Cari
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
        {/* MOBILE HORIZONTAL FILTER CHIPS */}
        <div className="lg:hidden space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#141517] flex items-center space-x-1.5">
              <Filter className="w-3.5 h-3.5 text-[#E1251B]" />
              <span>Filter Kategori:</span>
            </span>
            {activeFiltersCount > 0 && (
              <Link
                href="/shop"
                className="text-[11px] text-[#E1251B] uppercase tracking-wider underline flex items-center space-x-1 font-bold"
              >
                <X className="w-3 h-3" />
                <span>Reset</span>
              </Link>
            )}
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-2 -mx-4 px-4">
            <Link
              href="/shop"
              className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                !searchParams.category
                  ? 'bg-[#141517] text-white border-[#141517]'
                  : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-500'
              }`}
            >
              Semua
            </Link>
            {filters.categories.map((c) => (
              <Link
                key={c.id}
                href={`/shop?category=${c.slug}${searchParams.brand ? `&brand=${searchParams.brand}` : ''}`}
                className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  searchParams.category === c.slug
                    ? 'bg-[#E1251B] text-white border-[#E1251B]'
                    : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-500'
                }`}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block lg:col-span-1 space-y-6">
            <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-6 shadow-2xs">
              {/* Categories */}
              <div className="space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#141517] border-b border-zinc-200 pb-2">
                  Parts by Category
                </h3>
                <div className="space-y-1.5 text-xs">
                  <Link
                    href="/shop"
                    className={`block py-1 px-2 rounded transition-colors ${!searchParams.category ? 'font-bold bg-[#E1251B]/10 text-[#E1251B]' : 'text-zinc-600 hover:text-[#141517] hover:bg-zinc-50'}`}
                  >
                    Semua Kategori
                  </Link>
                  {filters.categories.map((c) => (
                    <Link
                      key={c.id}
                      href={`/shop?category=${c.slug}${searchParams.brand ? `&brand=${searchParams.brand}` : ''}`}
                      className={`block py-1.5 px-2 rounded transition-colors ${searchParams.category === c.slug ? 'font-bold bg-[#E1251B]/10 text-[#E1251B]' : 'text-zinc-600 hover:text-[#141517] hover:bg-zinc-50'}`}
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div className="space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#141517] border-b border-zinc-200 pb-2">
                  Machine Brands
                </h3>
                <div className="space-y-1.5 text-xs">
                  {filters.brands.map((b) => (
                    <Link
                      key={b.id}
                      href={`/shop?brand=${b.slug}${searchParams.category ? `&category=${searchParams.category}` : ''}`}
                      className={`block py-1.5 px-2 rounded transition-colors ${searchParams.brand === b.slug ? 'font-bold bg-[#E1251B]/10 text-[#E1251B]' : 'text-zinc-600 hover:text-[#141517] hover:bg-zinc-50'}`}
                    >
                      {b.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Active Filter Clear */}
              {activeFiltersCount > 0 && (
                <div className="pt-2 border-t border-zinc-200">
                  <Link
                    href="/shop"
                    className="w-full flex items-center justify-center space-x-1.5 py-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-bold uppercase tracking-wider text-[#E1251B] transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Reset Semua Filter</span>
                  </Link>
                </div>
              )}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            {data.items.length === 0 ? (
              <div className="text-center py-20 space-y-4 bg-white border border-zinc-200 rounded-xl p-8">
                <p className="text-lg font-bold text-[#141517]">Tidak ada spare part atau mesin yang sesuai filter.</p>
                <p className="text-xs text-zinc-500">
                  Coba ubah kata kunci pencarian Part Number / Nama atau hubungi tim teknis kami untuk bantuan identifikasi.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <Link
                    href="/shop"
                    className="inline-block px-5 py-2.5 bg-[#141517] text-white rounded-lg text-xs font-bold uppercase tracking-wider"
                  >
                    Lihat Semua Produk
                  </Link>
                  <Link
                    href="/technical-support"
                    className="inline-block px-5 py-2.5 bg-[#E1251B] text-white rounded-lg text-xs font-bold uppercase tracking-wider"
                  >
                    Bantuan Identifikasi Part
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {data.items.map((prod) => {
                  const primaryImg =
                    prod.images?.find((img: any) => img.isPrimary)?.url ||
                    prod.images?.[0]?.url ||
                    '/images/spareparts-flatlay.jpg';
                  return (
                    <div
                      key={prod.id}
                      className="group bg-white border border-zinc-200 hover:border-[#E1251B] rounded-xl transition-all duration-200 p-4 flex flex-col justify-between shadow-2xs hover:shadow-md"
                    >
                      <div>
                        <Link
                          href={`/product/${prod.slug}`}
                          className="relative h-52 w-full bg-[#F9FAFB] rounded-lg flex items-center justify-center overflow-hidden border border-zinc-100 block mb-3.5"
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
                          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 uppercase">
                            <span className="truncate">{prod.brand?.name || 'OEM'}</span>
                            <span className="truncate text-[#E1251B] font-semibold">{prod.category?.name}</span>
                          </div>
                          <Link href={`/product/${prod.slug}`}>
                            <h3 className="text-sm font-bold text-[#141517] group-hover:text-[#E1251B] transition-colors line-clamp-2">
                              {prod.name}
                            </h3>
                          </Link>
                          <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                            {prod.shortDescription || prod.description}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3.5 mt-4 border-t border-zinc-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-zinc-400 block font-semibold">
                            {prod.stock > 0 ? (
                              <span className="inline-flex items-center space-x-1 text-emerald-700">
                                <PackageCheck className="w-3 h-3" />
                                <span>Ready ({prod.stock})</span>
                              </span>
                            ) : (
                              'By Quotation'
                            )}
                          </span>
                          <span className="font-price text-sm sm:text-base font-extrabold text-[#141517]">
                            {formatRupiah(prod.price)}
                          </span>
                        </div>

                        <Link
                          href={`/product/${prod.slug}`}
                          className="inline-flex items-center space-x-1 bg-[#141517] group-hover:bg-[#E1251B] text-white px-3 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-colors"
                        >
                          <span>Detail</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
