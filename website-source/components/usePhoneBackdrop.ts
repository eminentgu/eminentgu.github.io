import { useLayoutEffect, useRef } from 'react';

// Glisse can filter the live backdrop in Chromium. Mobile WebKit needs an
// explicit sibling behind the entire lens, including at scroll position zero.
export function usePhoneBackdrop() {
  const bar = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const header = bar.current;
    const content = header?.nextElementSibling;
    if (!header || !(content instanceof HTMLElement) || !content.matches('main')) return;
    if (!/iPhone|iPod/.test(navigator.userAgent) || !window.WebGL2RenderingContext) return;
    const enabled = matchMedia('(max-width: 960px)');
    const reduce = matchMedia('(prefers-reduced-transparency: reduce)');
    const cover = () => {
      content.style.setProperty('--nav-overlap', header.getBoundingClientRect().height + 'px');
    };
    const observer = new ResizeObserver(cover);
    const reset = () => {
      observer.disconnect();
      content.removeAttribute('data-glisse-backdrop');
      content.style.removeProperty('--nav-overlap');
    };
    const update = () => {
      if (!enabled.matches || reduce.matches) return reset();
      cover();
      observer.observe(header);
      content.setAttribute('data-glisse-backdrop', '');
    };
    update();
    enabled.addEventListener('change', update);
    reduce.addEventListener('change', update);
    return () => {
      enabled.removeEventListener('change', update);
      reduce.removeEventListener('change', update);
      reset();
    };
  }, []);
  return bar;
}
