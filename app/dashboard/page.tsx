// Statically prerendered page (no force-dynamic, no headers/cookies)
export default function Dashboard() {
  return (
    <main>
      <h2>Dashboard Home</h2>
      <p data-testid="dashboard-page">LEAK_CANARY_PAGE=DASHBOARD_PAGE_BODY_CONTENT</p>
      <p>API_KEY_FRAGMENT=sk-prod-XXXXX</p>
    </main>
  )
}
