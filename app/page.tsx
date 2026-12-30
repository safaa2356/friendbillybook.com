"use client";

import { useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import CreatePost from "../components/CreatePost";
import Feed from "../components/Feed";

export default function HomePage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="mx-auto flex max-w-7xl pt-4">
        <Sidebar className="hidden md:block" />
        <main className="flex-1 p-4">
          <CreatePost onPostCreated={() => setRefreshTrigger((prev) => prev + 1)} />
          <Feed refreshTrigger={refreshTrigger} />
        </main>
      </div>
    </div>
  );
}
