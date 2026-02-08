import WarmDrink from "../../dist/images/Mahsolat/7.png"
import Button from "../button/Button";
const Hobobat = () => {
    return ( 
        <div className="w-[100%] h-[400px] bg-stone-100 flex justify-center items-center">
            <div className="w-[600px] h-[200px] !mt-[55px] !ml-[40px] flex flex-row flex-wrap">
                <div className="w-[52.8%] h-[100%]  flex justify-center items-center">
                    <img src={WarmDrink} className="scale-[1.074] !mb-[55px] !mr-[1px]" alt="warmDrink" />
                </div>
                <div className="w-[47.2%] h-[100%]  flex justify-end items-start">
                    <div className="w-[80%] h-[83.3%] !ml-[1px]  flex flex-col flex-wrap">
                        <div className="w-[100%] h-[10%]"></div>
                        <div className="w-[100%] h-[20%]  flex justify-center items-center">
                            <span className="text-[25px] text-red-600 scale-[1.12] !ml-[-21px] !mb-[2px]">
                               حبوبات و غلات گلستان
                            </span>
                            </div>
                            <div className="w-[100%] h-[15%] "></div>
                            <div className="w-[100%] h-[12%]  flex justify-center items-center">
                                <span className="text-[20px]  text-stone-800 !mr-[8px] !mb-[2px]">
                                  بانک پروتئين و ویتامین
                                </span>
                            </div>
                               <div className="w-[100%] h-[18.5%] "></div>
                               <div className="w-[100%] h-[24.5%]  flex justify-start items-center">
                               <div className="!mr-[33px] border-solid border-[0.1px] rounded-[5px] border-stone-800 duration-300 ">
                                 <button className="w-[130px] h-[40px] rounded-[5px] duration-300 hover:bg-green-500  bg-stone-50 hoverTextSubMenu"><span className="text-[14px] text-stone-800 duration-300">اطلاعات بیشتر</span></button>
                               </div>
                               </div>
                    </div>
                </div>
            </div>
        </div>
     );
}
 
export default Hobobat;