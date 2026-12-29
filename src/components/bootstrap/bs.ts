/** Bootstrap 5.3.3 is vendored in /public/vendor/bootstrap so previews work offline and never depend on a CDN. */
export const BS_VERSION = "5.3.3";
export const BS_URL = {
  css: "/vendor/bootstrap/bootstrap.min.css",
  rtl: "/vendor/bootstrap/bootstrap.rtl.min.css",
  js: "/vendor/bootstrap/bootstrap.bundle.min.js",
};

export interface BsOpts {
  /** Load Bootstrap's JavaScript bundle (modal, toast, dropdown ...). */
  js?: boolean;
  rtl?: boolean;
  theme?: "light" | "dark";
  /** Extra CSS appended after Bootstrap. */
  css?: string;
  /** Load Bootstrap CSS at all (false shows the page without it). */
  bootstrap?: boolean;
  /** Inline script run after Bootstrap has loaded. */
  script?: string;
}

export const bsDoc = (body: string, o: BsOpts = {}) =>
  `<!doctype html><html lang="${o.rtl ? "ar" : "en"}" dir="${o.rtl ? "rtl" : "ltr"}" data-bs-theme="${o.theme ?? "light"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${
    o.bootstrap === false ? "" : `<link rel="stylesheet" href="${o.rtl ? BS_URL.rtl : BS_URL.css}">`
  }${o.js ? `<script src="${BS_URL.js}"></script>` : ""}<style>html{scroll-behavior:auto}body{padding:14px;background:transparent}${o.css ?? ""}</style></head><body>${body}${o.script ? `<script>${o.script}</script>` : ""}</body></html>`;

/** Bootstrap 5 breakpoints (min-width). */
export const BREAKPOINTS = [
  { name: "xs", min: 0 },
  { name: "sm", min: 576 },
  { name: "md", min: 768 },
  { name: "lg", min: 992 },
  { name: "xl", min: 1200 },
  { name: "xxl", min: 1400 },
] as const;

export const breakpointOf = (width: number) =>
  [...BREAKPOINTS].reverse().find((b) => width >= b.min)!.name;
