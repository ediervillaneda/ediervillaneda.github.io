// Node 25+ defines its own `localStorage` global, which is undefined without
// `--localstorage-file` and hides the one from jsdom. Put jsdom's back.
const { jsdom } = globalThis as { jsdom?: { window: Window } };

if (jsdom) {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: jsdom.window.localStorage,
  });
}
