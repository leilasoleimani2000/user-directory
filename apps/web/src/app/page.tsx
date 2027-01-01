import { UsersView } from "@/features/users/components/users-view";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <Suspense fallback={<p>Loading...</p>}>
        <UsersView />
      </Suspense>
    </main>
  );
}
