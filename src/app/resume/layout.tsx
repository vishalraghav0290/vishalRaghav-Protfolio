import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Resume & Curriculum Vitae",
  description:
    "Read or download Vishal Raghav’s one-page résumé with work history, technical skills, education and three live projects including AeroTrack, Habitweft and NexBoard.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: "Resume & Curriculum Vitae | Vishal Raghav",
    description:
      "Professional experience, technical skills matrix, core competencies, and background of Vishal Raghav.",
    url: "/resume",
  },
};

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
