// Carrega os módulos da Firebase sob demanda (import() dinâmico).
// Fica num arquivo próprio do site para a política de segurança do navegador (CSP)
// não precisar liberar `eval`: o app.js chama window.importarSdk(url).
window.importarSdk = (url) => import(url);
