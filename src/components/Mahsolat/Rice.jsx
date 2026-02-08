import RiceImg from "../../dist/images/Mahsolat/4.png"
import Button from "../button/Button";
const Rice = () => {
    return ( 
        <div className="w-[100%] h-[500px]  flex justify-center items-center">
            <div className="w-[35%] h-[60%]  !ml-[194px] flex flex-row flex-wrap">
                <div className="w-[45%] h-[100%]  flex justify-center items-center">
                    <img src={RiceImg} alt="" />
                </div>
                 <div className="w-[28%] h-[100%] "></div>
                 <div className="w-[27%] h-[73%]  flex flex-col flex-wrap">
                    <div className="w-[100%] h-[30.1%] "></div>
                    <div className="w-[100%] h-[69.3%]  flex flex-col flex-wrap">
                        <div className="w-[100%] h-[22%]  flex justify-start items-center">
                            <span className="text-[28px] text-red-500 !mt-[3px]">برنج گلستان</span>
                            </div>
                            <div className="w-[100%] h-[19%] "></div>
                            <div className="w-[100%] h-[12%]  flex justify-center items-center">
                                <span className="text-[19px] !mr-[11px]">ركن اول غذای ايرانی</span>
                                </div>
                         <div className="w-[100%] h-[21.6%] "></div>
                   <div className="w-[100%] h-[25.42%] ">
                            <button className="w-[130px] h-[40px] !mr-[-10px] border-solid border-[0.1px] border-stone-600  rounded-[5px] duration-300 !mr-[5px] hover:bg-green-500  bg-stone-50 hoverTextSubMenu"><span className="text-[14px] text-stone-800 duration-300  !ml-[3px] block !mt-[1px]">اطلاعات بیشتر</span></button>
                   </div>
                    </div>
                 </div>
            </div>
           
        </div>
     );
}
 
export default Rice;