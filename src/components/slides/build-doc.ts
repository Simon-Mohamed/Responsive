export const buildDoc = (html: string, css: string) =>
  `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:16px;font-size:24px;font-family:system-ui}${css}</style>${html}`;
