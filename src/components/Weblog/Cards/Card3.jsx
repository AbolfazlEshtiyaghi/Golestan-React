import ButtonP3 from "../Button/ButtonP3";
import Img7 from "../../../dist/images/Weblog/7.png";
import Img8 from "../../../dist/images/Weblog/8.png";
import Img9 from "../../../dist/images/Weblog/9.png";
const Card3 = () => {
    return ( 
         <div className="w-[100%] h-[596px]  flex flex-row flex-wrap justify-between items-center">
      <div className="w-[32.4%] h-[100%] shdowCard bg-stone-100 flex flex-col !mr-[2px]  flex-wrap">
        <div className="w-[100% h-[45%]  duration-200 hover:opacity-40 relative">
          <div className="absolute opacity-0 w-[100%] h-[100%] bg-stone-100 duration-100 hover:opacity-5"></div>
          <img src={Img7} className="w-[100%] h-[100%] object-cover" alt="" />
        </div>
        <div className="w-[100%] h-[13.2%]  flex  justify-start items-end">
          <div className="w-[6%] h-[100%] "></div>
          <div className="w-[80%] h-[80%]  !ml-[0px] flex justify-center items-center">
            <span className="text-[20px] !mt-[7px] !mr-[-5px] text-red-500 ">
    
				فواید پسته: گنج کوچک سلامتی بدن	
        
            </span>
          </div>
        </div>
        <div className="w-[100%] h-[7%] "></div>
        <div className="w-[100%] h-[15.2%] flex
         justify-center items-center">
            <div className="w-[89%] h-[100%]  !ml-[15px] flex justify-center items-center">
                <p className="text-[14px] text-stone-500 leading-9 font-[400]">
                    
            فواید پسته این گنج کوچک و پر خاصیت آیا از فواید پسته می دانید؟ پسته، این دانه کوچک سبزرنگ، یکی از محبوب‌ترین آجیل‌ها در جهان  
        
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
          <img src={Img8} className="w-[100%] h-[100%] object-cover" alt="" />
        </div>
        <div className="w-[100%] h-[13.2%]  flex  justify-start items-end">
          <div className="w-[6%] h-[100%] "></div>
          <div className="w-[85%] h-[80%]  !ml-[0px] flex justify-center items-center">
            <span className="text-[20px] !mt-[7px] !mr-[0px] text-red-500 ">
            
			
				فواید برنج: انتخابی سالم و ضروری برای هر آشپزخانه		
        
            </span>
          </div>
        </div>
        <div className="w-[100%] h-[7%] "></div>
        <div className="w-[100%] h-[15.2%] flex
         justify-center items-center">
            <div className="w-[95%] h-[100%]  !ml-[-5px] flex justify-center items-center">
                <p className="text-[14px] text-stone-500 leading-9 font-[400]">
               

            فواید برنج برای سلامتی: انتخاب سالم و ضروری هر آشپزخانه برنج سومین محصول در کشاورزی از نظر میزان کشت است. از فواید برنج چه می
          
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
          <img src={Img9} className="w-[100%] h-[100%] object-cover" alt="" />
        </div>
        <div className="w-[100%] h-[13.2%]  flex  justify-start items-end">
          <div className="w-[6%] h-[100%] "></div>
          <div className="w-[90%] h-[80%]  !ml-[0px] flex justify-center items-center">
            <span className="text-[20px] !mt-[7px] !mr-[0px] text-red-500 ">
           
		
				فواید بادام زمینی، دانه‌ای خوش طعم با دنیایی از خواص		
        	  
            </span>
          </div>
        </div>
        <div className="w-[100%] h-[7%] "></div>
        <div className="w-[100%] h-[15.2%] flex
         justify-center items-center">
            <div className="w-[89%] h-[100%]  !ml-[15px] flex justify-center items-center">
                <p className="text-[14px] text-stone-500 leading-9 font-[400]">
                    
            بادام زمینی دانه مفیدی است که فواید فراوان دارد از جمله میزان پروتئین و دوپامین موجود در این دانه برای بدن مفید است.
          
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
 
export default Card3;