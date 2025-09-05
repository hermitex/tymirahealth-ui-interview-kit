import StatsGlobal from "@tymira/components/global/stats.global";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col h-auto w-full items-center justify-center gap-10 p-10">
      <div className="flex flex-row justify-between items-center w-full gap-2">
        <StatsGlobal label="Total Schedules" value={5} width="w-1/3" />
        <StatsGlobal
          label="Total Available Slots Today"
          value={5}
          width="w-1/3"
        />
        <StatsGlobal label="Total Schedules" value={5} width="w-1/3" />
      </div>
    </div>
  );
}
