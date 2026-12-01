import { Link } from "@tanstack/react-router";
import { useAuth, type User } from "@/lib/auth";

function initials(user: User) {
  if (user.name) {
    return user.name
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }
  return user.email.slice(0, 2).toUpperCase();
}

export function AccountNav({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const { user, signOut } = useAuth();

  if (user && mobile) {
    return (
      <div className="flex flex-col gap-2">
        <span className="flex items-center gap-2 rounded-lg px-3 py-2 font-semibold text-navy">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-teal text-xs font-bold text-primary-foreground">
            {initials(user)}
          </span>
          {user.name ?? user.email}
        </span>
        <Link
          to="/bookings"
          onClick={onNavigate}
          className="rounded-full bg-sky py-2 text-center font-bold text-navy"
        >
          My bookings
        </Link>
        <button
          onClick={() => {
            signOut();
            onNavigate?.();
          }}
          className="rounded-full border-2 border-navy py-2 font-bold text-navy"
        >
          Logout
        </button>
      </div>
    );
  }

  if (user) {
    return (
      <>
        <Link
          to="/bookings"
          title="My bookings"
          className="flex items-center gap-2 rounded-full bg-sky px-3 py-1.5 hover:bg-sky/70"
        >
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-teal text-[11px] font-bold text-primary-foreground">
            {initials(user)}
          </span>
          <span className="max-w-28 truncate text-sm font-bold text-navy">
            {user.name ?? user.email}
          </span>
        </Link>
        <button
          onClick={signOut}
          className="rounded-full border-2 border-navy px-5 py-2 text-sm font-bold text-navy hover:bg-navy hover:text-primary-foreground"
        >
          Logout
        </button>
      </>
    );
  }

  if (mobile) {
    return (
      <div className="flex gap-2">
        <Link
          to="/auth"
          search={{ mode: "login", role: "customer" }}
          onClick={onNavigate}
          className="flex-1 rounded-full border-2 border-navy py-2 text-center font-bold text-navy"
        >
          Login
        </Link>
        <Link
          to="/auth"
          search={{ mode: "register", role: "customer" }}
          onClick={onNavigate}
          className="flex-1 rounded-full bg-teal py-2 text-center font-bold text-primary-foreground"
        >
          Register
        </Link>
      </div>
    );
  }

  return (
    <>
      <Link
        to="/auth"
        search={{ mode: "login", role: "customer" }}
        className="rounded-full border-2 border-navy px-5 py-2 text-sm font-bold text-navy hover:bg-navy hover:text-primary-foreground"
      >
        Login
      </Link>
      <Link
        to="/auth"
        search={{ mode: "register", role: "customer" }}
        className="rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-md hover:opacity-90"
      >
        Register
      </Link>
    </>
  );
}
