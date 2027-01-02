import HomePage from "@/components/landing-page/home";
import Tools from "@/components/landing-page/tools";
import About from "@/components/landing-page/about";
import SupportMe from "@/components/landing-page/support-me";
import Footer from "@/components/landing-page/footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <main className="flex flex-1 flex-col">
        <HomePage />
        <Tools />
        <About />
        <SupportMe />
        <Footer />
      </main>
    </div>
  );
}
