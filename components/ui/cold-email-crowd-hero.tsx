"use client";

/* SORA proactive academic hero: students walk past, a class or deadline trigger
   pops over one student, a cron reminder or AI morning brief is composed, an alert
   flies along an arc, and the student stays on track. */
import { useEffect, useRef, useState } from "react";
import { animate, stagger } from "motion";
import { Check, Eye, EyeOff, Sparkles, X } from "lucide-react";

/* Open Peeps (CC0) crowd, served from a public bucket */
const ASSET = (id: string) => `https://wbarljqnwyapytycfglm.supabase.co/storage/v1/object/public/canvas_assets/c5b084d7-d978-4942-8775-19c92226e9c1/${id}.svg`;
const PEEPS = [
  ...["9df39fca-20db-4273-bf7e-488d04a13321", "3c8ee64a-67b3-4a2c-84d5-c665c725e7c5", "3ccafa92-f479-4885-a6fb-0af92993b7f6", "735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0", "3f775475-8920-4f55-b7c1-16bf192a0b1f", "b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca", "4bd0452d-b321-4488-b57a-0c52dc73ceb1", "5d3553c5-a46f-4238-bcb5-02ff60b0f907", "6669baf9-e6d8-476b-abd4-e3d52517aee8", "2a2fffcb-9e4e-4610-a2ec-c2c334e29001", "742a5c0b-c77f-4ab3-96eb-dbca387f5ff8", "da0b3073-d6fd-46d2-a1f6-747fbfedf2b1", "d9738cd5-9685-47c4-9eab-e004c4d83776", "706557e0-8408-4b07-bcab-2968cf4c493e", "45a054f3-181d-4746-983d-12be5078e2f0", "6a165ed6-e6e5-4695-9aff-bd2cd51c4b1e", "c5d7e55b-3899-4297-8632-a5f6a186ac05"].map(ASSET),
  "/peeps/peep-2.svg",
  "/peeps/peep-8.svg",
  "/peeps/peep-10.svg",
];

function SoraMark({ size = 26, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="24" height="24" rx="7" stroke={color} strokeWidth="2.2" />
      <path d="M9.5 17.5C9.5 19.2 11.4 20.2 14 20.2C16.8 20.2 18.5 18.9 18.5 16.9C18.5 14.9 16.8 14.1 14 13.5C11.2 12.9 9.5 12.1 9.5 10.1C9.5 8.1 11.2 6.8 14 6.8C16.4 6.8 18.2 7.8 18.3 9.4" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export type Reach = { tag: string; tc: "caution" | "route" | "plain"; signal: string; lab: string; line: string; rtag: string; rc: "caution" | "route" | "plain"; reply: string };

export type Lang = "en" | "id";

const DATA_BY_LANG: Record<Lang, Reach[]> = {
  en: [
    { tag: "Due Tonight", tc: "caution", signal: "Calculus Problem Set 4 due at 23:59", lab: "Cron · Reminder", line: "Assigned last week — 6h left to submit", rtag: "On Track", rc: "route", reply: "Submitted early — evening is free!" },
    { tag: "Class · 15m", tc: "route", signal: "Analisis Log Sumur starts at 08:00", lab: "AI · Briefing", line: "Good morning: 1 class today, then Lab Report", rtag: "Ready", rc: "route", reply: "Got the morning brief, heading to class." },
    { tag: "BYOK · AI", tc: "plain", signal: "3 tasks & 2 lectures synced today", lab: "SORA · Summary", line: "After 11:00 class, tackle tasks A, B, and C", rtag: "Focused", rc: "route", reply: "Clear priority list — zero guesswork." },
    { tag: "Class · 1h", tc: "caution", signal: "Data Structures quiz & tutorial at 13:00", lab: "Cron · Alert", line: "1 hour before class — review Week 5 notes", rtag: "Prepared", rc: "route", reply: "Reviewed notes before walking in." },
  ],
  id: [
    { tag: "Tenggat Malam", tc: "caution", signal: "Tugas Kalkulus 4 dikumpul pukul 23:59", lab: "Cron · Pengingat", line: "Diberikan minggu lalu — sisa 6 jam lagi", rtag: "Terkendali", rc: "route", reply: "Sudah kumpul lebih awal — malam bebas!" },
    { tag: "Kelas · 15m", tc: "route", signal: "Analisis Log Sumur mulai pukul 08:00", lab: "AI · Ringkasan", line: "Selamat pagi: 1 kelas hari ini, lalu Laporan Lab", rtag: "Siap", rc: "route", reply: "Ringkasan pagi diterima, siap berangkat." },
    { tag: "BYOK · AI", tc: "plain", signal: "3 tugas & 2 jadwal kuliah tersinkron", lab: "SORA · Ringkas", line: "Setelah kelas 11:00, kerjakan tugas A, B, dan C", rtag: "Fokus", rc: "route", reply: "Prioritas jelas — tidak bingung lagi." },
    { tag: "Kelas · 1j", tc: "caution", signal: "Kuis & tutorial Struktur Data pukul 13:00", lab: "Cron · Notifikasi", line: "1 jam sebelum kelas — baca ulang catatan Bab 5", rtag: "Siap", rc: "route", reply: "Sudah baca catatan sebelum masuk kelas." },
  ],
};

const DEFAULT_DATA: Reach[] = DATA_BY_LANG.en;

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..600;1,8..60,400..600&display=swap');
.rch{--base:#f5f9f4;--c1:#b5d98c;--c2:#8cc5a6;--c3:#c6e4f1;--c4:#eef5e2;--ac:46,125,91;--route2:#256b4c;--tint:#e6f1eb;--rline:#cfe4d8;--route:rgb(var(--ac));--panel:#fff;--ink:#37352f;--ink2:#504e49;--muted:#6b6a65}
.rch[data-accent="blue"]{--base:#E5F0FA;--c1:#D1E8FC;--c2:#BDE0FE;--c3:#A2D2FF;--c4:#8FC9FF;--ac:29,111,184;--route2:#165996;--tint:#E5F0FA;--rline:#BDE0FE}
.rch[data-accent="blue"] .tg.route{color:#165996;background:#D1E8FC}
.rch,.rch *{box-sizing:border-box}
.rch{position:relative;width:100%;height:100vh;min-height:900px;overflow:hidden;background:var(--base);color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.rch a{color:inherit;text-decoration:none}
.rch .bg{position:absolute;inset:0;overflow:hidden;background:var(--base)}
.rch .bg i{position:absolute;border-radius:50%;filter:blur(80px);opacity:.18;will-change:transform}
.rch .b1{left:-14%;top:48%;width:58%;height:84%;background:var(--c1);animation:rch-d1 24s ease-in-out infinite alternate}
.rch .b2{left:24%;top:58%;width:54%;height:76%;background:var(--c2);animation:rch-d2 28s ease-in-out infinite alternate}
.rch .b3{right:-16%;top:42%;width:56%;height:88%;background:var(--c3);animation:rch-d3 26s ease-in-out infinite alternate}
.rch .b4{left:52%;top:52%;width:26%;height:36%;background:var(--c4);animation:rch-d2 20s ease-in-out infinite alternate-reverse}
.rch .dome{position:absolute;left:-28%;right:-28%;top:-52%;height:112%;border-radius:50%;background:radial-gradient(closest-side,#fff 64%,rgba(255,255,255,.86) 78%,rgba(255,255,255,0) 100%)}
.rch .grain{position:absolute;inset:0;width:100%;height:100%;opacity:.06}
@keyframes rch-d1{to{transform:translate(9%,-7%) scale(1.08)}}
@keyframes rch-d2{to{transform:translate(-8%,-5%) scale(1.1)}}
@keyframes rch-d3{to{transform:translate(-7%,6%) scale(1.06)}}
.rch .fx{position:absolute;z-index:3;left:0;top:0;width:100%;height:100%;pointer-events:none}
.rch .nav{position:absolute;z-index:10;top:0;left:0;right:0;height:72px}
.rch .nav .in{max-width:1240px;height:100%;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between}
.rch .brand{display:inline-flex;align-items:center;gap:8px;font-size:21px;font-weight:700;letter-spacing:-.02em}
.rch .brand img{width:25px;height:28px;display:block}
.rch .links{display:flex;gap:34px;font-size:14.5px;color:var(--ink2)}
.rch .links a{opacity:.8;transition:opacity .2s}
.rch .links a:hover{opacity:1}
.rch .acts{display:flex;align-items:center;gap:6px}
.rch .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:40px;padding:0 16px;border-radius:10px;border:1px solid rgba(55,53,47,.1);background:rgba(255,255,255,.72);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:var(--ink);font-size:14.5px;font-weight:500;transition:background .2s,transform .35s cubic-bezier(.3,1.6,.5,1),box-shadow .3s}
.rch .btn:hover{background:#fff}
.rch .btn.ghost{border-color:transparent;background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none}
.rch .btn.pri{border-color:transparent;background:var(--route);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 10px 24px -10px rgba(var(--ac),.75)}
.rch .btn.pri:hover{background:var(--route2);transform:translateY(-1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 16px 30px -10px rgba(var(--ac),.8)}
.rch .hero{position:absolute;z-index:6;left:0;right:0;top:92px;text-align:center}
.rch .kick{display:inline-flex;align-items:center;gap:10px;font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--ink2)}
.rch .kick i{width:6px;height:6px;border-radius:50%;background:var(--route);box-shadow:0 0 0 4px rgba(var(--ac),.16)}
.rch h1{margin:18px 0 0;font-family:"Source Serif 4",ui-serif,Georgia,serif;font-size:88px;line-height:1.05;letter-spacing:-2.6px;font-weight:400}
.rch h1 .w{display:inline-block}
.rch h1 em{font-style:italic;color:var(--route)}
.rch .ph{position:relative;white-space:nowrap}
.rch .ph::after{content:"";position:absolute;z-index:-1;left:-.04em;right:-.04em;bottom:.09em;height:.3em;border-radius:.08em;background:var(--rline);transform:scaleX(0);transform-origin:0 50%;opacity:0}
.rch .ph.hit::after{animation:rch-mark 1.8s cubic-bezier(.5,0,.2,1)}
.rch .ph.lit::after{transform:none;opacity:1}
@keyframes rch-mark{0%{transform:scaleX(0);opacity:1}28%{transform:scaleX(1);opacity:1}76%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}
.rch .lead{max-width:900px;margin:22px auto 0;font-size:18px;line-height:1.6;color:var(--muted)}
.rch .ctas{display:flex;justify-content:center;gap:10px;margin-top:26px}
.rch .ctas .btn{height:48px;padding:0 22px;border-radius:12px;font-size:15.5px;font-weight:600}
.rch .beacon{position:absolute;z-index:5;left:50%;top:414px;width:60px;height:60px;margin-left:-30px}
.rch .btile{width:100%;height:100%;border-radius:18px;background:var(--route);display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 0 0 6px rgba(255,255,255,.6),0 0 0 7px rgba(var(--ac),.16),0 18px 34px -12px rgba(var(--ac),.75)}
.rch .btile img{width:27px;height:31px;display:block}
.rch .compose{position:absolute;z-index:5;left:50%;top:488px;pointer-events:none}
.rch .cen{position:absolute;left:0;top:0;transform:translateX(-50%);width:max-content}
.rch .cbox{display:flex;align-items:center;gap:8px;height:30px;padding:0 13px 0 5px;border-radius:999px;background:rgba(255,255,255,.92);border:1px solid rgba(55,53,47,.08);box-shadow:0 14px 30px -14px rgba(30,40,35,.4);font-size:13px;white-space:nowrap;transform:scale(0);transform-origin:50% 0}
.rch .cbox .lab{height:20px;padding:0 8px;border-radius:999px;background:var(--tint);color:var(--route2);font:500 11px/20px "JetBrains Mono",ui-monospace,monospace}
.rch .caret{width:1.5px;height:14px;margin-left:-6px;background:var(--route);animation:rch-blink 1s steps(1) infinite}
@keyframes rch-blink{50%{opacity:0}}
.rch .crowd{position:absolute;z-index:2;left:0;right:0;top:540px;height:360px;pointer-events:none}
.rch .pw{position:absolute;left:0}
.rch .pe{width:100%;height:100%;will-change:transform;transform-origin:50% 88%}
.rch .hp{position:relative;width:100%;height:100%}
.rch .pw img{display:block;width:100%;height:100%;transition:filter .45s,transform .5s cubic-bezier(.3,1.6,.5,1)}
.rch .ok{position:absolute;left:64%;top:8%;width:24px;height:24px;border-radius:50%;background:var(--route);box-shadow:0 0 0 2.5px #fff,0 6px 12px -4px rgba(var(--ac),.6);display:grid;place-items:center;transform:scale(0);transition:transform .45s cubic-bezier(.3,1.7,.5,1)}
.rch .ok svg{width:13px;height:13px}
.rch .pw.done .ok{transform:scale(1)}
.rch .tip{position:absolute;z-index:4;left:0;top:0;pointer-events:none;will-change:transform}
.rch .tip .cen{top:auto;bottom:0}
.rch .tbox{position:relative;display:flex;align-items:center;gap:8px;height:36px;padding:0 13px 0 7px;border-radius:12px;background:var(--panel);border:1px solid rgba(55,53,47,.08);box-shadow:0 18px 40px -16px rgba(30,40,35,.42),0 2px 6px -2px rgba(30,40,35,.12);font-size:13px;font-weight:600;white-space:nowrap;transform:scale(0);transform-origin:50% 100%}
.rch .tbox::after{content:"";position:absolute;left:50%;bottom:-5px;width:9px;height:9px;margin-left:-5px;background:var(--panel);border-right:1px solid rgba(55,53,47,.08);border-bottom:1px solid rgba(55,53,47,.08);transform:rotate(45deg)}
.rch .tbox.reply{font-weight:500}
.rch .tg{display:inline-flex;align-items:center;height:22px;padding:0 7px;border-radius:6px;font-size:12px;font-weight:500}
.rch .tg.caution{color:#7a5a12;background:#fbf3db}
.rch .tg.route{color:rgb(28,107,58);background:rgb(219,237,219)}
.rch .tg.plain{color:rgb(75,74,71);background:rgb(239,239,237)}
@media (prefers-reduced-motion:reduce){.rch *{animation:none!important;transition:none!important}}
.rch button.btn,.rch button.nav-link,.rch button.brand-btn{cursor:pointer;font-family:inherit}
.rch button.nav-link{background:none;border:none;padding:0;color:inherit;font-size:14.5px;opacity:.8;transition:opacity .2s,color .2s}
.rch button.nav-link:hover,.rch button.nav-link.active{opacity:1;color:var(--route)}
.rch button.brand-btn{background:none;border:none;padding:0;color:inherit}
.rch-backdrop{position:fixed;inset:0;z-index:50;display:grid;place-items:center;padding:20px;background:rgba(15,23,18,.42);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.rch-modal{position:relative;width:100%;max-width:420px;border-radius:16px;background:#fff;border:1px solid #e4e4e7;box-shadow:0 24px 60px -16px rgba(15,23,18,.28);padding:28px;color:#09090b;font-family:Inter,ui-sans-serif,system-ui,sans-serif}
.rch-modal.wide{max-width:520px}
.rch-close{position:absolute;top:16px;right:16px;width:32px;height:32px;border-radius:8px;border:1px solid transparent;background:transparent;color:#71717a;display:grid;place-items:center;cursor:pointer;transition:background .15s,color .15s}
.rch-close:hover{background:#f4f4f5;color:#09090b}
.rch-tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:10px;background:#f4f4f5;margin:18px 0}
.rch-tab{height:34px;border-radius:7px;border:none;background:transparent;font-size:13px;font-weight:500;color:#52525b;cursor:pointer;transition:background .15s,color .15s,box-shadow .15s}
.rch-tab.active{background:#fff;color:#09090b;font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.rch-oauth{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.rch-obtn{height:40px;border-radius:10px;border:1px solid #e4e4e7;background:#fff;color:#09090b;font-size:13px;font-weight:500;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:background .15s,border-color .15s}
.rch-obtn:hover{background:#fafafa;border-color:#d4d4d8}
.rch-div{display:flex;align-items:center;gap:12px;margin:16px 0;color:#71717a;font-size:12px}
.rch-div::before,.rch-div::after{content:"";flex:1;height:1px;background:#e4e4e7}
.rch-field{display:flex;flex-direction:column;gap:6px;margin-bottom:14px}
.rch-field label{font-size:13px;font-weight:500;color:#09090b;display:flex;justify-content:space-between;align-items:center}
.rch-linkbtn{background:none;border:none;padding:0;color:var(--route2);font-size:12px;font-weight:500;cursor:pointer}
.rch-linkbtn:hover{text-decoration:underline}
.rch-inputwrap{position:relative;display:flex;align-items:center}
.rch-input{width:100%;height:42px;border-radius:10px;border:1px solid #e4e4e7;padding:0 12px;font-size:14px;color:#09090b;outline:none;transition:border-color .15s,box-shadow .15s}
.rch-input:focus{border-color:var(--route);box-shadow:0 0 0 3px rgba(var(--ac),.14)}
.rch-eye{position:absolute;right:10px;background:none;border:none;color:#71717a;cursor:pointer;display:grid;place-items:center;padding:4px}
.rch-submit{width:100%;height:42px;border-radius:10px;border:none;background:#09090b;color:#fff;font-size:14px;font-weight:600;cursor:pointer;margin-top:4px;transition:background .15s,transform .15s}
.rch-submit:hover{background:#18181b}
.rch-err{font-size:12px;color:#dc2626;margin:-6px 0 10px}
.rch-lang{display:inline-flex;align-items:center;padding:3px;border-radius:10px;border:1px solid rgba(55,53,47,.1);background:rgba(255,255,255,.72);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);gap:2px}
.rch-lang button{height:32px;padding:0 10px;border-radius:7px;border:none;background:transparent;font-size:12.5px;font-weight:600;color:var(--ink2);cursor:pointer;transition:background .15s,color .15s}
.rch-lang button.active{background:var(--route);color:#fff}
`;

export type NavSection = "Schedule Sync" | "Reminders" | "AI Briefing" | "BYOK" | "About";

const NAV_ITEMS: NavSection[] = ["Schedule Sync", "Reminders", "AI Briefing", "BYOK", "About"];

const NAV_DETAILS_BY_LANG: Record<Lang, Record<NavSection, { label: string; title: string; badge: string; summary: string; points: string[] }>> = {
  en: {
    "Schedule Sync": {
      label: "Schedule Sync",
      title: "Unified campus schedule & deadlines",
      badge: "One workspace",
      summary: "Bring scattered class timetables and assignment portals (academic systems & LMS) into a single daily timeline.",
      points: ["Classes and assignment due dates in one view", "Built for students across Indonesian universities", "No more switching tabs to check what is due today"],
    },
    Reminders: {
      label: "Reminders",
      title: "Proactive cron-worker notifications",
      badge: "Beat procrastination",
      summary: "Get timely alerts directly on your device before classes start or when an assignment is due tonight.",
      points: ["Due-today nudges for unfinished assignments", "Flexible class alerts: 15m, 30m, 1h, or 2h prior", "Designed to cut last-minute cramming"],
    },
    "AI Briefing": {
      label: "AI Briefing",
      title: "Morning summary tailored to your day",
      badge: "Actionable priorities",
      summary: "Every morning, SORA turns your synced classes and deadlines into a short, readable action plan.",
      points: ["Lists today's classes and exact times", "Suggests what tasks to tackle after class", "Keeps your daily workload clear at a glance"],
    },
    BYOK: {
      label: "BYOK",
      title: "Bring Your Own Key (BYOK)",
      badge: "Privacy-first AI",
      summary: "Connect your own AI API key so you stay in full control of your data, usage, and model choice.",
      points: ["Zero AI markup — use your own API key", "Works with your preferred language model", "Schedules and summaries stay student-controlled"],
    },
    About: {
      label: "About",
      title: "About Team SORA",
      badge: "GDGOC IPB · Reference: Karsa",
      summary: "SORA is an anti-procrastination academic companion built to help students manage time and priorities effortlessly.",
      points: ["Addresses student procrastination & time management", "Inspired by the Karsa unified academic workflow prototype", "Built by Team SORA for global & Indonesian students"],
    },
  },
  id: {
    "Schedule Sync": {
      label: "Sinkronisasi",
      title: "Jadwal kuliah & tenggat dalam satu tempat",
      badge: "Satu workspace",
      summary: "Menyatukan jadwal kelas dan portal tugas yang tersebar (sistem akademik & LMS kampus) ke dalam satu linimasa harian.",
      points: ["Jadwal kelas dan tenggat tugas dalam satu tampilan", "Dirancang untuk mahasiswa di berbagai kampus Indonesia", "Tidak perlu bolak-balik tab untuk cek tugas hari ini"],
    },
    Reminders: {
      label: "Pengingat",
      title: "Notifikasi proaktif berbasis cron worker",
      badge: "Anti-prokrastinasi",
      summary: "Dapatkan pengingat langsung ke perangkat sebelum kelas dimulai atau saat ada tugas yang jatuh tempo malam ini.",
      points: ["Pengingat otomatis untuk tugas yang jatuh tempo hari ini", "Pilihan jeda kelas fleksibel: 15m, 30m, 1j, atau 2j", "Membantu mengurangi kebiasaan sistem kebut semalam"],
    },
    "AI Briefing": {
      label: "Ringkasan AI",
      title: "Ringkasan pagi sesuai jadwal harimu",
      badge: "Prioritas jelas",
      summary: "Setiap pagi, SORA merangkum jadwal kelas dan tenggat tugasmu menjadi rencana aksi singkat yang mudah dibaca.",
      points: ["Menampilkan daftar kelas dan jamnya hari ini", "Menyarankan urutan tugas yang bisa dikerjakan setelah kelas", "Membuat beban harian terasa terstruktur dalam sekali lihat"],
    },
    BYOK: {
      label: "BYOK",
      title: "Bring Your Own Key (BYOK)",
      badge: "Privasi terjaga",
      summary: "Hubungkan kunci API AI milikmu sendiri agar kamu memegang kendali penuh atas data, penggunaan, dan pilihan model.",
      points: ["Tanpa biaya tambahan — pakai API key sendiri", "Mendukung model bahasa pilihanmu", "Jadwal dan ringkasan tetap berada di kendali mahasiswa"],
    },
    About: {
      label: "Tentang",
      title: "Tentang Tim SORA",
      badge: "GDGOC IPB · Referensi: Karsa",
      summary: "SORA adalah pendamping akademik anti-prokrastinasi untuk membantu mahasiswa mengatur waktu dan prioritas dengan ringan.",
      points: ["Menjawab masalah prokrastinasi & manajemen waktu mahasiswa", "Terinspirasi dari prototipe alur akademik terpadu Karsa", "Dikembangkan oleh Tim SORA untuk mahasiswa Indonesia & global"],
    },
  },
};

const COPY: Record<Lang, {
  kick: string;
  h1a: string; h1b: string; h1c: string; h1d: string; h1e: string;
  lead: (brand: string) => string;
  signIn: string; signUp: string;
  welcomeBack: string; createAccount: string;
  signInSub: (brand: string) => string; createSub: (brand: string) => string;
  tabSignIn: string; tabCreate: string; orEmail: string;
  fullName: string; emailLabel: string; passwordLabel: string;
  forgot: string; forgotSent: string; terms: string;
  submitSignIn: string; submitCreate: string; getStartedWith: string;
}> = {
  en: {
    kick: "Anti-procrastination · Academic sync",
    h1a: "Stay", h1b: "ahead", h1c: "of", h1d: "every", h1e: "deadline.",
    lead: (brand) => `${brand} unifies your campus schedules and assignment deadlines, sends proactive reminders before class or due dates, and writes an AI morning briefing using your own API key.`,
    signIn: "Sign in", signUp: "Sign up",
    welcomeBack: "Welcome back", createAccount: "Create your account",
    signInSub: (brand) => `Sign in to your ${brand} workspace`,
    createSub: (brand) => `Create your ${brand} student workspace`,
    tabSignIn: "Sign In", tabCreate: "Create Account", orEmail: "or continue with email",
    fullName: "Full name", emailLabel: "Email address", passwordLabel: "Password",
    forgot: "Forgot password?", forgotSent: "Reset link sent!",
    terms: "I agree to the Terms of Service and Privacy Policy",
    submitSignIn: "Sign In", submitCreate: "Create Account", getStartedWith: "Get started with",
  },
  id: {
    kick: "Anti-prokrastinasi · Sinkronisasi akademik",
    h1a: "Selangkah", h1b: "lebih", h1c: "maju", h1d: "dari", h1e: "tenggat.",
    lead: (brand) => `${brand} menyatukan jadwal kuliah dan tenggat tugasmu, mengirim pengingat proaktif sebelum kelas atau batas waktu, dan merangkum agenda harianmu dengan AI memakai API key sendiri.`,
    signIn: "Masuk", signUp: "Daftar",
    welcomeBack: "Selamat datang kembali", createAccount: "Buat akun baru",
    signInSub: (brand) => `Masuk ke workspace ${brand} kamu`,
    createSub: (brand) => `Buat workspace mahasiswa ${brand} kamu`,
    tabSignIn: "Masuk", tabCreate: "Buat Akun", orEmail: "atau lanjutkan dengan email",
    fullName: "Nama lengkap", emailLabel: "Alamat email", passwordLabel: "Kata sandi",
    forgot: "Lupa kata sandi?", forgotSent: "Tautan reset terkirim!",
    terms: "Saya menyetujui Ketentuan Layanan dan Kebijakan Privasi",
    submitSignIn: "Masuk", submitCreate: "Buat Akun", getStartedWith: "Mulai dengan",
  },
};

export interface ColdEmailCrowdHeroProps {
  brand?: string;
  data?: Reach[];
  lang?: Lang;
  accent?: "green" | "blue";
  onLangChange?: (lang: Lang) => void;
  className?: string;
  onSignIn?: (email: string) => void;
  onStartFree?: (email: string, name?: string) => void;
  onSeeHowItWorks?: () => void;
  onNavigate?: (section: NavSection) => void;
}

export function ColdEmailCrowdHero({
  brand = "SORA",
  data,
  lang: controlledLang,
  accent = "green",
  onLangChange,
  className = "",
  onSignIn,
  onStartFree,
  onSeeHowItWorks,
  onNavigate,
}: ColdEmailCrowdHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [internalLang, setInternalLang] = useState<Lang>("en");
  const lang = controlledLang ?? internalLang;
  const setLang = (next: Lang) => {
    setInternalLang(next);
    onLangChange?.(next);
  };
  const activeData = data ?? DATA_BY_LANG[lang];
  const t = COPY[lang];
  const navDetails = NAV_DETAILS_BY_LANG[lang];
  const [authModal, setAuthModal] = useState<"login" | "register" | null>(null);
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<NavSection | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [signedInUser, setSignedInUser] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAuthModal(null);
        setHowItWorksOpen(false);
        setActiveNav(null);
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const openAuth = (mode: "login" | "register") => {
    setFormError(null);
    setForgotSent(false);
    setShowPassword(false);
    setHowItWorksOpen(false);
    setActiveNav(null);
    setAuthModal(mode);
  };

  const handleNavClick = (section: NavSection) => {
    setAuthModal(null);
    setHowItWorksOpen(false);
    setActiveNav(section);
    onNavigate?.(section);
  };

  const handleHowItWorks = () => {
    setAuthModal(null);
    setActiveNav(null);
    setHowItWorksOpen(true);
    onSeeHowItWorks?.();
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setFormError("Please enter a valid work email address.");
      return;
    }
    if (password.length < 8) {
      setFormError("Password must be at least 8 characters.");
      return;
    }
    if (authModal === "register" && !fullName.trim()) {
      setFormError("Please enter your full name.");
      return;
    }
    if (authModal === "register" && !agreed) {
      setFormError("Please accept the Terms of Service to continue.");
      return;
    }
    setFormError(null);
    if (authModal === "login") {
      onSignIn?.(email.trim());
    } else {
      onStartFree?.(email.trim(), fullName.trim());
    }
    setSignedInUser(authModal === "register" ? fullName.trim() : email.trim());
    setAuthModal(null);
  };

  const handleOAuth = (provider: "Google" | "GitHub") => {
    const demoEmail = `demo@${provider.toLowerCase()}.oauth`;
    if (authModal === "login") onSignIn?.(demoEmail);
    else onStartFree?.(demoEmail, `${provider} User`);
    setSignedInUser(`${provider} Workspace`);
    setAuthModal(null);
  };

  useEffect(() => {
    const root = ref.current!;
    const $ = (s: string) => root.querySelector(s) as HTMLElement;
    const frozen = !!navigator.webdriver || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const A: typeof animate | null = frozen ? null : animate;
    let seed = frozen ? 11 : (Math.random() * 1e9) | 0;
    const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

    const fx = $(".fx") as HTMLCanvasElement, g = fx.getContext("2d")!, dpr = Math.min(devicePixelRatio || 1, 2);
    let W = root.clientWidth, H = root.clientHeight;
    const size = () => { W = root.clientWidth; H = root.clientHeight; fx.width = W * dpr; fx.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    const ro = new ResizeObserver(size); ro.observe(root);

    /* the accent comes from the theme, so the beams match the background */
    const AC = getComputedStyle(root).getPropertyValue("--ac").trim() || "46,125,91", COL = `rgb(${AC})`, al = (o: number) => `rgba(${AC},${o})`;
    const BY = 444, TOP = 540, BH = 360;

    /* the crowd: people nobody has a reason to email stay faded; farther away = lighter */
    const crowd = $(".crowd"), P: any[] = [];
    crowd.innerHTML = "";
    const fade = (p: any) => `blur(${Math.max(0, (74 - p.t) * 0.045).toFixed(2)}px) contrast(${(0.36 + 0.3 * p.depth).toFixed(2)}) brightness(${(1 / (0.68 + 0.15 * p.depth)).toFixed(2)})`;
    function place(p: any, anywhere: boolean) {
      p.t = 31 + rnd() * 54; p.depth = (p.t - 31) / 54; p.w = 146 + (p.t - 31.8) * 2.62; p.h = p.w * 1.35;
      p.dir = rnd() < 0.5 ? 1 : -1; p.speed = 108 / (12 + rnd() * 26); p.x = anywhere ? -4 + rnd() * 108 : p.dir > 0 ? -10 : 110;
      p.v = 1; p.state = "walk"; p.reached = false; p.ph = rnd() * 6.283; p.f = 1.5 + p.speed * 0.22; p.bob = 0; p.px = (p.x / 100) * W;
      p.el.className = "pw"; p.el.style.cssText = `top:${p.t.toFixed(2)}%;width:${p.w.toFixed(1)}px;height:${p.h.toFixed(1)}px;z-index:${p.t | 0}`;
      p.img.src = PEEPS[(rnd() * PEEPS.length) | 0]; p.img.style.filter = fade(p); p.img.style.transform = `scaleX(${p.dir})`;
    }
    for (let i = 0; i < 42; i++) {
      const el = document.createElement("div");
      el.innerHTML = '<div class="pe"><div class="hp"><img alt="" draggable="false" decoding="async"><i class="ok"><svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div></div>';
      crowd.appendChild(el);
      const p = { el, pe: el.firstChild as HTMLElement, hp: el.firstChild!.firstChild as HTMLElement, img: el.querySelector("img")! };
      place(p, true); P.push(p);
    }
    const head = (p: any) => [p.px, TOP + (BH * p.t) / 100 - p.h / 2 + p.h * 0.3 + p.bob];

    /* three reaches can be in the air at once */
    const S: any[] = [0, 1, 2].map(() => {
      const tip = document.createElement("div"); tip.className = "tip"; tip.innerHTML = '<div class="cen"><div class="tbox"></div></div>'; root.appendChild(tip);
      return { tip, box: tip.querySelector(".tbox"), p: null };
    });
    const btile = $(".btile"), cbox = $(".cbox"), clab = $(".cbox .lab"), ctxt = $(".cbox .txt");
    let comp: any = null;
    const pop = (el: HTMLElement, on: boolean) => {
      if (A) A(el, { scale: on ? [0, 1] : [1, 0], opacity: on ? [0, 1] : [1, 0] }, on ? { type: "spring", stiffness: 420, damping: 22 } : { duration: 0.2 });
      else { el.style.transform = `scale(${on ? 1 : 0})`; el.style.opacity = on ? "1" : "0"; }
    };
    const flip = (s: any) => {
      const d = s.d, set = () => { s.box.className = "tbox reply"; s.box.innerHTML = `<span class="tg ${d.rc}">${d.rtag}</span>“${d.reply}”`; };
      if (A) A(s.box, { rotateX: [0, 90] }, { duration: 0.14, ease: "easeIn" }).then(() => { set(); A(s.box, { rotateX: [-90, 0] }, { type: "spring", stiffness: 480, damping: 20 }); });
      else set();
    };
    const hop = (p: any) => { if (A) A(p.hp, { y: [0, -26, 0], scale: [1, 1.06, 1] }, { duration: 0.6, ease: [0.3, 0, 0.3, 1] }); };
    const bump = (k: number) => { if (A) A(btile, { scale: [1, k, 1] }, { duration: 0.45, ease: [0.3, 0, 0.2, 1] }); };
    const hit = (c: string) => { if (frozen) return; const e = $("." + c); e.classList.remove("hit"); void e.offsetWidth; e.classList.add("hit"); };

    let side = 1, di = 0, nextAt = 0.6;
    function pick() {
      const act = S.filter((s) => s.p).map((s) => s.p.px), cx = W / 2;
      const ok = (p: any) => {
        if (p.state !== "walk" || p.reached || p.t < 47) return false;
        const f = p.px + ((p.dir * p.speed) / 100) * W * 2.4;
        return p.px > W * 0.13 && p.px < W * 0.87 && f > W * 0.1 && f < W * 0.9 && Math.abs(p.px - cx) > 120 && act.every((a) => Math.abs(a - p.px) > 400);
      };
      let c = P.filter(ok); const pref = c.filter((p) => (p.px - cx) * side > 0); if (pref.length) c = pref;
      if (!c.length) return null; side = -side; return c[(rnd() * c.length) | 0];
    }
    function start(now: number) {
      const s = S.find((s) => !s.p); if (!s) { nextAt = now + 0.2; return; }
      const p = pick(); if (!p) { nextAt = now + 0.3; return; }
      s.p = p; s.d = activeData[di++ % activeData.length]; s.t0 = now; s.st = 0; s.ly = 0; nextAt = now + 2.4;
      p.state = "locked"; p.el.style.zIndex = 200; p.img.style.filter = "none"; p.img.style.transform = `scaleX(${p.dir}) scale(1.07)`;
    }
    const envelope = (x: number, y: number, rot: number, sc: number) => {
      g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = 1; g.setLineDash([]); g.shadowColor = al(0.55); g.shadowBlur = 16; g.fillStyle = "#fff"; g.strokeStyle = COL; g.lineWidth = 2; g.lineJoin = "round";
      g.beginPath(); g.roundRect(-15, -10.5, 30, 21, 4); g.fill(); g.shadowBlur = 0; g.stroke(); g.beginPath(); g.moveTo(-12.5, -7.5); g.lineTo(0, 2.5); g.lineTo(12.5, -7.5); g.stroke(); g.restore();
    };

    function drawReach(s: any, a: number, now: number, hx: number, hy: number) {
      const p = s.p, P0 = [W / 2, BY], P1 = [(P0[0] + hx) / 2, Math.min(BY, hy) - (26 + Math.abs(hx - P0[0]) * 0.07)];
      const B = (u: number) => { const v = 1 - u; return [v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx, v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy]; };
      const seg = (u0: number, u1: number, n: number) => { g.beginPath(); for (let i = 0; i <= n; i++) { const q = B(u0 + ((u1 - u0) * i) / n); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); };
      g.strokeStyle = COL; g.lineCap = "round";
      if (a < 3.75) { /* target ring locks onto the head */
        const R = p.w * 0.27, k = Math.min(1, a / 0.5), e = 1 - Math.pow(1 - k, 3);
        g.save(); g.translate(hx, hy); g.rotate(now * 1.2); g.globalAlpha = 0.9 * k; g.lineWidth = 2; g.setLineDash([R * 0.5, R * 0.285]); g.beginPath(); g.arc(0, 0, R * (2.2 - 1.2 * e), 0, 6.2832); g.stroke(); g.restore();
      }
      if (a < 6.2) { /* the thread: dashed while aiming, solid while the reply comes back */
        g.save(); g.lineWidth = 1.2;
        if (a < 3.75) { g.globalAlpha = 0.55; g.setLineDash([3, 6]); g.lineDashOffset = -now * 24; seg(0, Math.min(1, a / 0.6), 28); }
        else { g.globalAlpha = 0.35 * Math.min(1, (6.2 - a) / 0.4); seg(0, 1, 28); }
        g.restore();
      }
      if (a >= 2.9 && a < 3.75) { /* the email is thrown along the arc */
        const u = ease((a - 2.9) / 0.85); g.save(); g.shadowColor = al(0.8); g.shadowBlur = 14;
        for (let i = 0; i < 14; i++) { const u1 = u - (0.46 * i) / 14, u0 = u - (0.46 * (i + 1)) / 14; if (u1 <= 0) break; const f = 1 - i / 14; g.globalAlpha = f * 0.22; g.lineWidth = 16 * f; seg(Math.max(0, u0), u1, 3); g.globalAlpha = f * 0.95; g.lineWidth = 6 * f + 1; seg(Math.max(0, u0), u1, 3); }
        g.restore(); const q = B(u), q2 = B(Math.min(1, u + 0.02)), dx = q2[0] - q[0];
        envelope(q[0], q[1], Math.atan2(q2[1] - q[1], Math.abs(dx) || 1e-6) * (dx >= 0 ? 1 : -1) * 0.6, Math.min(1, (a - 2.9) / 0.15));
      }
      if (a >= 3.75 && a < 4.4) { /* it lands */
        const k = (a - 3.75) / 0.65, e = 1 - Math.pow(1 - k, 3); g.save(); g.globalAlpha = 1 - k; g.lineWidth = 2.5; g.beginPath(); g.arc(hx, hy, p.w * 0.2 + e * p.w * 0.32, 0, 6.2832); g.stroke(); g.lineWidth = 2;
        for (let i = 0; i < 10; i++) { const an = (i / 10) * 6.2832 + s.t0, r0 = p.w * 0.3 + e * p.w * 0.22, r1 = r0 + 12 * (1 - k); g.beginPath(); g.moveTo(hx + Math.cos(an) * r0, hy + Math.sin(an) * r0); g.lineTo(hx + Math.cos(an) * r1, hy + Math.sin(an) * r1); g.stroke(); }
        g.restore();
      }
      if (a >= 5.3 && a < 6) { /* the reply travels back to the inbox */
        const u = 1 - ease((a - 5.3) / 0.7); g.save();
        for (let i = 0; i < 8; i++) { const u0 = u + (0.22 * i) / 8, u1 = u + (0.22 * (i + 1)) / 8; if (u0 >= 1) break; g.globalAlpha = (1 - i / 8) * 0.7; g.lineWidth = 3 * (1 - i / 10); seg(u0, Math.min(1, u1), 3); }
        const q = B(u); g.globalAlpha = 1; g.shadowColor = al(0.8); g.shadowBlur = 12; g.fillStyle = COL; g.beginPath(); g.arc(q[0], q[1], 6, 0, 6.2832); g.fill(); g.shadowBlur = 0; g.fillStyle = "#fff"; g.beginPath(); g.arc(q[0], q[1], 2.4, 0, 6.2832); g.fill(); g.restore();
      }
    }

    let mx = 0, tmx = 0;
    const onMove = (e: PointerEvent) => { tmx = (e.clientX - root.getBoundingClientRect().left) / W - 0.5; };
    addEventListener("pointermove", onMove);
    function tick(now: number, dt: number, draw: boolean) {
      mx += (tmx - mx) * Math.min(1, dt * 4);
      for (const p of P) {
        const tv = p.state === "walk" ? 1 : p.state === "locked" ? 0.45 : 0; p.v += (tv - p.v) * Math.min(1, dt * 5);
        p.x += p.dir * p.speed * p.v * dt; if ((p.x > 111 || p.x < -11) && p.state === "walk") place(p, false);
        const s = Math.sin(now * Math.PI * p.f + p.ph); p.bob = -Math.abs(s) * (1.5 + 2.5 * p.depth) * p.v; p.px = (p.x / 100) * W - mx * p.depth * W * 0.02;
        if (draw) p.pe.style.transform = `translate3d(${(p.px - p.w / 2).toFixed(1)}px,${(-p.h / 2 + p.bob).toFixed(1)}px,0) rotate(${(s * 0.7 * p.v).toFixed(2)}deg)`;
      }
      if (now >= nextAt) start(now);
      if (draw) g.clearRect(0, 0, W, H);
      for (const s of S) {
        if (!s.p) continue; const a = now - s.t0, p = s.p, d = s.d;
        if (s.st < 1 && a >= 0.9) { s.st = 1; s.box.className = "tbox"; s.box.innerHTML = `<span class="tg ${d.tc}">${d.tag}</span>${d.signal}`; pop(s.box, true); }
        if (s.st < 2 && a >= 1.8) { s.st = 2; comp = { d, t0: now, n: -1 }; clab.textContent = d.lab; ctxt.textContent = ""; pop(cbox, true); }
        if (s.st < 3 && a >= 2.9) { s.st = 3; if (comp && comp.d === d) { pop(cbox, false); comp = null; } bump(1.16); hit("p1"); } /* "Cold emails" lights up as one is thrown */
        if (s.st < 4 && a >= 3.75) { s.st = 4; p.state = "read"; p.reached = true; p.img.style.filter = `drop-shadow(0 0 14px ${al(0.6)})`; hop(p); }
        if (s.st < 5 && a >= 4.45) { s.st = 5; flip(s); hit("p2"); } /* "get replies." lights up as the reply arrives */
        if (s.st < 6 && a >= 6) { s.st = 6; bump(1.1); p.el.classList.add("done"); }
        if (s.st < 7 && a >= 6.7) { s.st = 7; pop(s.box, false); p.state = "walk"; p.el.style.zIndex = p.t | 0; p.img.style.transform = `scaleX(${p.dir})`; p.img.style.filter = `drop-shadow(0 0 8px ${al(0.45)})`; }
        if (a >= 7.1) { s.p = null; continue; }
        if (draw) {
          const [hx, hy] = head(p); s.hx = hx; s.ty = hy - p.h * 0.21 - 14;
          let lift = 0; for (const o of S) if (o !== s && o.p && o.t0 < s.t0 && Math.abs(o.hx - hx) < 350 && Math.abs(o.ty - s.ty) < 46) lift = -46; /* two bubbles never sit on each other */
          s.ly += (lift - s.ly) * Math.min(1, dt * 8); s.tip.style.transform = `translate(${hx.toFixed(1)}px,${(s.ty + s.ly).toFixed(1)}px)`; drawReach(s, a, now, hx, hy);
        }
      }
      if (comp) { const L = comp.d.line, n = Math.ceil(Math.min(1, (now - comp.t0) / 0.8) * L.length); if (n !== comp.n) { comp.n = n; ctxt.textContent = L.slice(0, n); } }
    }

    let raf = 0;
    if (frozen) { /* screenshots and reduced motion: run until an email is in the air, then hold that frame */
      let i = 0; for (; i < 1500; i++) { tick(i / 60, 1 / 60, false); if (i > 420 && S.filter((s) => s.p).length > 1 && S.some((s) => s.p && i / 60 - s.t0 > 3.32 && i / 60 - s.t0 < 3.4)) break; }
      tick(i / 60, 0, true); $(".p1").classList.add("lit");
    } else {
      animate(root.querySelectorAll("h1 .w"), { opacity: [0, 1], y: [28, 0], filter: ["blur(10px)", "blur(0px)"] }, { duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.08) });
      animate(root.querySelectorAll(".kick,.lead"), { opacity: [0, 1], y: [16, 0] }, { duration: 0.8, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.1, { startDelay: 0.25 }) });
      animate(btile, { scale: [0, 1] }, { type: "spring", stiffness: 300, damping: 16, delay: 0.6 });
      animate(crowd, { opacity: [0, 1] }, { duration: 0.9 });
      /* frames can come slowly in a busy tab: let the clock catch up so the loop stays in real time */
      let last = performance.now(), now = 0;
      const loop = (ms: number) => { const dt = Math.min(0.25, Math.max(0, (ms - last) / 1000)); last = ms; now += dt; tick(now, dt, true); raf = requestAnimationFrame(loop); };
      loop(last);
    }

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("pointermove", onMove);
      S.forEach((s) => s.tip.remove()); crowd.innerHTML = "";
    };
  }, [activeData]);

  return (
    <div ref={ref} data-accent={accent} className={`rch ${className}`}>
      <style>{CSS}</style>
      <div className="bg" aria-hidden="true">
        <i className="b1" /><i className="b2" /><i className="b3" /><i className="b4" />
        <div className="dome" />
        <svg className="grain"><filter id="rch-n"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves={2} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter><rect width="100%" height="100%" filter="url(#rch-n)" /></svg>
      </div>
      <header className="nav"><div className="in">
        <button type="button" className="brand brand-btn" onClick={() => { setAuthModal(null); setHowItWorksOpen(false); setActiveNav(null); }}>
          <SoraMark size={25} color="var(--route)" />{brand}
        </button>
        <nav className="links">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              type="button"
              className={`nav-link${activeNav === item ? " active" : ""}`}
              onClick={() => handleNavClick(item)}
            >
              {navDetails[item].label}
            </button>
          ))}
        </nav>
        <div className="acts">
          <div className="rch-lang" role="group" aria-label="Language">
            <button type="button" className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
            <button type="button" className={lang === "id" ? "active" : ""} onClick={() => setLang("id")}>ID</button>
          </div>
          {signedInUser ? (
            <button type="button" className="btn pri" onClick={() => setSignedInUser(null)} title="Click to sign out">
              <Check size={15} /> {signedInUser}
            </button>
          ) : (
            <>
              <button type="button" className="btn ghost" onClick={() => openAuth("login")}>{t.signIn}</button>
              <button type="button" className="btn pri" onClick={() => openAuth("register")}>{t.signUp}</button>
            </>
          )}
        </div>
      </div></header>
      <main className="hero">
        <span className="kick"><i />{t.kick}</span>
        <h1><span className="ph p1"><span className="w">{t.h1a}</span> <span className="w">{t.h1b}</span></span> <span className="w">{t.h1c}</span> <span className="ph p2"><em><span className="w">{t.h1d}</span> <span className="w">{t.h1e}</span></em></span></h1>
        <p className="lead">{t.lead(brand)}</p>
      </main>
      <div className="crowd" aria-hidden="true" />
      <canvas className="fx" aria-hidden="true" />
      <div className="beacon" aria-hidden="true"><div className="btile"><SoraMark size={28} color="#fff" /></div></div>
      <div className="compose" aria-hidden="true"><div className="cen"><div className="cbox"><span className="lab" /><span className="txt" /><i className="caret" /></div></div></div>

      {authModal && (
        <div className="rch-backdrop" role="dialog" aria-modal="true" aria-label={authModal === "login" ? "Sign in" : "Create account"} onClick={() => setAuthModal(null)}>
          <div className="rch-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="rch-close" aria-label="Close" onClick={() => setAuthModal(null)}><X size={18} /></button>
            <div style={{ textAlign: "center" }}>
              <h2 style={{ fontSize: 22, fontWeight: 600, margin: 0, letterSpacing: "-0.02em" }}>
                {authModal === "login" ? t.welcomeBack : t.createAccount}
              </h2>
              <p style={{ fontSize: 13.5, color: "#52525b", margin: "6px 0 0" }}>
                {authModal === "login" ? t.signInSub(brand) : t.createSub(brand)}
              </p>
            </div>

            <div className="rch-tabs">
              <button type="button" className={`rch-tab${authModal === "login" ? " active" : ""}`} onClick={() => openAuth("login")}>{t.tabSignIn}</button>
              <button type="button" className={`rch-tab${authModal === "register" ? " active" : ""}`} onClick={() => openAuth("register")}>{t.tabCreate}</button>
            </div>

            <div className="rch-oauth">
              <button type="button" className="rch-obtn" onClick={() => handleOAuth("Google")}>Google</button>
              <button type="button" className="rch-obtn" onClick={() => handleOAuth("GitHub")}>GitHub</button>
            </div>

            <div className="rch-div">{t.orEmail}</div>

            <form onSubmit={handleAuthSubmit}>
              {authModal === "register" && (
                <div className="rch-field">
                  <label htmlFor="rch-name">{t.fullName}</label>
                  <input id="rch-name" className="rch-input" type="text" placeholder="Kresna Raharja" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </div>
              )}
              <div className="rch-field">
                <label htmlFor="rch-email">{t.emailLabel}</label>
                <input id="rch-email" className="rch-input" type="email" placeholder="student@university.ac.id" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="rch-field">
                <label htmlFor="rch-pass">
                  <span>{t.passwordLabel}</span>
                  {authModal === "login" && (
                    <button type="button" className="rch-linkbtn" onClick={() => setForgotSent(true)}>
                      {forgotSent ? t.forgotSent : t.forgot}
                    </button>
                  )}
                </label>
                <div className="rch-inputwrap">
                  <input
                    id="rch-pass"
                    className="rch-input"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ paddingRight: 38 }}
                  />
                  <button type="button" className="rch-eye" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((v) => !v)}>
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {authModal === "register" && (
                <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: "#52525b", marginBottom: 14, cursor: "pointer" }}>
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                  {t.terms}
                </label>
              )}

              {formError && <p className="rch-err">{formError}</p>}

              <button type="submit" className="rch-submit">
                {authModal === "login" ? t.submitSignIn : t.submitCreate}
              </button>
            </form>
          </div>
        </div>
      )}

      {howItWorksOpen && (
        <div className="rch-backdrop" role="dialog" aria-modal="true" aria-label="How it works" onClick={() => setHowItWorksOpen(false)}>
          <div className="rch-modal wide" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="rch-close" aria-label="Close" onClick={() => setHowItWorksOpen(false)}><X size={18} /></button>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color: "#256b4c", background: "#e6f1eb", padding: "4px 10px", borderRadius: 999 }}>
              <Sparkles size={13} /> How {brand} works
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 600, margin: "12px 0 6px" }}>From scattered portals to a calm daily plan</h2>
            <p style={{ fontSize: 13.5, color: "#52525b", margin: "0 0 18px" }}>
              Every arc you see in the animation below represents four automated steps:
            </p>
            <div style={{ display: "grid", gap: 10, marginBottom: 20 }}>
              {[
                ["1. Sync schedules & deadlines", "Pulls classes and assignment due dates from campus portals into one timeline."],
                ["2. Run proactive cron reminders", "Alerts you 15m, 30m, 1h, or 2h before class and nudges you on tasks due tonight."],
                ["3. Compose a BYOK AI briefing", "Uses your own API key to summarize today's classes and what to work on next."],
                ["4. Stay ahead without cramming", "Turns overwhelming deadlines into clear, actionable steps all semester."],
              ].map(([t, d]) => (
                <div key={t} style={{ padding: "10px 12px", borderRadius: 10, background: "#fafafa", border: "1px solid #e4e4e7" }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: "#09090b" }}>{t}</div>
                  <div style={{ fontSize: 12.5, color: "#52525b", marginTop: 2 }}>{d}</div>
                </div>
              ))}
            </div>
            <button type="button" className="rch-submit" onClick={() => openAuth("register")}>
              Get started with SORA
            </button>
          </div>
        </div>
      )}

      {activeNav && (
        <div className="rch-backdrop" role="dialog" aria-modal="true" aria-label={activeNav} onClick={() => setActiveNav(null)}>
          <div className="rch-modal wide" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="rch-close" aria-label="Close" onClick={() => setActiveNav(null)}><X size={18} /></button>
            <span style={{ display: "inline-block", fontSize: 11.5, fontWeight: 600, color: "#256b4c", background: "#e6f1eb", padding: "4px 10px", borderRadius: 999 }}>
              {navDetails[activeNav].badge}
            </span>
            <h2 style={{ fontSize: 22, fontWeight: 600, margin: "12px 0 6px" }}>{navDetails[activeNav].title}</h2>
            <p style={{ fontSize: 13.5, color: "#52525b", margin: "0 0 16px" }}>{navDetails[activeNav].summary}</p>
            <ul style={{ margin: "0 0 20px", padding: 0, listStyle: "none", display: "grid", gap: 8 }}>
              {navDetails[activeNav].points.map((pt) => (
                <li key={pt} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, color: "#09090b" }}>
                  <Check size={15} color="#256b4c" /> {pt}
                </li>
              ))}
            </ul>
            <button type="button" className="rch-submit" onClick={() => openAuth("register")}>
              {t.getStartedWith} {navDetails[activeNav].label}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ColdEmailCrowdHero;
