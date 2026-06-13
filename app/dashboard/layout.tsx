import SidebarCounts from "@/components/layouts/SidebarCounts";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <SidebarCounts />
      <main className="flex-1 px-10 py-8">
        {children}
      </main>
    </div>
  );
}