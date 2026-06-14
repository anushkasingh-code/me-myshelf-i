import SidebarWrapper from "@/components/layouts/sidebarWrapper"

export default function ReflectionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <SidebarWrapper />
      <main className="flex-1 px-10 py-8">{children}</main>
    </div>
  )
}