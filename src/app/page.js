
import Hero from "./components/Hero";
import { Features } from "./components/Feature";
import { LivePreview } from "./components/LivePreview";
import { Stats } from "./components/Stats";
import HIW from "./components/HIW";
import Footer from "./components/Footer";

export default async function Home() {

  return (
    <>
      <Hero />
      <Features />
      <LivePreview />
      <Stats />
      <HIW />
      <Footer />
    </>
  );
}
