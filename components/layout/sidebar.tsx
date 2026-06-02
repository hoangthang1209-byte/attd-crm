import Link from "next/link";

export function Sidebar() {
  return (
    <aside className="w-64 border-r bg-white">
      <div className="p-6">
        <h2 className="font-bold text-xl">
          ATTD CRM
        </h2>
      </div>

      <nav className="px-4 space-y-2">
        <Link
          href="/dashboard"
          className="block rounded p-2 hover:bg-gray-100"
        >
          Dashboard
        </Link>

        <Link
          href="/leads"
          className="block rounded p-2 hover:bg-gray-100"
        >
          Leads
        </Link>

        <Link
          href="/customers"
          className="block rounded p-2 hover:bg-gray-100"
        >
          Customers
        </Link>

        <Link
          href="/orders"
          className="block rounded p-2 hover:bg-gray-100"
        >
          Orders
        </Link>
      </nav>
    </aside>
  );
}