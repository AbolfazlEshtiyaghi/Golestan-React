import Img30 from "../../../dist/images/Weblog/30.png";
import Img31 from "../../../dist/images/Weblog/31.png";
import Img32 from "../../../dist/images/Weblog/32.png";
import ButtonP3 from "../Button/ButtonP3";
const Card11 = () => {
return (
    <div className="w-[100%] h-[596px]  flex flex-row flex-wrap justify-between items-center">
      <div className="w-[32.4%] h-[100%] shdowCard bg-stone-100 flex flex-col !mr-[2px]  flex-wrap">
        <div className="w-[100% h-[45%]  duration-200 hover:opacity-40 relative">
          <div className="absolute opacity-0 w-[100%] h-[100%] bg-stone-100 duration-100 hover:opacity-5"></div>
          <img src={Img30} className="w-[100%] h-[100%] object-cover" alt="" />
        </div>
        <div className="w-[100%] h-[13.2%]  flex  justify-start items-end">
          <div className="w-[6%] h-[100%] "></div>
          <div className="w-[80%] h-[80%]  !ml-[0px] flex justify-center items-center">
            <span className="text-[20px] !mt-[7px] !mr-[-20px] text-red-500 ">
             
      حبوبات منبع عالی پروتئین و انرژی			
    
            </span>
          </div>
        </div>
        <div className="w-[100%] h-[7%] "></div>
        <div
          className="w-[100%] h-[15.2%] flex
         justify-center items-center">
          <div className="w-[93%] h-[100%]  !ml-[15px] flex justify-center items-center !mr-[12px]">
            <p className="text-[14px] text-stone-500 leading-9 font-[400]">
       
        حبوبات: منبع پروتئین و انرژی حبوبات، یکی از پرمصرف‌ترین ماده‌های غذایی در سر سفره ما ایرانیان است که به خاطر ارزش غذایی بسیار بالایشان جایگاه
      
            </p>
          </div>
        </div>
        <div className="w-[100%] h-[7.5%] "></div>
        <div className="w-[100%] h-[6.7%]   flex justify-start items-center">
          <ButtonP3/>
        </div>
      </div>
      <div className="w-[32.4%] h-[100%] shdowCard bg-stone-100 flex flex-col !mr-[2px]  flex-wrap">
        <div className="w-[100% h-[45%]  duration-200 hover:opacity-40 relative">
          <div className="absolute opacity-0 w-[100%] h-[100%] bg-stone-100 duration-100 hover:opacity-5"></div>
          <img src={Img31} className="w-[100%] h-[100%] object-cover" alt="" />
        </div>
        <div className="w-[100%] h-[13.2%]  flex  justify-start items-end">
          <div className="w-[6%] h-[100%] "></div>
          <div className="w-[80%] h-[80%]  !ml-[0px] flex justify-center items-center">
            <span className="text-[20px] !mt-[7px] !mr-[-25px] text-red-500 ">	
      رازهایی درباره فرآوری و تولید چای							
            </span>
          </div>
        </div>
        <div className="w-[100%] h-[7%] "></div>
        <div
          className="w-[100%] h-[15.2%] flex
         justify-center items-center">
          <div className="w-[93%] h-[100%]  !ml-[15px] flex justify-center items-center !mr-[12px]">
            <p className="text-[14px] text-stone-500 leading-9 font-[400]">

        تاریخچه تولید چای؛ رازهایی درباره فرآوری و تولید چای تولید چای از اینجا اهمیت دارد که چای، یکی از جدایی‌ناپذیرترین نوشیدنی‌های برای مردم ایران محسوب
    
            </p>
          </div>
        </div>
        <div className="w-[100%] h-[7.5%] "></div>
        <div className="w-[100%] h-[6.7%]   flex justify-start items-center">
          <ButtonP3 />
        </div>
      </div>
      <div className="w-[32.4%] h-[100%] shdowCard bg-stone-100 flex flex-col !mr-[2px]  flex-wrap">
        <div className="w-[100% h-[45%]  duration-200 hover:opacity-40 relative">
          <div className="absolute opacity-0 w-[100%] h-[100%] bg-stone-100 duration-100 hover:opacity-5"></div>
          <img src={Img32} className="w-[100%] h-[100%] object-cover" alt="" />
        </div>
        <div className="w-[100%] h-[13.2%]  flex  justify-start items-end">
          <div className="w-[6%] h-[100%] "></div>
          <div className="w-[46%] h-[80%]  !ml-[0px] flex justify-center items-center">
            <span className="text-[20px] !mt-[7px] !mr-[0px] text-red-500 ">
     
      تاریخچه برنج قهوه‌ای					
  
            </span>
          </div>
        </div>
        <div className="w-[100%] h-[7%] "></div>
        <div
          className="w-[100%] h-[15.2%] flex
         justify-center items-center">
          <div className="w-[89%] h-[100%]  !ml-[15px] flex justify-center items-center">
            <p className="text-[14px] text-stone-500 leading-9 font-[400]">

      تاریخچه تولید و مصرف برنج قهوه‌ای در گذشته ایران و بسیاری از کشورهای جهان، برنج سفید را تنها نوع برنج موجود می‌دانستند. گذرزمان باعث شد
    
            </p>
          </div>
        </div>
        <div className="w-[100%] h-[7.5%] "></div>
        <div className="w-[100%] h-[6.7%]   flex justify-start items-center">
          <ButtonP3 />
        </div>
      </div>
    </div>
  );
}
 
export default Card11;