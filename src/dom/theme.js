export function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
}

export function initTheme() {
    const saved = localStorage.getItem("theme");
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved ?? (systemDark ? "dark" : "light"));
}