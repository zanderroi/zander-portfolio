<template>
  <!-- Outer element is animated by GSAP on scroll; the inner one owns the CSS hover transition so they don't fight. -->
  <div class="stack-card">
    <div class="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-ink-900 p-4 transition duration-300 hover:-translate-y-1 hover:border-accent/50 sm:p-5">
      <div class="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/25 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      <div class="relative mb-4 grid h-12 w-12 place-items-center rounded-xl bg-white p-2 sm:h-14 sm:w-14 sm:p-2.5">
        <img :src="skill.icon" alt="" class="h-full w-full object-contain" loading="lazy" decoding="async" />
      </div>
      <p class="relative font-semibold">{{ skill.name }}</p>
      <p class="relative mt-1 text-xs leading-snug text-zinc-400">{{ skill.note }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  skill: { type: Object, required: true },
});
</script>
