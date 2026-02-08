import WarmDrink from "../../dist/images/Mahsolat/14.png"
import Button from "../button/Button";
const FlowerCase = () => {
    return ( 
        <div className="w-[100%] h-[370px] bg-[#105153] flex justify-center items-center">
            <div className="w-[600px] h-[200px] !mt-[55px] !ml-[40px] flex flex-row flex-wrap !mr-[20px] relative">
                <div className="w-[52.8%] h-[100%]  flex justify-center items-center">
                    <img src={WarmDrink} className="scale-[1.61] !mb-[4px] !mr-[-18px]" alt="warmDrink" />
                </div>
                <div className="w-[47.2%] h-[100%]  flex justify-end items-start absolute right-[330px]">
                    <div className="w-[80%] h-[83.3%] !ml-[1px]  flex flex-col flex-wrap">
                        <div className="w-[100%] h-[10%]"></div>
                        <div className="w-[100%] h-[20%]  flex justify-center items-center">
                            <span className="text-[28px] text-stone-100 !ml-[-31px]">
                             محصولات گل کیس
                            </span>
                            </div>
                            <div className="w-[100%] h-[15%] "></div>
                            <div className="w-[100%] h-[12%]  flex justify-center items-center">
                                <span className="text-[19px] !ml-[-22px] text-orange-200">
                                    گل‌کیس؛ طعم سلامتی
                                </span>
                            </div>
                               <div className="w-[100%] h-[18.5%] "></div>
                               <div className="w-[100%] h-[24.5%]  flex justify-start items-center">
                               <div className="!mr-[30px]">
                                 <Button/>
                               </div>
                               </div>
                    </div>
                </div>
            </div>
        </div>
     );
}
 
export default FlowerCase;