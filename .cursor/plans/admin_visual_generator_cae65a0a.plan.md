---
name: Admin Visual Generator
overview: Membangun sistem prompt generator visual hero yang konsisten (dark-lux-gold) dengan input subjek dari Admin UI, lalu menghasilkan dan menampilkan aset baru secara otomatis.
todos:
  - id: define-prompt-contract
    content: Tetapkan kontrak Base Prompt + Subject Injection + guardrail konsistensi brand.
    status: completed
  - id: build-admin-update-flow
    content: Rancang form admin, action generate, dan feedback status (loading/success/error).
    status: completed
  - id: implement-provider-abstraction
    content: Buat abstraction image provider agar mudah ganti Gemini/DALL-E.
    status: completed
  - id: persist-and-render-hero
    content: Simpan aset terbaru beserta metadata, lalu render di komponen hero website.
    status: completed
  - id: validation-and-hardening
    content: Tambahkan sanitasi input, fallback prompt, dan rate limiting dasar.
    status: completed
isProject: false
---

# Rencana Implementasi Sistem Update Visual

## Tujuan

Menyediakan alur admin-driven untuk mengganti hero visual website secara cepat, dengan identitas brand yang selalu konsisten (dark, gold, premium), hanya mengubah subjek/kata kunci.

## Scope

- Menstandarkan **Base Prompt** + **Subject Injection**.
- Menambahkan **Admin UI tombol `Update Visual`** dengan input keyword.
- Menambahkan **Server Action / API route** untuk memanggil model image generator.
- Menyimpan hasil gambar terbaru dan menampilkannya ke halaman website.

## Arsitektur Alur

```mermaid
flowchart TD
  adminUser[AdminUser] --> adminUI[AdminVisualPanel]
  adminUI --> subjectInput[SubjectInput]
  subjectInput --> serverAction[GenerateVisualAction]
  serverAction --> promptBuilder[PromptTemplateBuilder]
  promptBuilder --> imageProvider[ImageModelProvider]
  imageProvider --> assetStore[VisualAssetStorage]
  assetStore --> websiteHero[WebsiteHeroRenderer]
  websiteHero --> adminUser
```



## Struktur File yang Disarankan

- UI Admin input & trigger:
  - [app/admin/visual/page.tsx](app/admin/visual/page.tsx)
  - [components/admin/visual-update-form.tsx](components/admin/visual-update-form.tsx)
- Prompt builder & branding constraints:
  - [lib/ai/visual-prompt.ts](lib/ai/visual-prompt.ts)
- Integrasi provider (Gemini/DALL-E abstraction):
  - [lib/ai/image-provider.ts](lib/ai/image-provider.ts)
- Server Action untuk generate:
  - [app/admin/visual/actions.ts](app/admin/visual/actions.ts)
- Penyimpanan metadata hasil gambar:
  - [lib/visual/visual-repository.ts](lib/visual/visual-repository.ts)
- Renderer hero website:
  - [components/hero/hero-visual.tsx](components/hero/hero-visual.tsx)

## Spesifikasi Prompt (Standar Brand)

Gunakan template final berikut sebagai sumber tunggal (single source of truth):

"High-end minimalist digital illustration for a modern printing and tech company. Concept: [SUBJECT]. Style: Abstract Tech-Art with deep charcoal, obsidian black, and metallic gold accents. Use clean vector-like precision, sharp lines, and subtle 3D depth. Elements: High-tech circuitry blending with organic ink flow. Lighting: Cinematic soft glow. Technical specs: CMYK color profile optimized, ultra-high resolution 300 DPI, tailored for wide-format digital printing. Elegant, professional, and sophisticated. No text."

## Variasi Subject Berdasarkan Kategori Produksi

- Layanan Cetak:
  - "Isometric 3D render of high-end printing machines with neon gold light trails, futuristic manufacturing vibe."
- Packaging/Box:
  - "Luxurious matte black packaging mockup with gold foil stamping details, floating in a clean architectural space."
- Inovasi Digital:
  - "A holographic interface representing local SME digitalization, interconnected nodes, luxury tech aesthetic."

## Aturan Logic Admin

- Trigger: klik tombol `Update Visual`.
- Input: kata kunci baru dari admin (contoh: `Agrikultur Digital`).
- Process:
  1. Ambil base prompt brand.
  2. Sanitasi input user (trim, panjang maksimum, blokir karakter aneh).
  3. Sisipkan input ke placeholder `[SUBJECT]`.
  4. Kirim request ke provider model.
  5. Simpan URL/image buffer + metadata prompt + timestamp.
  6. Update hero visual aktif.
- Output: hero image website berubah dengan style tetap konsisten.

## Guardrail Konsistensi

- Subject boleh berubah, tetapi elemen berikut wajib statis:
  - palet warna (`#121212`, metallic gold, titanium white),
  - style (`Modern Minimalism`, `Digital Craftsmanship`),
  - quality target (`CMYK`, `300 DPI-ready`, `no text`).
- Terapkan fallback prompt jika input kosong.
- Tambahkan rate limit sederhana pada aksi generate untuk mencegah spam.

## Template Otomatis (Untuk Kode)

"Create a [USER_INPUT] illustration. Maintain a consistent brand identity: Background: Deep Charcoal #121212. Primary Accents: Metallic Gold and Titanium White. Art Style: Modern Minimalism, Digital Craftsmanship. Finish: Clean lines, no grain, ready for 300 DPI digital offset printing. Feeling: Professional, expensive, and cutting-edge technology."

## Acceptance Criteria

- Admin bisa memasukkan keyword dan klik `Update Visual` tanpa reload penuh.
- Gambar hero berubah ke hasil terbaru.
- Metadata prompt tersimpan untuk audit/re-generate.
- Gaya visual konsisten untuk subjek apa pun.
- Error provider ditangani dengan pesan yang jelas di UI.

## Uji Validasi

- Uji input normal, input kosong, input terlalu panjang.
- Uji kategori contoh: cetak, packaging, inovasi digital.
- Uji fallback saat provider timeout/error.
- Uji bahwa output selalu tanpa teks overlay dan tetap nuansa dark-lux.

