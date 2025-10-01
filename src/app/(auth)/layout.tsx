import { AuthProvider } from "@/hooks/use-auth";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
        {children}
      </div>
    </AuthProvider>
  );
}
