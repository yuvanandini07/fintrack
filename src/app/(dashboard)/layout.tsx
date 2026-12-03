
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6">
        <h1 className="text-2xl font-bold mb-8">
          FinTrack
        </h1>

        <nav className="flex flex-col gap-4">
          <Link href="/dashboard">
            Dashboard
          </Link>

          <Link href="/transactions">
            Transactions
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">
        <header className="mb-8">
          <h2 className="text-xl font-semibold">
            Welcome to FinTrack
          </h2>
        </header>

        {children}
      </main>

    </div>
  );
}
