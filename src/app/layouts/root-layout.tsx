import { Outlet } from "react-router";
import { Sidebar } from "../components/layout/sidebar";
import { Header } from "../components/layout/header";

export function RootLayout() {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
