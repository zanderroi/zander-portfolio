// Shared site state and helpers used by the layout and the page.

// Public address of the site; used for canonical URL, sitemap and social previews.
export const SITE_URL = 'https://zander-portfolio.vercel.app';

export const CONTACT = {
  email: 'zandertabelona@gmail.com',
  linkedin: 'https://www.linkedin.com/in/zndrroi/',
  github: 'https://www.github.com/zanderroi',
  cv: '/file/cv.pdf',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export const useCvModal = () => useState('cv-open', () => false);

// Scroll to a section, going through Lenis when it is active so the motion stays smooth.
export const useScrollTo = () => {
  const { $lenis } = useNuxtApp();
  return (id) => {
    const target = id === 'top' ? 0 : document.getElementById(id);
    if (target === null) return;
    if ($lenis) {
      $lenis.scrollTo(target, { offset: 0, duration: 1.4, force: true });
    } else if (target === 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };
};

export const useCopyEmail = () => {
  const copied = ref(false);
  let timer;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      copied.value = true;
      clearTimeout(timer);
      timer = setTimeout(() => (copied.value = false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };
  return { copied, copy };
};
