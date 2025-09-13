
"use client";

import { SeamlessConnectivity } from "@/components/home/seamless-connectivity";

export default function IntegrationsPage() {
  return (
    <div className="bg-[#111] w-full">
      <div className="flex flex-col">
        <SeamlessConnectivity />
        <SeamlessConnectivity />
        <SeamlessConnectivity />
        <SeamlessConnectivity />
        <SeamlessConnectivity />
      </div>
    </div>
  );
}
