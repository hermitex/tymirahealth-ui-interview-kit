"use client";

import {
  QueryClientProvider as Provider,
  QueryClient,
} from "@tanstack/react-query";

interface Props {
  children: React.ReactNode;
}

const QueryClientProvider = ({ children }: Props) => {
  const queryClient = new QueryClient();

  return <Provider client={queryClient}>{children}</Provider>;
};

export default QueryClientProvider;
