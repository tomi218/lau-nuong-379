"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  DISH_CATEGORIES,
  DishCategory,
  DishItem,
  GalleryPhoto,
  INITIAL_DISHES,
  INITIAL_GALLERY,
  RESTAURANT_INFO,
} from "@/data/restaurant";
import { fetchDishes, fetchGallery } from "@/lib/store";

export default function HomePage() {
  const [dishes, setDishes] = useState<DishItem[]>(INITIAL_DISHES);
  const [gallery, setGallery] = useState<GalleryPhoto[]>(INITIAL_GALLERY);
  const [selectedCategory, setSelectedCategory] = useState<"all" | DishCategory>("all");
  const [galleryFilter, setGalleryFilter] = useState<"all" | "Món ăn" | "Không gian">("all");
  const [lightbox, setLightbox] = useState<{ url: string; title: string } | null>(null);

  useEffect(() => {
    fetchDishes().then(setDishes);
    fetchGallery().then(setGallery);
  }, []);

  const filteredDishes = useMemo(() => {
    if (selectedCategory === "all") return dishes;
    return dishes.filter((d) => d.category === selectedCategory);
  }, [dishes, selectedCategory]);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === "all") return gallery;
    return gallery.filter((g) => g.category === galleryFilter);
  }, [gallery, galleryFilter]);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-stone-800/80 bg-stone-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-amber-500 text-sm font-extrabold text-white shadow-md">
              379
            </span>
            <div>
              <p className="text-base font-bold leading-tight text-white">
                {RESTAURANT_INFO.name}
              </p>
              <p className="text-[11px] text-amber-400">Lẩu • Nướng Bơ • Cỗ Bàn</p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-stone-300 md:flex">
            <a href="#thuc-don" className="transition hover:text-amber-400">
              Thực đơn
            </a>
            <a href="#thu-vien-anh" className="transition hover:text-amber-400">
              Thư viện ảnh
            </a>
            <a href="#lien-he" className="transition hover:text-amber-400">
              Địa chỉ & Đặt bàn
            </a>
            <Link
              href="/admin"
              className="rounded-lg border border-stone-700 px-3 py-1.5 text-xs text-stone-300 transition hover:border-amber-500 hover:text-amber-400"
            >
              Quản trị ảnh
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="rounded-lg border border-stone-700 px-2.5 py-1.5 text-xs text-stone-300 md:hidden"
            >
              Admin
            </Link>
            <a
              href={`tel:${RESTAURANT_INFO.phonePrimaryTel}`}
              className="rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-red-500 sm:text-sm"
            >
              📞 {RESTAURANT_INFO.phonePrimary}
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-stone-800">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/nuong-bo-thap-cam.jpg"
            alt="Lẩu Nướng 379"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/75 to-stone-950/40" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-300">
            🔥 Mở cửa mỗi ngày: {RESTAURANT_INFO.hours}
          </span>

          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {RESTAURANT_INFO.name}
            <span className="mt-1 block text-xl font-semibold text-amber-400 sm:text-2xl">
              Đậm vị Nướng Bơ & Than Hoa • Hải Sản Tươi Nhúng Lẩu
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-300 sm:text-base">
            Phục vụ lẩu nướng nóng hổi tại bàn, nguyên liệu tươi mới mỗi ngày,
            không gian thoáng rộng thích hợp tụ tập bạn bè, gia đình và nhận đặt
            cỗ bàn liên hoan tại {RESTAURANT_INFO.address}.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#thuc-don"
              className="rounded-xl bg-gradient-to-r from-red-600 to-amber-600 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
            >
              Xem Thực Đơn Món Ăn →
            </a>
            <a
              href={`tel:${RESTAURANT_INFO.phonePrimaryTel}`}
              className="rounded-xl border border-stone-600 bg-stone-900/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-amber-400"
            >
              📞 Gọi đặt bàn ngay
            </a>
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-stone-700 bg-stone-900/60 px-5 py-3 text-sm font-semibold text-stone-200 transition hover:border-amber-400"
            >
              📍 Chỉ đường Google Maps
            </a>
          </div>

          {/* Highlights */}
          <div className="mt-10 grid max-w-3xl grid-cols-3 gap-3 sm:gap-5">
            <div className="rounded-2xl border border-stone-800 bg-stone-900/75 p-4 backdrop-blur">
              <p className="text-lg font-extrabold text-amber-400 sm:text-xl">100%</p>
              <p className="mt-0.5 text-xs text-stone-300">Thịt & hải sản tươi mỗi ngày</p>
            </div>
            <div className="rounded-2xl border border-stone-800 bg-stone-900/75 p-4 backdrop-blur">
              <p className="text-lg font-extrabold text-amber-400 sm:text-xl">Lẩu – Nướng</p>
              <p className="mt-0.5 text-xs text-stone-300">Nướng bơ, than hoa & lẩu thái</p>
            </div>
            <div className="rounded-2xl border border-stone-800 bg-stone-900/75 p-4 backdrop-blur">
              <p className="text-lg font-extrabold text-amber-400 sm:text-xl">Cỗ Bàn</p>
              <p className="mt-0.5 text-xs text-stone-300">Nhận đặt tiệc & ship tận nơi</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="thuc-don" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Thực đơn nổi bật
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
              Món ngon tại {RESTAURANT_INFO.name}
            </h2>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2">
            {DISH_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  selectedCategory === cat.id
                    ? "bg-red-600 text-white"
                    : "border border-stone-700 bg-stone-900 text-stone-300 hover:border-amber-500"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDishes.map((dish) => (
            <article
              key={dish.id}
              className="group overflow-hidden rounded-3xl border border-stone-800 bg-stone-900/80 transition hover:border-amber-500/60"
            >
              <div
                onClick={() => setLightbox({ url: dish.imageUrl, title: dish.name })}
                className="relative aspect-[4/3] cursor-pointer overflow-hidden bg-stone-800"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dish.imageUrl}
                  alt={dish.name}
                  className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                    !dish.available ? "opacity-45 grayscale" : ""
                  }`}
                />
                {dish.badge && dish.available && (
                  <span className="absolute left-3 top-3 rounded-full bg-red-600/95 px-3 py-1 text-xs font-bold text-white shadow">
                    {dish.badge}
                  </span>
                )}
                {!dish.available && (
                  <span className="absolute left-3 top-3 rounded-full bg-stone-950/90 px-3 py-1 text-xs font-bold text-stone-300">
                    Tạm hết món
                  </span>
                )}
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold text-white">{dish.name}</h3>
                  <span className="shrink-0 rounded-lg bg-amber-500/15 px-2.5 py-1 text-sm font-extrabold text-amber-400">
                    {dish.price}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section
        id="thu-vien-anh"
        className="border-t border-stone-800/80 bg-stone-900/40 py-14"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Hình ảnh thực tế
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                Thư viện ảnh món ăn & không gian quán
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(["all", "Món ăn", "Không gian"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setGalleryFilter(tab)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    galleryFilter === tab
                      ? "bg-amber-500 text-stone-950"
                      : "border border-stone-700 bg-stone-900 text-stone-300 hover:border-amber-500"
                  }`}
                >
                  {tab === "all" ? `Tất cả (${gallery.length})` : tab}
                </button>
              ))}
              <Link
                href="/admin"
                className="rounded-full border border-red-500/60 bg-red-600/15 px-3.5 py-1.5 text-xs font-semibold text-red-300 transition hover:bg-red-600 hover:text-white"
              >
                + Tải thêm ảnh
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4">
            {filteredGallery.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setLightbox({ url: photo.imageUrl, title: photo.title })}
                className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border border-stone-800 bg-stone-900"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3">
                  <p className="line-clamp-2 text-xs font-medium text-white">
                    {photo.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Map Section */}
      <section id="lien-he" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-stone-800 bg-stone-900/80 p-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Liên hệ & Đặt bàn
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-white">
                Ghé {RESTAURANT_INFO.name} ngay hôm nay
              </h2>

              <ul className="mt-6 space-y-4 text-sm text-stone-300">
                <li className="flex items-start gap-3">
                  <span className="text-lg">📍</span>
                  <div>
                    <p className="font-semibold text-white">Địa chỉ</p>
                    <p>{RESTAURANT_INFO.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-lg">⏰</span>
                  <div>
                    <p className="font-semibold text-white">Giờ mở cửa</p>
                    <p>{RESTAURANT_INFO.hours}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-lg">📞</span>
                  <div>
                    <p className="font-semibold text-white">Hotline đặt bàn / đặt cỗ</p>
                    <p className="mt-0.5 flex flex-wrap gap-3">
                      <a
                        href={`tel:${RESTAURANT_INFO.phonePrimaryTel}`}
                        className="font-bold text-amber-400 hover:underline"
                      >
                        {RESTAURANT_INFO.phonePrimary}
                      </a>
                      <span>•</span>
                      <a
                        href={`tel:${RESTAURANT_INFO.phoneSecondaryTel}`}
                        className="font-bold text-amber-400 hover:underline"
                      >
                        {RESTAURANT_INFO.phoneSecondary}
                      </a>
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`tel:${RESTAURANT_INFO.phonePrimaryTel}`}
                className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-500"
              >
                📞 Gọi đặt bàn
              </a>
              <a
                href={RESTAURANT_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-stone-700 bg-stone-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-blue-400"
              >
                Facebook Quán →
              </a>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-stone-700 bg-stone-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-amber-400"
              >
                Mở Google Maps
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-stone-800 bg-stone-900 min-h-[320px]">
            <iframe
              title="Bản đồ Lẩu Nướng 379"
              src={RESTAURANT_INFO.mapsEmbedUrl}
              className="h-full min-h-[320px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-800 py-6 text-center text-xs text-stone-500">
        © 2026 {RESTAURANT_INFO.name} — {RESTAURANT_INFO.address}
      </footer>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-stone-700 bg-stone-950"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-sm font-bold text-white hover:bg-red-600"
            >
              ✕
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightbox.url}
              alt={lightbox.title}
              className="max-h-[80vh] w-auto object-contain"
            />
            <p className="p-3 text-center text-sm font-medium text-stone-200">
              {lightbox.title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
