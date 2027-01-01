import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { usersQuerySchema, type UsersQuery } from "@repo/users";

const defaultQuery = usersQuerySchema.parse({});

export function useUsersUrlState() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const result = usersQuerySchema.safeParse(Object.fromEntries(searchParams));
  const query = result.success ? result.data : defaultQuery;

  function setQuery(updates: Partial<UsersQuery>) {
    const params = new URLSearchParams(window.location.search);

    for (const [key, value] of Object.entries(updates)) {
      const isDefault = value === defaultQuery[key as keyof UsersQuery];
      if (isDefault) params.delete(key);
      else params.set(key, String(value));
    }

    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  }

  return { query, setQuery };
}
