import {
  DishItem,
  GalleryPhoto,
  INITIAL_DISHES,
  INITIAL_GALLERY,
} from "@/data/restaurant";
import { compressImageFile } from "@/lib/image";

const LOCAL_DISHES_KEY = "launuong379_dishes_v1";
const LOCAL_GALLERY_KEY = "launuong379_gallery_v1";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

function supabaseHeaders(extra?: Record<string, string>): HeadersInit {
  return {
    apikey: SUPABASE_ANON_KEY ?? "",
    Authorization: `Bearer ${SUPABASE_ANON_KEY ?? ""}`,
    "Content-Type": "application/json",
    ...extra,
  };
}

function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export async function uploadImage(file: File): Promise<string> {
  const { blob, dataUrl } = await compressImageFile(file);

  if (!isSupabaseConfigured()) {
    return dataUrl;
  }

  const fileName = `upload-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const uploadUrl = `${SUPABASE_URL}/storage/v1/object/restaurant-images/${fileName}`;

  const res = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY ?? "",
      Authorization: `Bearer ${SUPABASE_ANON_KEY ?? ""}`,
      "Content-Type": "image/jpeg",
      "x-upsert": "true",
    },
    body: blob,
  });

  if (!res.ok) {
    throw new Error("Tải ảnh lên Supabase Storage thất bại. Kiểm tra lại bucket 'restaurant-images'.");
  }

  return `${SUPABASE_URL}/storage/v1/object/public/restaurant-images/${fileName}`;
}

// ==================== DISHES ====================

export async function fetchDishes(): Promise<DishItem[]> {
  if (!isSupabaseConfigured()) {
    return readLocal<DishItem[]>(LOCAL_DISHES_KEY, INITIAL_DISHES);
  }

  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/dishes?select=*&order=created_at.desc`,
      { headers: supabaseHeaders(), cache: "no-store" }
    );
    if (!res.ok) return INITIAL_DISHES;
    const rows = (await res.json()) as Array<{
      id: string;
      name: string;
      category: DishItem["category"];
      price: string;
      description: string;
      image_url: string;
      badge?: string;
      available: boolean;
      created_at?: string;
    }>;
    if (rows.length === 0) return INITIAL_DISHES;
    return rows.map((r) => ({
      id: r.id,
      name: r.name,
      category: r.category,
      price: r.price,
      description: r.description,
      imageUrl: r.image_url,
      badge: r.badge ?? undefined,
      available: r.available,
      createdAt: r.created_at,
    }));
  } catch {
    return INITIAL_DISHES;
  }
}

export async function saveDish(dish: DishItem): Promise<DishItem[]> {
  if (!isSupabaseConfigured()) {
    const current = readLocal<DishItem[]>(LOCAL_DISHES_KEY, INITIAL_DISHES);
    const exists = current.some((d) => d.id === dish.id);
    const next = exists
      ? current.map((d) => (d.id === dish.id ? dish : d))
      : [dish, ...current];
    writeLocal(LOCAL_DISHES_KEY, next);
    return next;
  }

  const payload = {
    id: dish.id,
    name: dish.name,
    category: dish.category,
    price: dish.price,
    description: dish.description,
    image_url: dish.imageUrl,
    badge: dish.badge || null,
    available: dish.available,
  };

  const res = await fetch(`${SUPABASE_URL}/rest/v1/dishes`, {
    method: "POST",
    headers: supabaseHeaders({
      Prefer: "resolution=merge-duplicates",
    }),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Không lưu được món ăn lên Supabase.");
  }

  return fetchDishes();
}

export async function deleteDish(id: string): Promise<DishItem[]> {
  if (!isSupabaseConfigured()) {
    const current = readLocal<DishItem[]>(LOCAL_DISHES_KEY, INITIAL_DISHES);
    const next = current.filter((d) => d.id !== id);
    writeLocal(LOCAL_DISHES_KEY, next);
    return next;
  }

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/dishes?id=eq.${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: supabaseHeaders(),
    }
  );
  if (!res.ok) {
    throw new Error("Không xóa được món ăn trên Supabase.");
  }
  return fetchDishes();
}

// ==================== GALLERY ====================

export async function fetchGallery(): Promise<GalleryPhoto[]> {
  if (!isSupabaseConfigured()) {
    return readLocal<GalleryPhoto[]>(LOCAL_GALLERY_KEY, INITIAL_GALLERY);
  }

  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/gallery_photos?select=*&order=created_at.desc`,
      { headers: supabaseHeaders(), cache: "no-store" }
    );
    if (!res.ok) return INITIAL_GALLERY;
    const rows = (await res.json()) as Array<{
      id: string;
      title: string;
      category: GalleryPhoto["category"];
      image_url: string;
      created_at?: string;
    }>;
    if (rows.length === 0) return INITIAL_GALLERY;
    return rows.map((r) => ({
      id: r.id,
      title: r.title,
      category: r.category,
      imageUrl: r.image_url,
      createdAt: r.created_at,
    }));
  } catch {
    return INITIAL_GALLERY;
  }
}

export async function addGalleryPhoto(photo: GalleryPhoto): Promise<GalleryPhoto[]> {
  if (!isSupabaseConfigured()) {
    const current = readLocal<GalleryPhoto[]>(LOCAL_GALLERY_KEY, INITIAL_GALLERY);
    const next = [photo, ...current];
    writeLocal(LOCAL_GALLERY_KEY, next);
    return next;
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/gallery_photos`, {
    method: "POST",
    headers: supabaseHeaders(),
    body: JSON.stringify({
      id: photo.id,
      title: photo.title,
      category: photo.category,
      image_url: photo.imageUrl,
    }),
  });
  if (!res.ok) {
    throw new Error("Không lưu được ảnh thư viện lên Supabase.");
  }
  return fetchGallery();
}

export async function deleteGalleryPhoto(id: string): Promise<GalleryPhoto[]> {
  if (!isSupabaseConfigured()) {
    const current = readLocal<GalleryPhoto[]>(LOCAL_GALLERY_KEY, INITIAL_GALLERY);
    const next = current.filter((p) => p.id !== id);
    writeLocal(LOCAL_GALLERY_KEY, next);
    return next;
  }

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/gallery_photos?id=eq.${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: supabaseHeaders(),
    }
  );
  if (!res.ok) {
    throw new Error("Không xóa được ảnh thư viện trên Supabase.");
  }
  return fetchGallery();
}
