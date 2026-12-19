<template>
  <div ref="root">
    <!-- ============ HERO ============ -->
    <section id="top" class="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pt-32">
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <div class="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
        <div data-speed="0.5" class="absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-accent/25 blur-[120px]" />
        <div data-speed="1.5" class="absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-amber-400/10 blur-[120px]" />
      </div>

      <div class="hero-inner container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div class="lg:col-span-7">
          <p data-hero-fade class="section-label mb-6 flex items-center gap-3">
            <span class="h-px w-8 bg-accent" />Hi, I'm Zander!
          </p>

          <h1 class="text-[clamp(3.25rem,16vw,7rem)] font-bold leading-[0.88] tracking-tighter lg:text-[clamp(5rem,8.2vw,8rem)]">
            <span class="sr-only">Zander Roi Tabelona</span>
            <span v-for="(line, li) in nameLines" :key="line.text" aria-hidden="true" class="block overflow-hidden pb-[0.08em]">
              <span class="hero-line block" :class="line.class">
                <span v-for="(ch, ci) in line.text" :key="ci" class="hero-char inline-block">{{ ch }}</span>
                <span v-if="li === nameLines.length - 1" class="hero-char inline-block text-accent">.</span>
              </span>
            </span>
          </h1>

          <p data-hero-fade class="mt-8 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            <span class="text-zinc-100">IT Project Manager</span> with hands-on development experience, bridging
            stakeholder strategy and technical execution to ship digital solutions that matter.
          </p>

          <div data-hero-fade class="mt-10 flex flex-wrap items-center gap-3">
            <button class="btn-primary" @click="scrollTo('work')">
              See my work <font-awesome-icon icon="arrow-down" class="text-xs" />
            </button>
            <button class="btn-ghost" @click="cvOpen = true">
              <font-awesome-icon icon="file-lines" class="text-xs" /> View CV
            </button>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div data-hero-fade class="relative mx-auto w-[min(76vw,22rem)] lg:ml-auto lg:mr-0 lg:w-full lg:max-w-[25rem]">
            <div class="hero-photo relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-200 shadow-[0_40px_120px_-30px_rgba(249,115,22,0.45)]">
              <img src="/images/profile.jpg" alt="Portrait of Zander Roi Tabelona"
                class="hero-photo-img h-full w-full object-cover" width="600" height="600" fetchpriority="high" />
              <div class="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
              <p class="absolute bottom-4 right-4 flex items-center gap-2 font-mono text-[11px] text-white/90 sm:text-xs">
                <span class="h-2 w-2 rounded-full bg-accent" /> IT Project Manager · Developer
              </p>
            </div>

            <!-- Spinning badge: rotation is tied to scroll position -->
            <div class="absolute -bottom-10 -left-8 grid h-28 w-28 place-items-center rounded-full border border-white/10 bg-ink-900/90 backdrop-blur sm:h-32 sm:w-32 lg:-left-14">
              <svg viewBox="0 0 100 100" class="hero-badge absolute inset-0 h-full w-full text-zinc-300" aria-hidden="true">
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

      <div class="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex" aria-hidden="true">
        <span class="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">Scroll</span>
        <span class="relative h-12 w-px overflow-hidden bg-white/10">
          <span class="scroll-line absolute inset-0 bg-accent" />
        </span>
      </div>
    </section>

    <!-- ============ MARQUEE ============ -->
    <div class="marquee relative overflow-hidden py-14 sm:py-20" aria-hidden="true">
      <div class="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[3deg] border-y border-white/10 bg-ink-800 py-3 sm:py-4">
        <div class="marquee-row flex w-max gap-8 whitespace-nowrap text-2xl font-bold text-zinc-600 sm:text-4xl" data-dir="1">
          <template v-for="n in 4" :key="`a${n}`">
            <span v-for="word in marqueeWords" :key="`a${n}${word}`" class="flex items-center gap-8">{{ word }}<span class="text-accent/60">✦</span></span>
          </template>
        </div>
      </div>
      <div class="relative mx-[-5%] -rotate-[2deg] bg-accent py-3 text-ink-950 sm:py-4">
        <div class="marquee-row flex w-max gap-8 whitespace-nowrap text-2xl font-bold sm:text-4xl" data-dir="-1">
          <template v-for="n in 4" :key="`b${n}`">
            <span v-for="word in marqueeWords" :key="`b${n}${word}`" class="flex items-center gap-8">{{ word }}<span>✦</span></span>
          </template>
        </div>
      </div>
    </div>

    <!-- ============ ABOUT ============ -->
    <section id="about" class="container-x py-24 sm:py-36">
      <div class="grid gap-8 lg:grid-cols-12">
        <div class="lg:col-span-3">
          <p class="section-label" data-reveal>(01) About</p>
        </div>
        <div class="lg:col-span-9">
          <p class="about-text text-[clamp(1.65rem,4.3vw,3.4rem)] font-medium leading-[1.15] tracking-tight">
            <template v-for="(word, i) in aboutWords" :key="i">
              <span class="about-word" :class="{ 'text-accent': word.accent }">{{ word.text }}</span>{{ ' ' }}
            </template>
          </p>

          <dl class="mt-16 grid grid-cols-3 gap-4 border-t border-white/10 pt-8 sm:gap-8">
            <div v-for="stat in stats" :key="stat.label" class="flex flex-col-reverse gap-2" data-reveal>
              <dt class="text-xs leading-snug text-zinc-400 sm:text-sm">{{ stat.label }}</dt>
              <dd class="text-4xl font-bold tracking-tight sm:text-6xl">
                <span :data-count="stat.value">{{ stat.value }}</span><span class="text-accent">{{ stat.suffix }}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- ============ WORK ============ -->
    <section id="work" class="work relative md:h-[100svh] md:overflow-x-auto">
      <div class="work-track flex flex-col px-5 pb-24 pt-8 sm:px-8 md:h-full md:w-max md:flex-row md:items-center md:gap-8 md:px-12 md:py-0 lg:px-16">
        <div class="work-intro mb-6 md:mb-0 md:w-[min(34vw,26rem)] md:shrink-0 md:pr-6">
          <p class="section-label">(02) Selected work</p>
          <h2 class="section-title mt-5" data-title>
            <span class="block overflow-hidden pb-[0.06em]"><span class="title-line block">Things I've</span></span>
            <span class="block overflow-hidden pb-[0.06em]"><span class="title-line block text-accent">led &amp; built.</span></span>
          </h2>
          <p class="mt-6 max-w-sm text-zinc-400">
            Government platforms, enterprise systems and design concepts that I've managed, enhanced or built.
          </p>
          <p class="mt-10 hidden items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 md:flex">
            Keep scrolling <font-awesome-icon icon="arrow-right" class="text-accent" />
          </p>
        </div>

        <template v-for="(project, i) in projects" :key="project.title">
        <!-- Zero-height, non-sticky marker: gives mobile scroll triggers the card's natural position -->
        <div class="work-marker md:hidden" aria-hidden="true" />
        <article
          class="work-card max-md:sticky max-md:top-[calc(5.5rem+var(--i)*0.6rem)] max-md:mt-6 md:w-[min(40vw,32rem)] md:shrink-0"
          :style="{ '--i': i }">
          <div class="work-card-inner relative origin-top overflow-hidden rounded-3xl border border-white/10 bg-ink-900">
            <div class="relative aspect-[16/9] overflow-hidden bg-ink-800 md:aspect-[16/10]">
              <img :src="project.img" :alt="project.title" class="work-img h-full w-full object-cover"
                loading="lazy" decoding="async" />
              <span class="absolute left-4 top-4 rounded-full bg-ink-950/80 px-3 py-1 font-mono text-xs text-zinc-300 backdrop-blur">
                {{ String(i + 1).padStart(2, '0') }} / {{ String(projects.length).padStart(2, '0') }}
              </span>
            </div>
            <div class="p-5 sm:p-6">
              <div class="flex flex-wrap gap-2">
                <span v-for="tag in project.tags" :key="tag"
                  class="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] text-accent">{{ tag }}</span>
              </div>
              <h3 class="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">{{ project.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-zinc-400">{{ project.desc }}</p>
              <a v-if="project.href" :href="project.href" target="_blank" rel="noopener"
                class="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-zinc-100 transition hover:text-accent">
                {{ project.cta || 'Visit site' }}
                <font-awesome-icon icon="arrow-up-right-from-square" class="text-xs transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <p v-else class="mt-5 inline-flex items-center gap-2 text-sm text-zinc-500">
                <font-awesome-icon icon="lock" class="text-xs" /> Internal system
              </p>
            </div>
            <div class="work-shade pointer-events-none absolute inset-0 bg-ink-950 opacity-0" />
          </div>
        </article>
        </template>

        <div class="hidden shrink-0 md:block md:w-[6vw]" aria-hidden="true" />
      </div>

      <div class="pointer-events-none absolute bottom-8 left-12 right-12 hidden h-px bg-white/10 md:block lg:left-16 lg:right-16">
        <div class="work-progress h-full origin-left scale-x-0 bg-accent" />
      </div>
    </section>

    <!-- ============ STACK ============ -->
    <section id="stack" class="container-x py-24 sm:py-36">
      <p class="section-label" data-reveal>(03) Toolkit</p>
      <h2 class="section-title mt-5" data-title>
        <span class="block overflow-hidden pb-[0.06em]"><span class="title-line block">Tech stack</span></span>
      </h2>
      <div class="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        <SkillCard v-for="skill in techStack" :key="skill.name" :skill="skill" />
      </div>

      <h3 class="mt-24 text-[clamp(1.75rem,4vw,3rem)] font-bold tracking-tight" data-reveal>
        Creative <span class="text-accent">&amp;</span> marketing
      </h3>
      <div class="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        <SkillCard v-for="skill in creative" :key="skill.name" :skill="skill" />
      </div>
    </section>

    <!-- ============ GITHUB ============ -->
    <section id="activity" class="container-x pb-24 sm:pb-36">
      <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p class="section-label" data-reveal>(04) Activity</p>
          <h2 class="section-title mt-5" data-title>
            <span class="block overflow-hidden pb-[0.06em]"><span class="title-line block">On GitHub</span></span>
          </h2>
        </div>
        <div class="self-start sm:self-auto" data-reveal>
          <a :href="CONTACT.github" target="_blank" rel="noopener" class="btn-ghost">
            <font-awesome-icon :icon="['fab', 'github']" /> @zanderroi
          </a>
        </div>
      </div>
      <div class="mt-10">
        <GithubStats />
      </div>
    </section>

    <!-- ============ CONTACT ============ -->
    <section id="contact" class="relative overflow-hidden border-t border-white/10 py-28 sm:py-40">
      <div class="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[140px]" aria-hidden="true" />
      <div class="container-x relative">
        <p class="section-label" data-reveal>(05) Contact</p>
        <h2 class="contact-heading mt-6 text-[clamp(3rem,13vw,10rem)] font-bold leading-[0.9] tracking-tighter">
          <span class="contact-line block">Let's build</span>
          <span class="contact-line block text-accent">something</span>
          <span class="contact-line text-stroke block">great.</span>
        </h2>
        <p class="mt-10 max-w-lg text-zinc-400 sm:text-lg" data-reveal>
          Have a project in mind, or one that needs to get back on track? I'd love to hear about it.
        </p>
        <div class="mt-10 flex flex-wrap gap-3" data-reveal>
          <button class="btn-primary max-w-full" @click="copy">
            <font-awesome-icon :icon="copied ? 'check' : 'copy'" class="text-xs" />
            <span class="truncate">{{ copied ? 'Email copied!' : CONTACT.email }}</span>
          </button>
          <a :href="CONTACT.linkedin" target="_blank" rel="noopener" class="btn-ghost">
            <font-awesome-icon :icon="['fab', 'linkedin-in']" /> LinkedIn
          </a>
          <button class="btn-ghost" @click="cvOpen = true">
            <font-awesome-icon icon="file-lines" class="text-xs" /> View CV
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { CONTACT, SITE_URL, useCvModal, useScrollTo, useCopyEmail } from '~/composables/useSite';
import { usePortfolioMotion } from '~/composables/usePortfolioMotion';

definePageMeta({ layout: 'default' });

/* ---------- SEO: help search engines match this page to "Zander Roi Tabelona" ---------- */
const SEO_TITLE = 'Zander Roi Tabelona — IT Project Manager & Developer';
const SEO_DESCRIPTION =
  'Zander Roi Tabelona is an IT Project Manager and developer in the Philippines who turns complex business requirements into high-impact digital solutions. Explore projects, tech stack and CV.';
const OG_IMAGE = `${SITE_URL}/og-image.png`;

useSeoMeta({
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  author: 'Zander Roi Tabelona',
  robots: 'index, follow, max-image-preview:large',
  ogType: 'profile',
  ogSiteName: 'Zander Roi Tabelona',
  ogTitle: SEO_TITLE,
  ogDescription: SEO_DESCRIPTION,
  ogUrl: `${SITE_URL}/`,
  ogImage: OG_IMAGE,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Zander Roi Tabelona, IT Project Manager & Developer',
  profileFirstName: 'Zander Roi',
  profileLastName: 'Tabelona',
  twitterCard: 'summary_large_image',
  twitterTitle: SEO_TITLE,
  twitterDescription: SEO_DESCRIPTION,
  twitterImage: OG_IMAGE,
});

useHead({
  link: [{ rel: 'canonical', href: `${SITE_URL}/` }],
  script: [
    {
      // Structured data: tells Google this page is the profile of a specific person.
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: `${SITE_URL}/`,
        name: SEO_TITLE,
        mainEntity: {
          '@type': 'Person',
          name: 'Zander Roi Tabelona',
          alternateName: ['Zander Tabelona', 'Zander Roi', 'zndrroi', 'zanderroi'],
          givenName: 'Zander Roi',
          familyName: 'Tabelona',
          jobTitle: 'IT Project Manager',
          description: SEO_DESCRIPTION,
          url: `${SITE_URL}/`,
          image: `${SITE_URL}/images/profile.jpg`,
          email: `mailto:${CONTACT.email}`,
          worksFor: {
            '@type': 'GovernmentOrganization',
            name: 'Technical Education and Skills Development Authority (TESDA)',
            url: 'https://www.tesda.gov.ph/',
          },
          alumniOf: { '@type': 'CollegeOrUniversity', name: 'Technological University of the Philippines' },
          address: { '@type': 'PostalAddress', addressCountry: 'PH' },
          knowsAbout: ['IT Project Management', 'Laravel', 'Vue.js', 'Nuxt', 'MySQL', 'UI/UX Design', 'Figma'],
          sameAs: [CONTACT.linkedin, 'https://github.com/zanderroi'],
        },
      }),
    },
  ],
});

const root = ref(null);
const cvOpen = useCvModal();
const scrollTo = useScrollTo();
const { copied, copy } = useCopyEmail();

usePortfolioMotion(root);

const nameLines = [
  { text: 'Zander', class: '' },
  { text: 'Roi', class: 'text-stroke text-zinc-500 lg:pl-[0.6em]' },
  { text: 'Tabelona', class: '' },
];

const marqueeWords = ['Project Management', 'Laravel', 'NuxtJS', 'VueJS', 'UI/UX', 'Stakeholder Strategy', 'MySQL'];

const ABOUT =
  "I'm an IT Project Manager specializing in translating complex business requirements into high-impact digital solutions. Leveraging hands-on development experience, I bridge technical execution and stakeholder strategy to keep projects on track.";
const ACCENT_WORDS = new Set(['high-impact', 'digital', 'solutions.', 'technical', 'execution', 'stakeholder', 'strategy']);
const aboutWords = ABOUT.split(' ').map((text) => ({ text, accent: ACCENT_WORDS.has(text) }));

const stats = [
  { value: 3, suffix: '+', label: 'Years building for the web' },
  { value: 7, suffix: '', label: 'Featured projects' },
  { value: 11, suffix: '', label: 'Tools & technologies' },
];

const projects = [
  {
    title: 'EBET OSS Online Portal',
    img: '/images/ebet-oss.png',
    href: 'https://ebet-oss.tesda.gov.ph/',
    tags: ['Project Manager', 'TESDA'],
    desc: "TESDA's one-stop shop for Enterprise-Based Education and Training, where enterprises register and BIR officers have dedicated access. I serve as the Project Manager, working with the development team.",
  },
  {
    title: 'Biometric Attendance System',
    img: '/images/bsrs.png',
    href: 'https://bsrs.tesda.gov.ph/',
    tags: ['Laravel', 'Enhancements'],
    desc: 'A Laravel-based Biometric Scholarship Registration System for TESDA. While not part of the initial development, I was responsible for system enhancements and implementing additional features.',
  },
  {
    title: 'Inventory Management System',
    img: '/images/inventory.png',
    href: null,
    tags: ['Laravel', 'NuxtJS'],
    desc: 'A full-stack Laravel and NuxtJS powered inventory system developed for the Philippine Merchant Marine Academy, enabling efficient tracking, management, and reporting of government-owned assets.',
  },
  {
    title: 'Registrar Management System',
    img: '/images/registrar.jpeg',
    href: null,
    tags: ['Laravel', 'NuxtJS'],
    desc: 'A full-stack Laravel and NuxtJS powered registrar system developed for the Philippine Merchant Marine Academy, designed to streamline student records, enrollment processes, and academic reporting.',
  },
  {
    title: 'Car Rental Website',
    img: '/images/Tara.png',
    href: 'https://tara-rentals-front.vercel.app/#/',
    tags: ['VueJS'],
    desc: 'A modern car rental platform built using VueJS with a responsive interface, booking management, and user-friendly design.',
  },
  {
    title: 'Cultural Storytelling Website',
    img: '/images/cultural.png',
    href: 'https://rural-royalties-iteration3.vercel.app/',
    tags: ['NuxtJS'],
    desc: "A digital platform built using NuxtJS that amplifies the voices and stories of Pampanga's drag queens, highlighting culture, identity, and community through engaging visuals and narratives.",
  },
  {
    title: 'Mobile App — UI/UX',
    img: '/images/mobile-app-design.png',
    href: 'https://www.figma.com/design/mYFP0GnK54Ph2gwk7ySy30/TARA-Mobile-App?node-id=1-2&t=cxpxy2TirU1UPegk-1',
    cta: 'View in Figma',
    tags: ['Figma', 'UI/UX'],
    desc: 'A Figma-based mockup of a modern car rental mobile app, designed with a clean interface for easy booking, car browsing, and user-friendly navigation.',
  },
];

const techStack = [
  { name: 'CSS', icon: '/icons/css.png', note: '3+ years, responsive design' },
  { name: 'HTML', icon: '/icons/html.png', note: '3+ years, semantic structure' },
  { name: 'Laravel', icon: '/icons/laravel.png', note: '2+ years, APIs & enterprise systems' },
  { name: 'VueJS', icon: '/icons/vue.png', note: '2 years, SPA & Inertia apps' },
  { name: 'WordPress', icon: '/icons/wordpress.png', note: '1.5 years, themes & plugins' },
  { name: 'AWS', icon: '/icons/aws.png', note: 'Basic deployment & S3' },
  { name: 'MySQL', icon: '/icons/mysql.png', note: '2+ years, relational DB design' },
];

const creative = [
  { name: 'Premiere Pro', icon: '/icons/pr.png', note: 'Video editing for content' },
  { name: 'Photoshop', icon: '/icons/ps.png', note: 'Graphic design & assets' },
  { name: 'Canva', icon: '/icons/canva.png', note: 'Social media content' },
  { name: 'Figma', icon: '/icons/figma.webp', note: 'UI/UX wireframes & prototypes' },
];
</script>

<style>
/* With motion on, the pinned track is driven by scroll, so stop native sideways scrolling. */
.work.is-pinned {
  overflow: hidden;
}
</style>
