function initCodeFrame() {
  // One backing object shared by window & global
  const codeframe = (window as any).codeframe ?? {};

  // Map C++-bound functions (added via window.bind("log", ...))
  if (typeof (window as any).log === 'function') {
    codeframe.log = (a: string) => (window as any).log(a);
  }

  const bind = (name: string) => {
    const fn = (window as any)[name];
    if (typeof fn === 'function') {
      codeframe[name] = (arg: string) => fn(arg);
    }
  };

  ['log'].forEach(bind);

  // Publish once
  (window as any).codeframe = codeframe;
  (globalThis as any).codeframe = codeframe;
}

initCodeFrame();
