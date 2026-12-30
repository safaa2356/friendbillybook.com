import Link from "next/link";
import { Home, Users, Bookmark, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 space-y-1 p-4">
      <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100">
        <Home className="h-5 w-5" />
        <span>Home</span>
      </Link>
      <Link href="/friends" className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100">
        <Users className="h-5 w-5" />
        <span>Friends</span>
      </Link>
      <Link href="/saved" className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100">
        <Bookmark className="h-5 w-5" />
        <span>Saved</span>
      </Link>
      <Link href="/settings" className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100">
        <Settings className="h-5 w-5" />
        <span>Settings</span>
      </Link>
    </aside>
  );
}
