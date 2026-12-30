import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="mx-auto flex max-w-7xl pt-4">
        <Sidebar />
        <main className="flex-1 p-4">
          <h1 className="text-2xl font-bold">Home Feed</h1>
          <p className="mt-2 text-gray-500">Posts will appear here.</p>
        </main>
      </div>
    </div>
  );
}
