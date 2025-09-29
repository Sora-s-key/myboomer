import { AppSidebar } from "@/components/app-sidebar";
import { RoomProvider } from "@/contexts/room-context";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoomProvider>
      <div className="flex min-h-screen bg-background">
        <main className="flex-1 flex">
          {children}
        </main>
      </div>
    </RoomProvider>
  );
}
