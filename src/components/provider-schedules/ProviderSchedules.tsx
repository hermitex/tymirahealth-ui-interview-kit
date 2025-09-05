"use client"
import { providerScheduleQueryOtions } from "@/data-access-layer/schedules";
import { useSuspenseQuery } from "@tanstack/react-query";

interface ProviderSchedulesProps {

}

export function ProviderSchedules({}:ProviderSchedulesProps){
const { data } = useSuspenseQuery(providerScheduleQueryOtions("provider-1"));
return (
 <div className='w-full h-full flex flex-col items-center justify-center'>
    <pre>{JSON.stringify(data, null, 2)}</pre>
 </div>
);
}
