
import { OffWhiteCardV2 } from "@/components/services/off-white-card-v2";

export default function BlankPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center p-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10"></div>
      <div className="relative z-10 container mx-auto px-4 flex justify-center">
        <OffWhiteCardV2 />
      </div>
    </div>
  );
}
