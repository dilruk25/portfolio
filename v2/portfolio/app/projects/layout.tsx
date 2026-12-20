import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Dilruk Jayasinghe",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ProjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
