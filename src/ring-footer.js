import { footerHtml, footerHtmlSync } from '@profullstack/footer';

/**
 * The shared Profullstack footer. Pages render synchronously, so it is kept as a string: the
 * bundled template at boot, then the @latest one, refreshed every 15 minutes, so a footer release
 * reaches the site with no redeploy. A failed refresh keeps the last good copy.
 */
const footerLinks = [
  { label: 'OpenDisk', href: 'https://logicsrc.com/opendisk' },
  { label: 'OpenObject', href: 'https://logicsrc.com/openobject' },
  { label: 'Compute', href: 'https://c0mpute.com' },
  { label: 'Pair', href: 'https://slic3s.com' },
  { label: 'GitHub', href: 'https://github.com/profullstack/d1sks.com' },
  { label: 'Profullstack', href: 'https://profullstack.com' },
  { label: 'llms.txt', href: '/llms.txt' },
  { label: 'openobject.json', href: '/.well-known/openobject.json' },
  { label: 'openserver.json', href: '/.well-known/openserver.json' },
  { label: 'Pool API', href: '/api/disks' },
];
const options = {
  site: 'https://d1sks.pwa.pit.world/',
  tagline: 'MIT licensed',
  links: footerLinks,
};
// embed.js finds this wrapper and swaps in the newest template in the browser.
const wrap = (html) =>
  `<div data-profullstack-footer data-site="${options.site}" data-tagline="${options.tagline}" data-links='${JSON.stringify(footerLinks)}'>${html}</div><script type="module" src="https://cdn.jsdelivr.net/npm/@profullstack/footer@latest/src/embed.js"></script>`;

let footer = wrap(footerHtmlSync(options));

/** The footer markup; never empty. */
export const ringFooter = () => footer;

export async function refreshRingFooter() {
  try {
    const html = await footerHtml(options);
    if (html.includes('/ring/profullstack')) footer = wrap(html);
  } catch {
    // keep the last good copy
  }
}

export function startRingFooterRefresh(everyMs = 15 * 60_000) {
  refreshRingFooter();
  const timer = setInterval(refreshRingFooter, everyMs);
  timer.unref?.();
  return () => clearInterval(timer);
}
