import Chrome from "@/components/layout/Chrome";
import Footer from "@/components/layout/Footer";
import { Backdrop, Rail } from "@/components/layout/Scenery";
import Intro from "@/components/home/Intro";
import Hello from "@/components/home/Hello";
import Products from "@/components/home/Products";
import Years from "@/components/home/Years";
import Beliefs from "@/components/home/Beliefs";
import City from "@/components/home/City";
import Ventures from "@/components/home/Ventures";
import { Clients, KindWords, Work } from "@/components/home/Bands";
import Contact from "@/components/home/Contact";
import SiteInteractions from "@/components/interactions/SiteInteractions";
import HomeInteractions from "@/components/interactions/HomeInteractions";

export default function HomePage() {
  return (
    <>
      <Chrome current="home" />
      <Backdrop />
      <main className="tb_main">
        <Intro />
        <Hello />
        <Products />
        <Years />
        <Beliefs />
        <City />
        <Ventures />
        <Work />
        <Clients />
        <KindWords />
        <Contact />
      </main>
      <Rail />
      <Footer current="home" />
      <SiteInteractions />
      <HomeInteractions />
    </>
  );
}
