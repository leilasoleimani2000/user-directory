import type { User } from "@repo/users";
import { UserCard } from "./user-card";

type UserListProps = {
  users: User[];
};

export function UserList({ users }: UserListProps) {
  return (
    <ul className="space-y-3">
      {users.map((user) => (
        <li key={user.id}>
          <UserCard user={user} />
        </li>
      ))}
    </ul>
  );
}
