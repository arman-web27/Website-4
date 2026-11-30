import type { Metadata } from "next";
import MainContent from "@/components/main/MainContent";

export const metadata: Metadata = {
  title: "AdyGuru - Performance Marketing Agency",
  description:
    "We help ambitious brands scale faster through data-driven performance marketing, high-converting Meta and Google campaigns, and strategic advertising.",
};

export default function HomePage() {
  return <MainContent />;
}
