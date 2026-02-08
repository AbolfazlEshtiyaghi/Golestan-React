import WarmDrink from "../../dist/images/Mahsolat/8.png"
import Button from "../button/Button";
const Natural = () => {
    return ( 
        <div className="w-[100%] h-[380px] bg-[#105153] flex justify-center items-center">
            <div className="w-[600px] h-[200px] !mt-[55px] !ml-[40px] flex flex-row flex-wrap">
                <div className="w-[52.8%] h-[100%]  flex justify-center items-center">
                    <img src={WarmDrink} className="scale-[1] !mb-[6px] !mr-[1px]" alt="warmDrink" />
                </div>
                <div className="w-[47.2%] h-[100%]  flex justify-end items-start">
                    <div className="w-[80%] h-[83.3%] !ml-[1px]  flex flex-col flex-wrap">
                        <div className="w-[100%] h-[10%]"></div>
                        <div className="w-[100%] h-[20%]  flex justify-center items-center">
                            <span className="text-[25px] text-stone-100 scale-[1.13] !ml-[-51px] !mb-[2px]">
                             عصاره‌های گیاهی گلستان
                            </span>
                            </div>
                            <div className="w-[100%] h-[15%] "></div>
                            <div className="w-[100%] h-[12%]  flex justify-center items-center">
                                <span className="text-[17px]  text-orange-200 ">
                                 به طراوت طبیعت، به شادابی گل‌ها
                                </span>
                            </div>
                               <div className="w-[100%] h-[18.5%] "></div>
                               <div className="w-[100%] h-[24.5%]  flex justify-start items-center">
                               <div className="!mr-[10px]  ">
                     <Button/>
                               </div>
                               </div>
                    </div>
                </div>
            </div>
        </div>
     );
}
 
export default Natural;