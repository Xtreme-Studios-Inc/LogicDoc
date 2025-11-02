export interface CodeFrame {
  log: (args: string) => Promise<string>;
  ping?: (args: string) => Promise<string>;
  // Add any new C++ bound methods here
}

// Extend global window object with a single field
declare global {
  interface Window {
    codeframe?: CodeFrame;
  }
  // 🔹 declare a top-level global variable "codeframe"
  const codeframe: CodeFrame;
}

export {}; // keep it as a module
