// Layout del panel del dueño (independiente del diseño público).
import type { Metadata } from "next";
import "./admin.css";

export const metadata: Metadata = {
  title: "Panel de precios | El Rey Peruano",
  robots: { index: false, follow: false },
  icons: { icon: "data:;base64,iVBORw0KGgo=" },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
