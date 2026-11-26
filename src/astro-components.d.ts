// Astro Check resolves each component's props. TypeScript 7.0 needs a type for .astro imports.
declare module "*.astro" {
  const component: import("astro/runtime/server/index.js").AstroComponentFactory
  export default component
}
