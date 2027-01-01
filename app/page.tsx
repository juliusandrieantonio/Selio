import HomePage from "@/components/landing-page/home-page";
import ToolBar from "@/components/ui/ToolBar";
import ToolsPage from "@/components/landing-page/tools-page";
import AboutPage from "@/components/landing-page/about-page";
import SupportMePage from "@/components/landing-page/support-me-page";
import FooterPage from "@/components/landing-page/footer-page";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <ToolBar />
      <main className="flex flex-1 flex-col">
        <HomePage />
        <ToolsPage />
        <AboutPage />
        <SupportMePage />
        <FooterPage />
      </main>
    </div>
  );
}
