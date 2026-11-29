/**
 * Jest mock for rehype-highlight.
 * The real package is ESM-only with a lowlight/highlight.js stack that
 * breaks under babel interop in jsdom. Tests only assert rendered text,
 * so a no-op transformer is enough here.
 */
module.exports = function rehypeHighlight() {
  return (tree) => tree;
};
