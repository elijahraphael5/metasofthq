/** Builds plain files into out/. nginx serves them, so no Node server is needed. */
export default { output: 'export', poweredByHeader: false, turbopack: { root: import.meta.dirname } };
