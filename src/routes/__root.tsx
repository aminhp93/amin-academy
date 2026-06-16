import { createRootRoute, Outlet, useLocation } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

function RootComponent() {
  const pathname = useLocation({ select: (loc) => loc.pathname });
  const isDashboardLayout = pathname.startsWith("/khoa-hoc");

  return (
    <>
      <div className="min-h-screen flex flex-col font-sans bg-white">
        {!isDashboardLayout && <Header />}
        <main className="flex-1 flex flex-col">
          <Outlet />
        </main>
        {!isDashboardLayout && <Footer />}
      </div>
      <TanStackRouterDevtools />
    </>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
});
