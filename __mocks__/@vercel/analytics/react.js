// @vercel/analytics ships ESM-only, which jest's CJS runtime can't require.
// The component only injects a tracking script — tests don't need it.
export function Analytics() {
  return null;
}

export default Analytics;
