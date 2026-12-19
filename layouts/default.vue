<template>
  <div class="relative min-h-screen">
    <!-- Scroll progress -->
    <div class="fixed inset-x-0 top-0 z-[65] h-[3px]">
      <div ref="progressBar" class="h-full origin-left scale-x-0 bg-gradient-to-r from-accent to-amber-300" />
    </div>

    <header class="fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out"
      :class="{ '-translate-y-full': hidden && !menuOpen }">
      <div class="container-x pt-3 sm:pt-4">
        <div class="flex items-center justify-between rounded-full border px-3 py-2 transition-colors duration-500 sm:px-4"
          :class="scrolled || menuOpen ? 'border-white/10 bg-ink-900/70 backdrop-blur-xl' : 'border-transparent bg-transparent'">
          <a href="#top" class="group flex items-center gap-2 pl-1" aria-label="Back to top" @click.prevent="go('top')">
            <span class="grid h-9 w-9 place-items-center rounded-full bg-accent font-bold text-ink-950 transition-transform duration-500 group-hover:rotate-[360deg]">Z</span>
            <span class="hidden font-mono text-sm tracking-tight text-zinc-300 sm:inline">zander.roi</span>
          </a>

          <nav class="hidden items-center gap-1 md:flex" aria-label="Primary">
            <a v-for="link in NAV_LINKS" :key="link.id" :href="`#${link.id}`"
              class="relative isolate rounded-full px-4 py-2 text-sm transition-colors"
              :class="active === link.id ? 'text-ink-950' : 'text-zinc-400 hover:text-white'"
              @click.prevent="go(link.id)">
              <span v-if="active === link.id" class="absolute inset-0 -z-10 rounded-full bg-white" />
              {{ link.label }}
            </a>
          </nav>

          <div class="flex items-center gap-2">
            <button class="btn-primary hidden !py-2 sm:inline-flex" @click="cvOpen = true">
              <font-awesome-icon icon="file-lines" class="text-xs" /> View CV
            </button>
            <button class="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 md:hidden"
              :aria-expanded="menuOpen" aria-controls="mobile-menu" :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
              @click="menuOpen = !menuOpen">
              <span class="absolute h-[2px] w-5 bg-white transition-transform duration-300"
                :class="menuOpen ? 'rotate-45' : '-translate-y-[4px]'" />
              <span class="absolute h-[2px] w-5 bg-white transition-transform duration-300"
                :class="menuOpen ? '-rotate-45' : 'translate-y-[4px]'" />
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Mobile menu -->
    <div id="mobile-menu" class="fixed inset-0 z-40 flex flex-col bg-ink-950/95 backdrop-blur-xl transition-[opacity,visibility] duration-500 md:hidden"
      :class="menuOpen ? 'visible opacity-100' : 'invisible opacity-0'">
      <nav class="container-x flex flex-1 flex-col justify-center gap-2" aria-label="Mobile">
        <a v-for="(link, i) in NAV_LINKS" :key="link.id" :href="`#${link.id}`"
          class="flex items-baseline gap-4 border-b border-white/10 py-4 transition-all duration-500"
          :class="menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'"
          :style="{ transitionDelay: menuOpen ? `${120 + i * 70}ms` : '0ms' }"
          @click.prevent="go(link.id)">
          <span class="font-mono text-xs text-accent">0{{ i + 1 }}</span>
          <span class="text-5xl font-bold tracking-tight" :class="active === link.id ? 'text-accent' : ''">{{ link.label }}</span>
        </a>
      </nav>
      <div class="container-x flex flex-wrap items-center gap-3 pb-10 transition-opacity delay-300 duration-500"
        :class="menuOpen ? 'opacity-100' : 'opacity-0'">
        <button class="btn-primary" @click="openCvFromMenu">
          <font-awesome-icon icon="file-lines" class="text-xs" /> View CV
        </button>
        <a :href="CONTACT.linkedin" target="_blank" rel="noopener" class="btn-ghost" aria-label="LinkedIn">
          <font-awesome-icon :icon="['fab', 'linkedin-in']" />
        </a>
        <a :href="CONTACT.github" target="_blank" rel="noopener" class="btn-ghost" aria-label="GitHub">
          <font-awesome-icon :icon="['fab', 'github']" />
        </a>
      </div>
    </div>

    <main>
      <slot />
    </main>

    <footer class="border-t border-white/10">
      <div class="container-x flex flex-col items-center justify-between gap-4 py-8 text-sm text-zinc-500 sm:flex-row">
        <p>© {{ year }} Zander Roi Tabelona</p>
        <div class="flex items-center gap-5">
          <a :href="CONTACT.linkedin" target="_blank" rel="noopener" class="transition hover:text-accent">LinkedIn</a>
          <a :href="CONTACT.github" target="_blank" rel="noopener" class="transition hover:text-accent">GitHub</a>
          <a :href="`mailto:${CONTACT.email}`" class="transition hover:text-accent">Email</a>
          <button class="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition hover:border-accent hover:text-accent"
            aria-label="Back to top" @click="go('top')">
            <font-awesome-icon icon="arrow-up" class="text-xs" />
          </button>
        </div>
      </div>
    </footer>

    <div class="grain" aria-hidden="true" />
    <CvModal />
  </div>
  <Analytics />
</template>

<script setup>
import { Analytics } from '@vercel/analytics/nuxt';
import { CONTACT, NAV_LINKS, useCvModal, useScrollTo } from '~/composables/useSite';

const cvOpen = useCvModal();
const scrollTo = useScrollTo();
const { $lenis } = useNuxtApp();

const year = new Date().getFullYear();
const menuOpen = ref(false);
const scrolled = ref(false);
const hidden = ref(false);
const active = ref('');
const progressBar = ref(null);

const go = async (id) => {
  // Closing the menu restarts Lenis and unlocks the page; wait for that before scrolling.
  menuOpen.value = false;
  await nextTick();
  scrollTo(id);
};

const openCvFromMenu = () => {
  menuOpen.value = false;
  cvOpen.value = true;
};

watch(menuOpen, (isOpen) => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : '';
  isOpen ? $lenis?.stop() : $lenis?.start();
});

let lastY = 0;
let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrolled.value = y > 20;
    // Hide the header while reading downward, bring it back on any upward scroll.
    if (Math.abs(y - lastY) > 6) {
      hidden.value = y > lastY && y > 160;
      lastY = y;
    }
    if (progressBar.value) {
      progressBar.value.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    }
    ticking = false;
  });
};

let observer;
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) active.value = entry.target.id;
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  document.querySelectorAll('main section[id]').forEach((el) => observer.observe(el));
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  observer?.disconnect();
});
</script>
