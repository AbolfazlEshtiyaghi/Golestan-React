import AcardeonBtn from "../AcardeonBtn/AcardeonBtn";
import Card1 from "../Cards/Card1";
import Card10 from "../Cards/Card10";
import Card11 from "../Cards/Card11";
import Card12 from "../Cards/Card12";
import Card13 from "../Cards/Card13";
import Card14 from "../Cards/Card14";
import Card15 from "../Cards/Card15";
import Card2 from "../Cards/Card2";
import Card3 from "../Cards/Card3";
import Card4 from "../Cards/Card4";
import Card5 from "../Cards/Card5";
import Card6 from "../Cards/Card6";
import Card7 from "../Cards/Card7";
import Card8 from "../Cards/Card8";
import Card9 from "../Cards/Card9";
import LastSpace from "../Cards/LastSpace";
import Space from "../space/Space";
import SpaceBetweenCards from "../SpaceBetweenCards/SpaceBetweenCards";

const Card = () => {
    return ( 
        <article className="bg-stone-100 w-[100%] h-auto flex flex-col flex-wrap justify-center items-center  ">
            <div className="w-[1098px] h-[2120px]  flex flex-col flex-wrap !mr-[15px] overflow-hidden duration-300  acardeonP3 ">
                <Space/>    
                <Card1/>
                <SpaceBetweenCards/>
                <Card2/>
                <SpaceBetweenCards/>
                <Card3/>
                <SpaceBetweenCards/>
                <Card4/>
                <SpaceBetweenCards/>
                <Card5/>
                <SpaceBetweenCards/>
                <Card6/>
                <SpaceBetweenCards/>
                <Card7/>
                <SpaceBetweenCards/>
                <Card8/>
                <SpaceBetweenCards/>
                <Card9/>
                <SpaceBetweenCards/>
                <Card10/>
                <SpaceBetweenCards/>
                <Card11/>
                <SpaceBetweenCards/>
                <Card12/>
                <SpaceBetweenCards/>
                <Card13/>
                <SpaceBetweenCards/>
                <Card14/>
                <SpaceBetweenCards/>
                <Card15/>
                <LastSpace/>
            </div>
                <AcardeonBtn/>
        </article>
     );
}
 
export default Card;