import Link from "next/link";
import { MessageSquare, Bell, User } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b bg-white px-4 py-3">
      <Link href="/" className="text-xl font-bold text-blue-600">
        FriendBillyBook
      </Link>
      <div className="flex items-center gap-4">
        <Link href="/" className="rounded p-2 hover:bg-gray-100">
          <MessageSquare className="h-5 w-5" />
        </Link>
        <Link href="/" className="rounded p-2 hover:bg-gray-100">
          <Bell className="h-5 w-5" />
        </Link>
        <Link href="/profile" className="rounded p-2 hover:bg-gray-100">
          <User className="h-5 w-5" />
        </Link>
      </div>
    </header>
  );
}
