import { storage } from 'wxt/storage';

const prefs = storage.defineItem<{ enabled: boolean }>('local:overlayPrefs', {
  fallback: { enabled: true },
});

const initialTitle = document.title;

export default defineContentScript({
  matches: ['https://shop.example.com/*'],
  runAt: 'document_idle',
  main(ctx) {
    const ui = createShadowRootUi(ctx, {
      name: 'price-badge-ui',
      position: 'inline',
      anchor: 'body',
      onMount(container) {
        const el = document.createElement('div');
        el.textContent = initialTitle;
        container.append(el);
        return el;
      },
      onRemove(el) {
        el?.remove();
      },
    });
    ui.mount();

    window.addEventListener('scroll', () => {
      void prefs.getValue();
    });
  },
});
