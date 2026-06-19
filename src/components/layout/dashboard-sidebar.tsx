"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { logout } from "@/core/auth";
import { useAppStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function DashboardSidebar() {
  const { user, setUser } = useAppStore();
  const router = useRouter();

  async function handleLogout() {
    await logout();
    setUser(null);
    router.push("/auth/login");
  }

  return (
    <aside className="w-64 border-r bg-card">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/dashboard" className="text-xl font-bold">
          Portfolio Builder
        </Link>
      </div>
      <nav className="flex flex-col gap-1 p-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
        >
          My Portfolios
        </Link>
        <Link
          href="/marketplace"
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
        >
          Marketplace
        </Link>
      </nav>
      <div className="absolute bottom-0 left-0 right-0 border-t p-4">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>
              {user?.displayName?.charAt(0) || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-medium">{user?.displayName}</p>
            <p className="text-xs text-muted-foreground">{user?.email}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </aside>
  );
}
