// Entry point. Each module enhances markup that already works without JavaScript.
import { initCycleTable } from './cycle-table';
import { initFaq } from './faq';
import { initFolds } from './folds';
import { initLangBanner } from './lang-banner';
import { initLightbox } from './lightbox';
import { initNews } from './news';
import { initStats } from './stats';
import { initVideo } from './video';

initLangBanner(document.querySelector<HTMLElement>('[data-lang-banner]'));
document.querySelectorAll<HTMLElement>('[data-cycle]').forEach(initCycleTable);
document.querySelectorAll<HTMLElement>('[data-faq]').forEach(initFaq);
initFolds();
document.querySelectorAll<HTMLElement>('[data-gallery]').forEach(initLightbox);
initNews(document.querySelector<HTMLElement>('[data-news-src]'));
initStats(document.querySelector<HTMLElement>('[data-stats-src]'));
document.querySelectorAll<HTMLVideoElement>('.demo-video').forEach(initVideo);
