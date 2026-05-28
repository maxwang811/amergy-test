/**
 * Merge any number of refs (objects or callbacks) into a single ref callback.
 * Use this when a single DOM node needs to be observed by two or more hooks
 * (e.g. a heading shared by `useSplitWords` and `useScrollReveal`).
 */
export function mergeRefs(...refs) {
  return (node) => {
    refs.forEach((ref) => {
      if (!ref) return;
      if (typeof ref === 'function') {
        ref(node);
      } else {
        ref.current = node;
      }
    });
  };
}
