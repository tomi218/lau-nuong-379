"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  DISH_CATEGORIES,
  DishCategory,
  DishItem,
  GalleryPhoto,
  RESTAURANT_INFO,
} from "@/data/restaurant";
import {
  addGalleryPhoto,
  deleteDish,
  deleteGalleryPhoto,
  fetchDishes,
  fetchGallery,
  isSupabaseConfigured,
  saveDish,
  uploadImage,
} from "@/lib/store";

const ADMIN_PIN = process.env.NEXT_PUBLIC_ADMIN_PIN || "379379";

export default function AdminPage() {
  const [authorized, setAuthorized] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");

  const [activeTab, setActiveTab] = useState<"dishes" | "gallery">("dishes");
  const [dishes, setDishes] = useState<DishItem[]>([]);
  const [gallery, setGallery] = useState<GalleryPhoto[]>([]);
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  // Dish form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [dishName, setDishName] = useState("");
  const [dishCategory, setDishCategory] = useState<DishCategory>("nuong");
  const [dishPrice, setDishPrice] = useState("");
  const [dishBadge, setDishBadge] = useState("");
  const [dishDesc, setDishDesc] = useState("");
  const [dishImageUrl, setDishImageUrl] = useState("");
  const [dishAvailable, setDishAvailable] = useState(true);

  // Gallery form state
  const [galTitle, setGalTitle] = useState("");
  const [galCategory, setGalCategory] = useState<"Món ăn" | "Không gian">("Món ăn");
  const [galImageUrl, setGalImageUrl] = useState("");

  const cloudEnabled = isSupabaseConfigured();

  useEffect(() => {
    if (typeof window !== "undefined" && window.sessionStorage.getItem("ln379_admin") === "1") {
      setAuthorized(true);
    }
  }, []);

  useEffect(() => {
    if (!authorized) return;
    fetchDishes().then(setDishes);
    fetchGallery().then(setGallery);
  }, [authorized]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      setAuthorized(true);
      setPinError("");
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem("ln379_admin", "1");
      }
    } else {
      setPinError("Sai mã PIN quản trị (mặc định: 379379).");
    }
  };

  const resetDishForm = () => {
    setEditingId(null);
    setDishName("");
    setDishCategory("nuong");
    setDishPrice("");
    setDishBadge("");
    setDishDesc("");
    setDishImageUrl("");
    setDishAvailable(true);
  };

  const handleDishFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setStatusMsg("Đang nén và tải ảnh món ăn...");
    try {
      const url = await uploadImage(file);
      setDishImageUrl(url);
      setStatusMsg("Đã tải ảnh lên sẵn sàng! Bấm Lưu món ăn để cập nhật.");
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Lỗi tải ảnh.");
    } finally {
      setBusy(false);
    }
  };

  const handleSaveDish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dishName.trim() || !dishPrice.trim() || !dishImageUrl) {
      setStatusMsg("Vui lòng nhập Tên món, Giá và chọn Ảnh món ăn.");
      return;
    }
    setBusy(true);
    try {
      const item: DishItem = {
        id: editingId ?? `dish-${Date.now()}`,
        name: dishName.trim(),
        category: dishCategory,
        price: dishPrice.trim(),
        description: dishDesc.trim(),
        imageUrl: dishImageUrl,
        badge: dishBadge.trim() || undefined,
        available: dishAvailable,
      };
      const updated = await saveDish(item);
      setDishes(updated);
      resetDishForm();
      setStatusMsg("✓ Đã lưu món ăn thành công!");
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Lỗi khi lưu món.");
    } finally {
      setBusy(false);
    }
  };

  const handleEditDish = (dish: DishItem) => {
    setEditingId(dish.id);
    setDishName(dish.name);
    setDishCategory(dish.category);
    setDishPrice(dish.price);
    setDishBadge(dish.badge ?? "");
    setDishDesc(dish.description);
    setDishImageUrl(dish.imageUrl);
    setDishAvailable(dish.available);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteDish = async (id: string) => {
    if (!confirm("Bạn chắc chắn muốn xóa món này?")) return;
    setBusy(true);
    try {
      setDishes(await deleteDish(id));
      setStatusMsg("Đã xóa món ăn.");
    } finally {
      setBusy(false);
    }
  };

  const handleToggleAvailable = async (dish: DishItem) => {
    setBusy(true);
    try {
      setDishes(await saveDish({ ...dish, available: !dish.available }));
    } finally {
      setBusy(false);
    }
  };

  const handleGalleryFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setStatusMsg("Đang nén và tải ảnh thư viện...");
    try {
      const url = await uploadImage(file);
      setGalImageUrl(url);
      setStatusMsg("Đã tải ảnh xong! Nhập chú thích rồi bấm Thêm vào thư viện.");
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Lỗi tải ảnh.");
    } finally {
      setBusy(false);
    }
  };

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galTitle.trim() || !galImageUrl) {
      setStatusMsg("Vui lòng nhập chú thích và chọn ảnh.");
      return;
    }
    setBusy(true);
    try {
      const updated = await addGalleryPhoto({
        id: `gal-${Date.now()}`,
        title: galTitle.trim(),
        category: galCategory,
        imageUrl: galImageUrl,
      });
      setGallery(updated);
      setGalTitle("");
      setGalImageUrl("");
      setStatusMsg("✓ Đã thêm ảnh mới vào thư viện quán!");
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Lỗi khi thêm ảnh.");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteGallery = async (id: string) => {
    if (!confirm("Xóa ảnh này khỏi thư viện?")) return;
    setBusy(true);
    try {
      setGallery(await deleteGalleryPhoto(id));
      setStatusMsg("Đã xóa ảnh khỏi thư viện.");
    } finally {
      setBusy(false);
    }
  };

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-950 px-4">
        <div className="w-full max-w-sm rounded-3xl border border-stone-800 bg-stone-900 p-7 text-center shadow-xl">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-amber-500 text-base font-extrabold text-white">
            379
          </span>
          <h1 className="mt-4 text-xl font-bold text-white">
            Quản trị {RESTAURANT_INFO.name}
          </h1>
          <p className="mt-1 text-xs text-stone-400">
            Nhập mã PIN chủ quán để thêm món và tải ảnh lên
          </p>

          <form onSubmit={handleLogin} className="mt-5 space-y-3">
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Nhập mã PIN (mặc định: 379379)"
              className="w-full rounded-xl border border-stone-700 bg-stone-950 px-4 py-2.5 text-center text-sm tracking-widest text-white outline-none focus:border-amber-500"
            />
            {pinError && <p className="text-xs text-red-400">{pinError}</p>}
            <button
              type="submit"
              className="w-full rounded-xl bg-red-600 py-2.5 text-sm font-bold text-white transition hover:bg-red-500"
            >
              Đăng nhập Quản trị
            </button>
          </form>

          <Link
            href="/"
            className="mt-5 inline-block text-xs text-stone-400 hover:text-amber-400"
          >
            ← Quay lại trang khách hàng
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <header className="border-b border-stone-800 bg-stone-900/90">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-lg font-bold text-white">
              Quản trị Thực đơn & Ảnh — {RESTAURANT_INFO.name}
            </h1>
            <p className="text-xs text-stone-400">
              Chế độ lưu trữ:{" "}
              {cloudEnabled ? (
                <span className="font-semibold text-emerald-400">
                  ☁️ Supabase Cloud (Đồng bộ mọi thiết bị)
                </span>
              ) : (
                <span className="font-semibold text-amber-400">
                  💾 Local Preview (Lưu trên trình duyệt này — xem README để gắn Supabase 0đ)
                </span>
              )}
            </p>
          </div>

          <Link
            href="/"
            className="rounded-xl border border-stone-700 bg-stone-800 px-4 py-2 text-xs font-semibold text-white hover:border-amber-400"
          >
            ← Xem trang khách hàng
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        {statusMsg && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            {statusMsg}
          </div>
        )}

        {/* Tabs */}
        <div className="inline-flex rounded-2xl border border-stone-800 bg-stone-900 p-1 text-sm font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab("dishes")}
            className={`rounded-xl px-4 py-2 transition ${
              activeTab === "dishes"
                ? "bg-red-600 text-white"
                : "text-stone-400 hover:text-white"
            }`}
          >
            🍲 Thực đơn ({dishes.length} món)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("gallery")}
            className={`rounded-xl px-4 py-2 transition ${
              activeTab === "gallery"
                ? "bg-red-600 text-white"
                : "text-stone-400 hover:text-white"
            }`}
          >
            📸 Thư viện ảnh ({gallery.length} ảnh)
          </button>
        </div>

        {activeTab === "dishes" ? (
          <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
            {/* Add / Edit Dish Form */}
            <form
              onSubmit={handleSaveDish}
              className="h-fit space-y-4 rounded-3xl border border-stone-800 bg-stone-900 p-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-white">
                  {editingId ? "Sửa món ăn" : "Thêm món ăn mới"}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetDishForm}
                    className="text-xs text-stone-400 hover:text-white"
                  >
                    Hủy sửa
                  </button>
                )}
              </div>

              <div>
                <label className="text-xs font-medium text-stone-400">
                  Ảnh món ăn (tải từ máy tính / điện thoại)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleDishFileChange}
                  className="mt-1.5 block w-full cursor-pointer rounded-xl border border-stone-700 bg-stone-950 p-2 text-xs text-stone-300 file:mr-3 file:rounded-lg file:border-0 file:bg-red-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                />
                {dishImageUrl && (
                  <div className="mt-2 overflow-hidden rounded-xl border border-stone-700">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={dishImageUrl}
                      alt="Preview"
                      className="h-40 w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-medium text-stone-400">Tên món</label>
                <input
                  type="text"
                  value={dishName}
                  onChange={(e) => setDishName(e.target.value)}
                  placeholder="VD: Lẩu Thái Hải Sản 4 Người"
                  className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-950 px-3.5 py-2 text-sm text-white outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-stone-400">Danh mục</label>
                  <select
                    value={dishCategory}
                    onChange={(e) => setDishCategory(e.target.value as DishCategory)}
                    className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-500"
                  >
                    {DISH_CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-stone-400">Giá tiền</label>
                  <input
                    type="text"
                    value={dishPrice}
                    onChange={(e) => setDishPrice(e.target.value)}
                    placeholder="VD: 299.000đ"
                    className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-950 px-3.5 py-2 text-sm text-white outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-stone-400">
                  Nhãn nổi bật (không bắt buộc)
                </label>
                <input
                  type="text"
                  value={dishBadge}
                  onChange={(e) => setDishBadge(e.target.value)}
                  placeholder="VD: Best Seller, Món mới, Cay..."
                  className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-950 px-3.5 py-2 text-sm text-white outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-stone-400">Mô tả ngắn</label>
                <textarea
                  rows={3}
                  value={dishDesc}
                  onChange={(e) => setDishDesc(e.target.value)}
                  placeholder="Mô tả thành phần, hương vị, số người ăn..."
                  className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-950 px-3.5 py-2 text-sm text-white outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-gradient-to-r from-red-600 to-amber-600 py-2.5 text-sm font-bold text-white transition hover:brightness-110 disabled:opacity-50"
              >
                {busy
                  ? "Đang xử lý..."
                  : editingId
                    ? "Cập nhật món ăn"
                    : "+ Thêm món vào thực đơn"}
              </button>
            </form>

            {/* Dish List */}
            <div className="space-y-3">
              {dishes.map((dish) => (
                <div
                  key={dish.id}
                  className="flex flex-col gap-4 rounded-2xl border border-stone-800 bg-stone-900 p-4 sm:flex-row sm:items-center"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={dish.imageUrl}
                    alt={dish.name}
                    className="h-24 w-full rounded-xl object-cover sm:w-28"
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-white">{dish.name}</h3>
                      <span className="text-xs font-bold text-amber-400">
                        {dish.price}
                      </span>
                      {!dish.available && (
                        <span className="rounded bg-stone-800 px-2 py-0.5 text-[11px] text-stone-400">
                          Tạm hết
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-stone-400">
                      {dish.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleEditDish(dish)}
                        className="rounded-lg border border-stone-700 px-2.5 py-1 text-xs text-stone-200 hover:border-amber-400"
                      >
                        Sửa
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleAvailable(dish)}
                        className="rounded-lg border border-stone-700 px-2.5 py-1 text-xs text-stone-200 hover:border-emerald-400"
                      >
                        {dish.available ? "Đánh dấu Hết món" : "Mở bán lại"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteDish(dish.id)}
                        className="rounded-lg border border-red-900/70 px-2.5 py-1 text-xs text-red-400 hover:bg-red-950"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
            {/* Upload Gallery Form */}
            <form
              onSubmit={handleAddGallery}
              className="h-fit space-y-4 rounded-3xl border border-stone-800 bg-stone-900 p-6"
            >
              <h2 className="text-base font-bold text-white">
                Tải thêm ảnh lên Thư viện quán
              </h2>

              <div>
                <label className="text-xs font-medium text-stone-400">
                  Chọn ảnh từ máy / điện thoại
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleGalleryFileChange}
                  className="mt-1.5 block w-full cursor-pointer rounded-xl border border-stone-700 bg-stone-950 p-2 text-xs text-stone-300 file:mr-3 file:rounded-lg file:border-0 file:bg-red-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                />
                {galImageUrl && (
                  <div className="mt-2 overflow-hidden rounded-xl border border-stone-700">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={galImageUrl}
                      alt="Preview"
                      className="h-44 w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-medium text-stone-400">Phân loại</label>
                <select
                  value={galCategory}
                  onChange={(e) =>
                    setGalCategory(e.target.value as "Món ăn" | "Không gian")
                  }
                  className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-500"
                >
                  <option value="Món ăn">Món ăn</option>
                  <option value="Không gian">Không gian</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-stone-400">
                  Chú thích ảnh
                </label>
                <input
                  type="text"
                  value={galTitle}
                  onChange={(e) => setGalTitle(e.target.value)}
                  placeholder="VD: Bàn tiệc lẩu nướng cuối tuần"
                  className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-950 px-3.5 py-2 text-sm text-white outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-gradient-to-r from-red-600 to-amber-600 py-2.5 text-sm font-bold text-white transition hover:brightness-110 disabled:opacity-50"
              >
                {busy ? "Đang tải lên..." : "+ Thêm ảnh vào thư viện"}
              </button>
            </form>

            {/* Gallery Grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {gallery.map((photo) => (
                <div
                  key={photo.id}
                  className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    className="aspect-square w-full object-cover"
                  />
                  <div className="p-3">
                    <span className="text-[10px] font-bold uppercase text-amber-400">
                      {photo.category}
                    </span>
                    <p className="mt-0.5 line-clamp-2 text-xs text-stone-200">
                      {photo.title}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleDeleteGallery(photo.id)}
                      className="mt-2 text-xs text-red-400 hover:underline"
                    >
                      Xóa ảnh
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
