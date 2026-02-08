import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import FooterIcon from "../Icon/FooterIcon";
import LastLine from "../Icon/Line";
import Card from "./card/Card";
import Title from "./TextP3/Title";

const WebLog = () => {
  return (
    <main className="">
      <Header />
      <Title />
      <Card />
      <FooterIcon/>
      <LastLine/>
      <Footer />
    </main>
  );
};

export default WebLog;
