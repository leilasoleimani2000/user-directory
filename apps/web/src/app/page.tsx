import { users } from "@/mocks/users";
import { UserList } from "@/features/users/components/user-list";

export default function Home() {
  return (
    <main>
      <div className="mx-auto w-full max-w-3xl px-4 py-8">
        <h1 className="mb-6 text-2xl font-bold">User Directory</h1>
        <UserList users={users} />
      </div>
    </main>
  );
}
