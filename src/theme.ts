import { isTheme, load, save } from './storage';

export function initTheme(toggle: HTMLButtonElement): void {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let theme = load('cardume:theme', isTheme) ?? (prefersDark ? 'dark' : 'light');

  const apply = (): void => {
    document.documentElement.dataset.theme = theme;
    toggle.textContent = theme === 'dark' ? 'Tema claro' : 'Tema escuro';
  };

  toggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    save('cardume:theme', theme);
    apply();
  });
  apply();
}
