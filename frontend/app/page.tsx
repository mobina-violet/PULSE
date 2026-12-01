
import { ArrowUpLeft, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="container-pulse flex min-h-dvh items-center justify-center py-16">
      <section className="relative w-full max-w-3xl space-y-8">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 start-0 size-64 rounded-full bg-secondary/15 blur-[120px]"
        />

        <div className="relative space-y-4">

          <div className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-2 text-sm text-secondary">
            <Sparkles size={16} />
            آغاز یک تجربه متفاوت
          </div>

          <h1
            dir="ltr"
            className="text-start font-brand text-6xl font-bold tracking-tighter sm:text-8xl lg:text-9xl"
          >
            PULSE<span className="text-primary">.</span>
          </h1>

          <h2 className="text-3xl font-bold sm:text-5xl">
            زندگی را فقط تماشا نکن؛
            <span className="mt-2 block text-primary">
              تجربه‌اش کن.
            </span>
          </h2>

          <p className="max-w-xl text-sm leading-8 text-muted sm:text-base">
            از اولین نت موسیقی تا آخرین پرده نمایش،
            لحظه‌هایی را کشف کن که فراموش نمی‌شوند.
          </p>

        </div>

        <div className="relative flex flex-wrap items-center gap-3">

          <Button size="lg">
            کشف رویدادها
            <ArrowUpLeft size={20} />
          </Button>

          <Button variant="secondary" size="lg">
            <Play size={18} />
            تماشای تیزر
          </Button>

        </div>

        <div className="glass relative space-y-3 rounded-card p-6">

          <p className="font-brand text-sm text-secondary">
            MIDNIGHT PULSE / DESIGN SYSTEM
          </p>

          <div className="flex flex-wrap gap-3">
            <div className="size-12 rounded-xl border border-border bg-background" />
            <div className="size-12 rounded-xl border border-border bg-surface" />
            <div className="size-12 rounded-xl bg-secondary" />
            <div className="size-12 rounded-xl bg-primary" />
            <div className="size-12 rounded-xl bg-foreground" />
          </div>

        </div>

      </section>
    </main>
  );
}
