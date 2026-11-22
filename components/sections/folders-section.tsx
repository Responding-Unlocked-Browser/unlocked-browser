"use client";

import GlassFolder from "@/components/ui/glass-folder-cards";
import { site } from "@/lib/site";

export default function FoldersSection() {
  return (
    <section
      id="files"
      className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-background px-6 py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-foreground opacity-[0.13]"
        style={{
          backgroundImage: "radial-gradient(currentColor 1.1px, transparent 1.4px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative mb-14 max-w-2xl text-center">
        <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          {site.specs.storage} · {site.specs.os}
        </p>
        <h2 className="text-balance text-3xl font-medium tracking-tight text-foreground sm:text-5xl">
          Your files live on your cloud PC, not your laptop
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
          Documents, projects and game installs stay on your Windows machine in the cloud. Your laptop stays light,
          and nothing is left behind on it.
        </p>
      </div>
      <div className="relative grid max-w-[1180px] grid-cols-1 items-end justify-items-center gap-x-14 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
        <GlassFolder
          label="Work"
          art="aurora"
          seed={3}
          appearDelay={0}
          files={[
            { name: "Q3 budget.xlsx", meta: "XLSX · 1.4 MB" },
            { name: "Board deck", meta: "PPTX · 22 MB", art: "glacier" },
            { name: "Contract.docx", meta: "DOCX · 320 KB" },
          ]}
        />
        <GlassFolder
          label="School"
          art="none"
          action="more"
          labelPlacement="top-left"
          appearDelay={140}
          files={[
            { name: "Thesis draft", meta: "DOCX · 2.1 MB" },
            { name: "MATLAB lab 4", meta: "M · 48 KB" },
            { name: "SolidWorks part", meta: "SLDPRT · 9 MB", art: "dusk" },
            { name: "Assignment 6", meta: "PDF · 880 KB" },
          ]}
          menu={[{ label: "Rename" }, { label: "Share…" }, { label: "Move to Trash", danger: true }]}
        />
        <GlassFolder
          label="Games"
          meta="Steam library"
          tone="dark"
          art="ember"
          seed={11}
          action="none"
          labelPlacement="top-right"
          appearDelay={280}
          files={[
            { name: "Screenshots", meta: "64 images", art: "verdant" },
            { name: "Saves", meta: "SAV · 4 MB" },
            { name: "Mods", meta: "ZIP · 180 MB", art: "aurora" },
          ]}
        />
      </div>
      <p className="relative mt-14 font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
        Hover to lean · Click to open · + to add
      </p>
    </section>
  );
}
