import { users } from "@/mocks/users";
import { UsersView } from "@/features/users/components/users-view";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <UsersView users={users} />
    </main>
  );
}
