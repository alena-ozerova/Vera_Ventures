import type { Metadata } from "next";
import { BackgroundPaths } from "@/components/ui/background-paths";

export const metadata: Metadata = {
  title: "Vera Ventures | The Community for Ambitious Founders",
  description:
    "Connect with peers, access expert resources, and scale your venture faster.",
};

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen relative">
      <BackgroundPaths variant="default" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
