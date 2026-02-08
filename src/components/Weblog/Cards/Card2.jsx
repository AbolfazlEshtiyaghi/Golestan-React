import Img4 from "../../../dist/images/Weblog/4.png";
import Img5 from "../../../dist/images/Weblog/5.png";
import Img6 from "../../../dist/images/Weblog/6.png";
import ButtonP3 from "../Button/ButtonP3";
const Card2 = () => {
    return ( 
 <div className="w-[100%] h-[596px]  flex flex-row flex-wrap justify-between items-center">
      <div className="w-[32.4%] h-[100%] shdowCard bg-stone-100 flex flex-col !mr-[2px]  flex-wrap">
        <div className="w-[100% h-[45%]  duration-200 hover:opacity-40 relative">
          <div className="absolute opacity-0 w-[100%] h-[100%] bg-stone-100 duration-100 hover:opacity-5"></div>
          <img src={Img4} className="w-[100%] h-[100%] object-cover" alt="" />
        </div>
        <div className="w-[100%] h-[13.2%]  flex  justify-start items-end">
          <div className="w-[6%] h-[100%] "></div>
          <div className="w-[86%] h-[80%]  !ml-[0px] flex justify-center items-center">
            <span className="text-[20px] !mt-[7px] !mr-[-5px] text-red-500 ">
             
				چای صبحانه انتخاب خوبی برای آغاز روز		
          
            </span>
          </div>
        </div>
        <div className="w-[100%] h-[7%] "></div>
        <div className="w-[100%] h-[15.2%] flex
         justify-center items-center">
            <div className="w-[89%] h-[100%]  !ml-[15px] flex justify-center items-center">
                <p className="text-[14px] text-stone-500 leading-9 font-[400]">
                    
              فواید مصرف چای سیاه در صبحانه چای سیاه یکی از محبوب‌ترین نوشیدنی‌ها در سراسر جهان است که اغلب به‌عنوان بخشی از صبحانه مصرف می‌شود. این
            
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
          <img src={Img5} className="w-[100%] h-[100%] object-cover" alt="" />
        </div>
        <div className="w-[100%] h-[13.2%]  flex  justify-start items-end">
          <div className="w-[6%] h-[100%] "></div>
          <div className="w-[90%] h-[80%]  !ml-[0px] flex justify-center items-center">
            <span className="text-[20px] !mt-[7px] !mr-[0px] text-red-500 ">
              
            فواید دمنوش بابونه: درمانی طبیعی برای بدن و ذهن			
          
            </span>
          </div>
        </div>
        <div className="w-[100%] h-[7%] "></div>
        <div className="w-[100%] h-[15.2%] flex
         justify-center items-center">
            <div className="w-[89%] h-[100%]  !ml-[15px] flex justify-center items-center">
                <p className="text-[14px] text-stone-500 leading-9 font-[400]">
                   
              فواید دمنوش بابونه درمانی طبیعی برای ذهن و بدن دمنوش بابونه یکی از محبوب‌ترین نوشیدنی‌های گیاهی است که از گل‌های خشک بابونه تهیه می‌شود. این
            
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
          <img src={Img6} className="w-[100%] h-[100%] object-cover" alt="" />
        </div>
        <div className="w-[100%] h-[13.2%]  flex  justify-start items-end">
          <div className="w-[6%] h-[100%] "></div>
          <div className="w-[80%] h-[80%]  !ml-[0px] flex justify-center items-center">
            <span className="text-[20px] !mt-[7px] !mr-[0px] text-red-500 ">
             
				فواید چای سیاه: نوشیدنی‌ای برای سلامتی و آرامش			
          
            </span>
          </div>
        </div>
        <div className="w-[100%] h-[7%] "></div>
        <div className="w-[100%] h-[15.2%] flex
         justify-center items-center">
            <div className="w-[89%] h-[100%]  !ml-[15px] flex justify-center items-center">
                <p className="text-[14px] text-stone-500 leading-9 font-[400]">
                   
              حبوبات: منبع پروتئین و انرژی چای، یکی از پرمصرف‌ترین نوشیدنی‌های جهان، علاوه بر طعم و عطر بی‌نظیرش، فواید بسیاری برای سلامتی دارد. این نوشیدنی سنتی،
            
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
 
export default Card2;