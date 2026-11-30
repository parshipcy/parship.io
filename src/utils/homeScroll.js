let savedY = 0;

export function saveHomeScroll(y = window.scrollY) {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (y === 0 && savedY > 50 && maxScroll < savedY) return;
  savedY = y;
}

export function savedHomeScroll() {
  return savedY;
}

export function restoreHomeScroll() {
  const html = document.documentElement;
  const prev = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  window.scrollTo(0, savedY);
  html.style.scrollBehavior = prev;
}
