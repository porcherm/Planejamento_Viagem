const $ = <T extends HTMLElement = HTMLElement>(s: string): T => document.querySelector<T>(s)!;

// Todo texto digitado pela pessoa passa por aqui antes de ir para o HTML.
const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s: string): string => s.replace(/[&<>"']/g, (c) => ESCAPES[c]);

// Texto com várias linhas: escapa e troca as quebras por <br>.
const quebra = (s: string): string => esc(s).replace(/\n/g, "<br>");
