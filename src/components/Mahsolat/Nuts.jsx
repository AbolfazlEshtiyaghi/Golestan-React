import Img2 from "../../dist/images/Mahsolat/2.png"
const Nuts = () => {
    return ( 
        <div className="w-[100%] h-[400px] bg-[#105153] flex justify-center items-center">
            <div className="w-[498px] h-[260px]  !mr-[-90px] flex flex-row flex-wrap items-center justify-center">
                <div className="w-[55.4%] h-[100%]  flex justify-center items-center scale-[1.16]"><img src={Img2} alt="" className="!ml-[9px] !mt-[1px]" /></div>
                <div className="w-[11.9%] h-[100%]"></div>
                <div className="w-[32.7%] h-[57%]  !mt-[-6px] flex flex-col flex-wrap">
                    <div className="w-[100%] h-[21%] flex justify-center items-center relative">
                        <span className="text-[27px] scale-[1.04] !ml-[13px] mb-[5px] absolute top-[-6px] right-[3px] text-stone-100">ناتس گلستان</span>
                        </div>
                    <div className="w-[100%] h-[15%] "></div>
                    <div className="w-[100%] h-[13%] flex justify-center items-center">
                        <span className="text-orange-200 text-[19px] !ml-[-9px] !mt-[3.5px]">یک میان وعده سالم</span>
                        </div>
                        <div className="w-[100%] h-[23%] "></div>
                        <div className="w-[100%] h-[28%]  flex justify-start items-center">
                            <button className="w-[130px] h-[40px] bg-stone-50 rounded-[5px] !mr-[3px] duration-300 hover:bg-green-500 hover:text-stone-100">
                                <span className="text-[14px]">اطلاعات بیشتر</span>
                                </button></div>
                </div>
               </div>
        </div>
     );
}
 
export default Nuts;