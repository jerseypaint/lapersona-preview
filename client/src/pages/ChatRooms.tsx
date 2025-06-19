import Header from "@/components/header";
import { ChatRoom } from "@/components/chat-room";

export default function ChatRooms() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <ChatRoom />
    </div>
  );
}