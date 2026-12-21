/** Serialise structured data safely inside a <script> tag (no '</script>' break-outs). */
export const jsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
