<template>
  <!-- #teleports is Nuxt's SSR-safe teleport target; teleporting to body causes a hydration mismatch -->
  <Teleport to="#teleports">
    <Transition name="cv">
      <div v-if="open" class="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
        role="dialog" aria-modal="true" aria-label="Curriculum vitae" @click.self="open = false">
        <div class="cv-panel relative flex w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-ink-900 shadow-2xl sm:rounded-3xl"
          data-lenis-prevent>
          <div class="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
            <p class="font-mono text-sm text-zinc-400">cv.pdf</p>
            <div class="flex items-center gap-2">
              <a :href="CONTACT.cv" target="_blank" rel="noopener" class="btn-ghost !px-4 !py-2">
                <font-awesome-icon icon="arrow-up-right-from-square" class="text-xs" />
                <span class="hidden sm:inline">Open</span>
              </a>
              <a :href="CONTACT.cv" download="Zander-Tabelona-CV.pdf" class="btn-primary !px-4 !py-2">
                <font-awesome-icon icon="download" class="text-xs" />
                Download
              </a>
              <button ref="closeBtn" class="ml-1 grid h-10 w-10 place-items-center rounded-full border border-white/15 text-zinc-300 transition hover:border-accent hover:text-accent"
                aria-label="Close CV" @click="open = false">
                <font-awesome-icon icon="xmark" />
              </button>
            </div>
          </div>

          <!-- Desktop browsers render PDFs inline; most mobile browsers don't, so offer the file instead. -->
          <iframe :src="CONTACT.cv" title="Zander Tabelona CV" class="hidden h-[75vh] w-full bg-white md:block" />
          <div class="flex flex-col items-center gap-4 px-6 py-12 text-center md:hidden">
            <div class="grid h-16 w-16 place-items-center rounded-2xl bg-accent/15 text-2xl text-accent">
              <font-awesome-icon icon="file-lines" />
            </div>
            <p class="text-lg font-semibold">My CV is ready</p>
            <p class="max-w-xs text-sm text-zinc-400">Open it in your browser's PDF viewer, or download a copy.</p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { CONTACT, useCvModal } from '~/composables/useSite';

const open = useCvModal();
const closeBtn = ref(null);
const { $lenis } = useNuxtApp();

const onKey = (e) => {
  if (e.key === 'Escape') open.value = false;
};

watch(open, async (isOpen) => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : '';
  if (isOpen) {
    $lenis?.stop();
    window.addEventListener('keydown', onKey);
    await nextTick();
    closeBtn.value?.focus();
  } else {
    $lenis?.start();
    window.removeEventListener('keydown', onKey);
  }
});

onBeforeUnmount(() => window.removeEventListener('keydown', onKey));
</script>

<style scoped>
.cv-enter-active,
.cv-leave-active {
  transition: opacity 0.35s ease;
}

.cv-enter-active .cv-panel,
.cv-leave-active .cv-panel {
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.cv-enter-from,
.cv-leave-to {
  opacity: 0;
}

.cv-enter-from .cv-panel,
.cv-leave-to .cv-panel {
  transform: translateY(40px) scale(0.98);
}
</style>
