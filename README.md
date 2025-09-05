Setup rundown

key highlights 

- Setup tanstack query wit type safe keys and automatic invalidation on mutation success.
```ts
'use client';

import { MutationCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

export const queryKeyPrefixes = {
  providers: "providers",
  "provider-schedules": "provider-schedules",
  "generated-slots": "generated-slots",
  "scheduling-operations": "scheduling-operations",

} as const;

type QueryKey = [(typeof queryKeyPrefixes)[keyof typeof queryKeyPrefixes], ...(readonly unknown[])];

interface MyMeta extends Record<string, unknown> {
  invalidates?: [QueryKey[0], ...(readonly unknown[])][];
  [key: string]: unknown;
}

declare module "@tanstack/react-query" {
  interface Register {
    queryKey: QueryKey;
    mutationKey: QueryKey;
    queryMeta: MyMeta;
    mutationMeta: MyMeta;
  }
}

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        mutationCache: new MutationCache({
          onSuccess: async (_, __, ___, mutation) => {
            if (Array.isArray(mutation.meta?.invalidates)) {
              // biome-ignore lint/complexity/noForEach: <explanation>
              mutation.meta?.invalidates.forEach((queryKey) => {
                return queryClient.invalidateQueries({
                  queryKey,
                });
              });
            }
          },
        }),
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000, // 5 minutes
            retry: 1,
            refetchOnWindowFocus: false,
            refetchOnReconnect: true,
          },
          mutations: {
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

```

- data-access-layer : mostly includes query options and mutation options for maximum type safety and reusability.

```ts
import { queryOptions } from "@tanstack/react-query";
import { schedulingApi } from "./api-wrapper";

export const providerScheduleQueryOtions = (providerId: string) =>
  queryOptions({
    queryKey: ["provider-schedules", providerId],
    queryFn: async () => {
      try {
        const data = await schedulingApi.getProviderSchedules(providerId);
        return {
          result: data,
          error: null,
        };
      } catch (error) {
        return {
          result: null,
          error: (error as Error).message,
        };
      }
    },
  });
```

`src/store/scheduling-store.ts` : centralizes the state management for scheduling-related data, including provider schedules, generated slots, and scheduling operations. It uses React's `useState` and `useEffect` hooks to manage and update the state based on API calls.


