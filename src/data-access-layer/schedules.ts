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
