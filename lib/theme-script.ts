// Shared by the server layout (the inline script) and the client theme
// hook, so it carries no "use client" directive.

export type Theme = "light" | "dark";

export const THEME_KEY = "theme";

export const THEME_COLOR: Record<Theme, string> = {
  light: "#f4f2ed",
  dark: "#000000",
};

/** Runs inline in <head> before first paint, so a saved dark theme
 *  never flashes light. Kept tiny and dependency-free on purpose. */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark"){document.documentElement.dataset.theme="dark";var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","${THEME_COLOR.dark}")}}catch(e){}`;
