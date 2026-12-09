"use client";

import { useState } from "react";
import { ColdEmailCrowdHero, type Lang } from "@/components/ui/cold-email-crowd-hero";
import InkOrbitFeatures from "@/components/ui/ink-orbit-features";

const FEATURES_BY_LANG = {
  en: {
    title: "Smart *Academic*\nWorkflow",
    collaboration: {
      title: "Unified Campus Sync",
      description: "Connect your class schedule and assignment deadlines in one place without switching between portals.",
    },
    reports: {
      title: "AI Morning Briefing",
      description: "Get a clean daily summary of today's classes and priority tasks — powered by your own AI API key.",
    },
    integrations: {
      title: "Academic & AI Hub",
      description: "Syncs class schedules, deadlines, cron reminders, and your BYOK AI model into one calm workflow.",
      tools: ["Schedule", "Tasks", "Cron", "BYOK"],
    },
    insights: {
      title: "On-Time Momentum",
      description: "",
      values: [24, 32, 30, 38, 40, 29, 32, 33, 44, 37, 53, 53],
    },
  },
  id: {
    title: "Alur *Akademik*\nCerdas",
    collaboration: {
      title: "Sinkronisasi Kampus Terpadu",
      description: "Satukan jadwal kuliah dan tenggat tugas di satu tempat tanpa bolak-balik antar portal.",
    },
    reports: {
      title: "Ringkasan Pagi AI",
      description: "Dapatkan ringkasan harian jadwal kelas dan prioritas tugas — memakai API key AI milikmu sendiri.",
    },
    integrations: {
      title: "Hub Akademik & AI",
      description: "Menyatukan jadwal kelas, tenggat tugas, pengingat cron, dan model AI BYOK dalam satu alur kerja.",
      tools: ["Jadwal", "Tugas", "Cron", "BYOK"],
    },
    insights: {
      title: "Momentum Tepat Waktu",
      description: "",
      values: [24, 32, 30, 38, 40, 29, 32, 33, 44, 37, 53, 53],
    },
  },
} as const;

export default function DemoOne({ accent = "green" }: { accent?: "green" | "blue" } = {}) {
  const [lang, setLang] = useState<Lang>("en");
  const f = FEATURES_BY_LANG[lang];

  return (
    <div className="w-full">
      <ColdEmailCrowdHero lang={lang} accent={accent} onLangChange={setLang} />
      <InkOrbitFeatures
        theme="light"
        accent={accent}
        brand="SORA"
        tag=""
        title={f.title}
        collaboration={f.collaboration}
        reports={f.reports}
        integrations={{
          title: f.integrations.title,
          description: f.integrations.description,
          tools: [...f.integrations.tools],
        }}
        insights={{ ...f.insights, values: [...f.insights.values] }}
      />
    </div>
  );
}
