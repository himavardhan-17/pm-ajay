import { AgencyDashboardNav } from "@/components/agency-dashboard-nav";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AgencyDashboardNav>{children}</AgencyDashboardNav>;
}
