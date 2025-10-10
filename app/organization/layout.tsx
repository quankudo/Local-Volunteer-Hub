import type { ReactNode } from "react";

export default function OrganizationLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Nội dung chính */}
      <main className="flex-1">{children}</main>
    </div>
  );
}