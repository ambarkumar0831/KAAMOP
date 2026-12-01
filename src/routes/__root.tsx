import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import "../styles.css";
import { AuthProvider } from "@/lib/auth";
import { BookingsProvider, NotificationsProvider } from "@/lib/store";

function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-background px-4 text-center font-sans">
      <div>
        <p className="font-script text-4xl text-teal">Lost the way?</p>
        <h1 className="mt-2 text-4xl font-extrabold text-navy">Page not found</h1>
        <p className="mt-3 text-muted-foreground">
          The page you were looking for doesn’t exist or has moved.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/"
            className="rounded-full bg-navy px-6 py-3 font-bold text-primary-foreground hover:opacity-90"
          >
            Go home
          </Link>
          <Link
            to="/search"
            className="rounded-full border-2 border-navy px-6 py-3 font-bold text-navy hover:bg-sky"
          >
            Browse workers
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  component: () => (
    <AuthProvider>
      <NotificationsProvider>
        <BookingsProvider>
          <Outlet />
        </BookingsProvider>
      </NotificationsProvider>
    </AuthProvider>
  ),
  notFoundComponent: NotFound,
});
