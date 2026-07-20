import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SurveyBanner } from "./SurveyBanner";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <SurveyBanner />
      <Header />
      <main className="flex-1 pt-24 md:pt-28">
        {children}
      </main>
      <Footer />
    </div>
  );
}
