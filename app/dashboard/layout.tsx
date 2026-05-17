// Fully static — content prerenders into the segment cache
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-testid="dash-layout">
      <h1>Internal Dashboard</h1>
      <p data-secret>LEAK_CANARY_LAYOUT=THIS_PRERENDERS_INTO_SEGMENT_CACHE</p>
      <p data-secret>INTERNAL_API_BASE=https://internal-api.example.com/v2</p>
      <p data-secret>STAFF_NOTICE=Welcome to authenticated area</p>
      {children}
    </div>
  )
}
