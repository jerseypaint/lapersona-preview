import Header from "@/components/header";
import { LiveStream } from "@/components/live-stream";

export default function LiveStreams() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <LiveStream />
    </div>
  );
}