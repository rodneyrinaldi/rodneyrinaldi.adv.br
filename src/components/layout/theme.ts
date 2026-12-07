/**
 * Theme (D-009). Without a saved choice the CSS follows the system (color-scheme: light dark).
 * THEME_SCRIPT runs in <head> before the page is drawn, so a saved choice never flashes the other theme.
 */
export const MODE_KEY = "rr-mode";

export const THEME_SCRIPT = `try{var m=localStorage.getItem("${MODE_KEY}");if(m==="light"||m==="dark")document.documentElement.dataset.mode=m}catch(e){}`;
