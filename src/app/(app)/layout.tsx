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
        <AppSidebar />
        <main className="flex-1">
          {children}
        </main>
      </div>
    </RoomProvider>
  );
}
