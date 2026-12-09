# AgroLink Sabah — Pilot MVP Web App (UMS KT34302 Group 13)

Accessible, light-mode, bilingual (**Bahasa Melayu / English**) B2B fresh-produce coordination prototype for the **Ranau/Kundasang ↔ Kota Kinabalu** corridor.

## Design & Validation Alignment

- **High-Contrast Light Mode & All-Age Accessibility:** Large `≥48px` tap targets, dynamic `A- / A / A+` font scaling, stacked mobile-friendly cards, plain BM/EN labels, and one-tap **WhatsApp / Direct Call** fallbacks.
- **Farmers (Ranau/Kundasang):** Fast posting for short-cycle crops (*Kubis Bulat, Tomato, Timun, Terung, Sawi*), surplus/glut tagging (*Lebihan*), dynamic farm-gate pricing note, **Pay on Delivery (POD)** tracking, and offline/PPK-assisted listing note.
- **Commercial Buyers (Kota Kinabalu):** Built for supplier-dependent buyers (market stalls, restaurants, canteens). Displays upfront `RM/kg`, minimum order, pooled delivery estimate, and the **3% buyer transaction fee** (with **2% vs 3%** pilot comparison note) *before* ordering.
- **Logistics (Farmer-Drivers):** Focused on spare lorry capacity (`S3-02` model) with overload protection and a copyable WhatsApp load sheet (`S3-01` fallback).
- **Strict Data Integrity:** All sample listings and lorry numbers carry explicit **DEMO / ILLUSTRATIVE** labels; verified DOSM/DOA/Task 1 stats are separated from future obtainable data and pilot assumptions.

## Local Preview & Verification

Run automated unit checks:
```powershell
node --test tests/verify.mjs
```

Serve locally with Node (or any static file server) and open `http://localhost:8080`:
```powershell
npx --yes serve . -l 8080
```

## Deploy to Firebase Hosting (`techno-agriculture.web.app`)

`firebase.json` is preconfigured for static hosting from the project root:
```powershell
firebase deploy --only hosting
```
