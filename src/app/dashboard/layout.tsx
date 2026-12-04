import type { ReactNode } from "react";

export default function DashboardLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <main className="mx-auto w-full max-w-6xl p-6">{children}</main>;
}
