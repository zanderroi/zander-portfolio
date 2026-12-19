<script setup>
const username = "zanderroi";
</script>

<template>
  <div class="github-card overflow-hidden rounded-3xl border border-white/10 bg-white p-4 sm:p-6">
    <!-- Keep the graph legible on phones by letting it scroll sideways instead of shrinking -->
    <div class="overflow-x-auto">
      <img :src="`https://ghchart.rshah.org/f97316/${username}`" :alt="`GitHub contribution graph for ${username}`"
        class="min-w-[680px] w-full" loading="lazy" decoding="async" width="663" height="104" />
    </div>
  </div>
</template>
