import ButtonP3 from "../Button/ButtonP3";
import Img10 from "../../../dist/images/Weblog/10.png";
import Img11 from "../../../dist/images/Weblog/11.png";
import Img12 from "../../../dist/images/Weblog/12.png";
const Card4 = () => {
    return (
    <div className="w-[100%] h-[596px]  flex flex-row flex-wrap justify-between items-center">
      <div className="w-[32.4%] h-[100%] shdowCard bg-stone-100 flex flex-col !mr-[2px]  flex-wrap">
        <div className="w-[100% h-[45%]  duration-200 hover:opacity-40 relative">
          <div className="absolute opacity-0 w-[100%] h-[100%] bg-stone-100 duration-100 hover:opacity-5"></div>
          <img src={Img10} className="w-[100%] h-[100%] object-cover" alt="" />
        </div>
        <div className="w-[100%] h-[13.2%]  flex  justify-start items-end">
          <div className="w-[6%] h-[100%] "></div>
          <div className="w-[47%] h-[80%]  !ml-[0px] flex justify-center items-center">
            <span className="text-[20px] !mt-[7px] !mr-[-2px] text-red-500 ">
          
          طرز تهیه برنج زعفرانی	
        
            </span>
          </div>
        </div>
        <div className="w-[100%] h-[7%] "></div>
        <div className="w-[100%] h-[15.2%] flex
         justify-center items-center">
            <div className="w-[89%] h-[100%]  !ml-[15px] flex justify-center items-center">
                <p className="text-[14px] text-stone-500 leading-9 font-[400]">
          
            طرز تهیه پلو زعفرانی کته زعفرانی یکی از ساده‌ترین و خوش‌عطرترین غذاهای ایرانی است که می‌تواند به‌تنهایی یا به‌عنوان پایه‌ای برای انواع خورش‌ها و کباب‌ها 
        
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
          <img src={Img11} className="w-[100%] h-[100%] object-cover" alt="" />
        </div>
        <div className="w-[100%] h-[13.2%]  flex  justify-start items-end">
          <div className="w-[6%] h-[100%] "></div>
          <div className="w-[56%] h-[80%]  !ml-[0px] flex justify-center items-center">
            <span className="text-[20px] !mt-[7px] !mr-[-1px] text-red-500 ">

          تفاوت بین چای و دمنوش	
      
            </span>
          </div>
        </div>
        <div className="w-[100%] h-[7%] "></div>
        <div className="w-[100%] h-[15.2%] flex
         justify-center items-center">
            <div className="w-[89%] h-[100%]  !ml-[15px] flex justify-center items-center">
                <p className="text-[14px] text-stone-500 leading-9 font-[400]">
          
            
            طرز تفاوت بین چای و دمنوش گیاهی چای و دمنوش‌های گیاهی دو نوشیدنی محبوب و پرطرفدار هستند که هر کدام ویژگی‌ها و کاربردهای خاص خود
          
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
          <img src={Img12} className="w-[100%] h-[100%] object-cover" alt="" />
        </div>
        <div className="w-[100%] h-[13.2%]  flex  justify-start items-end">
          <div className="w-[6%] h-[100%] "></div>
          <div className="w-[87%] h-[80%]  !ml-[0px] flex justify-center items-center">
            <span className="text-[20px] !mt-[7px] !mr-[-1px] text-red-500 ">
          
        
				رازهای شگفت‌انگیز در مورد طعم فلفل سیاه و سفید		
        
        
            </span>
          </div>
        </div>
        <div className="w-[100%] h-[7%] "></div>
        <div className="w-[100%] h-[15.2%] flex
         justify-center items-center">
            <div className="w-[89%] h-[100%]  !ml-[15px] flex justify-center items-center">
                <p className="text-[14px] text-stone-500 leading-9 font-[400]">
          
            رازهای شگفت‌انگیر در مورد طعم فلفل سیاه و سفید فلفل سیاه و سفید، دو نوع از محبوب‌ترین ادویه‌های جهان، به‌طور گسترده در آشپزی و درمان‌های طبیعی
          
                </p>
            </div>
         </div>
         <div className="w-[100%] h-[7.5%] "></div>
         <div className="w-[100%] h-[6.7%]   flex justify-start items-center">
            <ButtonP3/>
         </div>
      </div>
   
    </div>
  );
}
 
export default Card4;