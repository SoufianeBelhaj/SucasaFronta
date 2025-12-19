/// <reference types="vite/client" />

// CSS modules
declare module '*.css' {
  const content: Record<string, string>;
  export default content;
}

// Regular CSS files
declare module '*.css';

// SCSS/SASS
declare module '*.scss' {
  const content: Record<string, string>;
  export default content;
}

// Images
declare module '*.svg' {
  const content: string;
  export default content;
}

declare module '*.svg?react' {
  import React = require('react');
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  const src: string;
  export default src;
}

declare module '*.png' {
  const content: string;
  export default content;
}

declare module '*.jpg' {
  const content: string;
  export default content;
}

declare module '*.jpeg' {
  const content: string;
  export default content;
}

declare module '*.gif' {
  const content: string;
  export default content;
}

declare module '*.webp' {
  const content: string;
  export default content;
}