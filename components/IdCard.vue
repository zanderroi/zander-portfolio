<template>
  <!--
    Layers, outermost first (each one is animated separately so tweens never fight):
    .hero-photo  scroll parallax  ·  .id-drop  intro drop  ·  .id-swing  pendulum swing (pivots at the strap's top)
    ·  .id-tilt  3D pointer tilt (desktop only)
  -->
  <div class="hero-photo relative mx-auto w-[min(72vw,19rem)] lg:mr-6 lg:w-[20rem] xl:mr-10">
    <div class="id-drop">
      <div class="id-swing relative">
        <!-- Lanyard strap: fades out toward the top, reads like it hangs from above -->
        <div class="id-strap pointer-events-none absolute left-1/2 w-9 -translate-x-1/2 overflow-hidden bg-accent" aria-hidden="true">
          <div class="id-strap-text font-mono text-[10px] font-medium uppercase tracking-[0.35em] text-ink-950/70">
            zander.roi · zander.roi · zander.roi · zander.roi · zander.roi · zander.roi · zander.roi
          </div>
        </div>

        <!-- Metal clip that hooks into the card's slot -->
        <div class="pointer-events-none absolute -top-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center" aria-hidden="true">
          <div class="id-metal h-5 w-9 rounded-md" />
          <div class="h-7 w-5 rounded-b-full border-[3px] border-t-0 border-zinc-300" />
        </div>

        <div class="id-tilt relative">
          <div class="id-card relative overflow-hidden rounded-[1.6rem] bg-zinc-50 text-ink-950">
            <!-- Header band -->
            <div class="id-band relative bg-accent px-5 pb-10 pt-8">
              <span class="absolute left-1/2 top-3 h-2 w-12 -translate-x-1/2 rounded-full bg-ink-950" aria-hidden="true" />
              <div class="relative flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="grid h-8 w-8 place-items-center rounded-full bg-ink-950 text-sm font-bold text-accent">Z</span>
                  <span class="font-mono text-xs font-medium">zander.roi</span>
                </div>
                <span class="rounded-full border border-ink-950/30 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-widest">Portfolio ID</span>
              </div>
            </div>

            <!-- Photo overlaps the band -->
            <div class="relative -mt-7 flex justify-center">
              <div class="aspect-square w-[58%] overflow-hidden rounded-2xl bg-zinc-200 ring-4 ring-zinc-50 shadow-lg">
                <img src="/images/profile.jpg" alt="Portrait of Zander Roi Tabelona"
                  class="hero-photo-img h-full w-full object-cover" width="600" height="600" fetchpriority="high" />
              </div>
            </div>

            <div class="px-5 pb-5 pt-4 text-center">
              <p class="text-[1.6rem] font-bold leading-[1.05] tracking-tight">Zander Roi<br>Tabelona</p>
              <p class="mt-2 text-sm font-semibold text-accent">IT Project Manager · Developer</p>

              <dl class="mt-4 grid grid-cols-3 gap-2 border-t border-dashed border-zinc-300 pt-4 text-left">
                <div v-for="field in fields" :key="field.label">
                  <dt class="font-mono text-[9px] uppercase tracking-widest text-zinc-400">{{ field.label }}</dt>
                  <dd class="mt-0.5 font-mono text-xs font-medium">{{ field.value }}</dd>
                </div>
              </dl>

              <div class="mt-4 flex items-center gap-3" aria-hidden="true">
                <div class="id-chip h-8 w-11 shrink-0 rounded-md" />
                <div class="id-barcode h-8 flex-1 rounded-sm" />
              </div>
            </div>

            <!-- Holographic sheen; its position follows the pointer on desktop -->
            <div class="id-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
          </div>
        </div>

        <!-- Sticker badge: spins as you scroll -->
        <div class="absolute -bottom-8 -right-6 z-10 grid h-24 w-24 place-items-center rounded-full border border-white/10 bg-ink-900/90 backdrop-blur sm:-right-10 sm:h-28 sm:w-28" aria-hidden="true">
          <svg viewBox="0 0 100 100" class="hero-badge absolute inset-0 h-full w-full text-zinc-300">
            <defs>
              <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text class="font-mono uppercase" font-size="8" fill="currentColor">
              <textPath href="#badge-circle" textLength="236" lengthAdjust="spacing">
                Project Manager • Developer • UI/UX •
              </textPath>
            </text>
          </svg>
          <font-awesome-icon icon="arrow-down" class="text-accent" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const fields = [
  { label: 'ID No.', value: 'ZRT-001' },
  { label: 'Role', value: 'PM · Dev' },
  { label: 'Since', value: '2023' },
];
</script>

<style scoped>
.id-swing {
  /* Strap length; the swing pivots at the strap's top end */
  --strap: 7rem;
  transform-origin: 50% calc(-1 * (var(--strap) + 1.75rem));
}

@media (min-width: 1024px) {
  .id-swing {
    --strap: 60vh;
  }
}

.id-strap {
  bottom: calc(100% + 1.75rem);
  height: var(--strap);
  box-shadow: inset 3px 0 0 rgba(0, 0, 0, 0.18), inset -3px 0 0 rgba(0, 0, 0, 0.18);
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 45%);
  mask-image: linear-gradient(to bottom, transparent, #000 45%);
}

/* Vertical text anchored to the strap's bottom; any extra length is clipped at the top */
.id-strap-text {
  position: absolute;
  bottom: 0.5rem;
  left: 50%;
  transform: translateX(-50%) rotate(180deg);
  writing-mode: vertical-rl;
  white-space: nowrap;
}

.id-metal {
  background: linear-gradient(180deg, #f4f4f5, #a1a1aa 55%, #e4e4e7);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
}

.id-card {
  box-shadow:
    0 50px 100px -30px rgba(249, 115, 22, 0.45),
    0 30px 60px -20px rgba(0, 0, 0, 0.7);
}

.id-band {
  background-image:
    repeating-linear-gradient(135deg, rgba(0, 0, 0, 0.06) 0 2px, transparent 2px 10px),
    linear-gradient(135deg, #fb923c, #f97316 60%, #ea580c);
}

.id-chip {
  background:
    linear-gradient(90deg, transparent 32%, rgba(0, 0, 0, 0.25) 32% 35%, transparent 35% 65%, rgba(0, 0, 0, 0.25) 65% 68%, transparent 68%),
    linear-gradient(0deg, transparent 45%, rgba(0, 0, 0, 0.25) 45% 55%, transparent 55%),
    linear-gradient(135deg, #fde68a, #d4a017 50%, #fcd34d);
}

.id-barcode {
  background: repeating-linear-gradient(90deg,
      #0a0a0b 0 2px, transparent 2px 4px,
      #0a0a0b 4px 5px, transparent 5px 8px,
      #0a0a0b 8px 11px, transparent 11px 12px,
      #0a0a0b 12px 13px, transparent 13px 16px);
}

.id-sheen {
  background: linear-gradient(115deg,
      transparent 25%,
      rgba(255, 255, 255, 0.55) 42%,
      rgba(249, 115, 22, 0.2) 50%,
      rgba(56, 189, 248, 0.15) 56%,
      transparent 68%);
  background-size: 250% 250%;
  background-position: var(--sx, 90%) var(--sy, 0%);
  mix-blend-mode: overlay;
}
</style>
