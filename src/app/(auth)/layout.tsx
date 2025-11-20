import type { Metadata } from "next";
import { Container } from "@/@21st.dev/react/Layout";

export const metadata: Metadata = {
  title: "Sign In | Vera Ventures",
  description: "Sign in to your Vera Ventures account to access the community.",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center">
      <Container className="w-full max-w-md">{children}</Container>
    </main>
  );
}
