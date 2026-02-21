import Image from "next/image";
import HomeSection from "./sections/homesection/page";
import Services from "./sections/services/page";
import Branding from "./sections/branding/page";
import Princing from "./sections/princing/page";
import Cretors from "./sections/creators/page";
import Fqa from "./sections/fqa/page";
import Footer from "./components/footer";


export default function Home() {
  return (
    <div>
      <HomeSection />
      <Services />
      <Branding />
      <Princing />
      <Cretors />
      <Fqa />
      <Footer />
    </div>
  );
}
