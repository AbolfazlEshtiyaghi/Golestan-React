import WarmDrink from "../../dist/images/Mahsolat/6.png"
import Button from "../button/Button";
const WarmDrinking = () => {
    return ( 
        <div className="w-[100%] h-[400px] bg-[#105153] flex justify-center items-center">
            <div className="w-[600px] h-[200px] !mt-[55px] !ml-[40px] flex flex-row flex-wrap">
                <div className="w-[52.8%] h-[100%]  flex justify-center items-center">
                    <img src={WarmDrink} className="scale-[1.01] !mb-[3px] !mr-[1px]" alt="warmDrink" />
                </div>
                <div className="w-[47.2%] h-[100%]  flex justify-end items-start">
                    <div className="w-[80%] h-[83.3%] !ml-[1px]  flex flex-col flex-wrap">
                        <div className="w-[100%] h-[10%]"></div>
                        <div className="w-[100%] h-[20%]  flex justify-center items-center">
                            <span className="text-[28px] text-stone-100 !ml-[-4px]">
                                دمنوش های گلستان
                            </span>
                            </div>
                            <div className="w-[100%] h-[15%] "></div>
                            <div className="w-[100%] h-[12%]  flex justify-center items-center">
                                <span className="text-[19px] !mr-[8px] text-orange-200">
                                    یک فنجان طبیعت ناب
                                </span>
                            </div>
                               <div className="w-[100%] h-[18.5%] "></div>
                               <div className="w-[100%] h-[24.5%]  flex justify-start items-center">
                               <div className="!mr-[33px]">
                                 <Button/>
                               </div>
                               </div>
                    </div>
                </div>
            </div>
        </div>
     );
}
 
export default WarmDrinking;