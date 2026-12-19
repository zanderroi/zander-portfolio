import { library, config } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import {
  faArrowDown,
  faArrowRight,
  faArrowUp,
  faArrowUpRightFromSquare,
  faCheck,
  faCopy,
  faDownload,
  faFileLines,
  faLock,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import '@fortawesome/fontawesome-svg-core/styles.css';

// CSS is imported above, so don't let Font Awesome inject it at runtime (avoids icon flash on SSR)
config.autoAddCss = false;

// Register only the icons the site uses; adding the whole `fas` pack ships ~1,400 icons to every visitor.
library.add(
  faArrowDown,
  faArrowRight,
  faArrowUp,
  faArrowUpRightFromSquare,
  faCheck,
  faCopy,
  faDownload,
  faFileLines,
  faLock,
  faXmark,
  faGithub,
  faLinkedinIn
);

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('font-awesome-icon', FontAwesomeIcon);
});
