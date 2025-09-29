import { RoomProvider } from "@/contexts/room-context";
import { AppHeader } from "@/components/app-header";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoomProvider>
      <div className="flex min-h-screen flex-col bg-background">
        <AppHeader />
        <main className="flex flex-1">
          {children}
        </main>
      </div>
    </RoomProvider>
  );
}
