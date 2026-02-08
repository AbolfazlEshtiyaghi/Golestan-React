import TeaImage from "../../dist/images/teaLogo/tea-logo.png"
const Tea = () => {
    return ( 
        <div className="w-[100%] h-[400px] bg-[#cde4b0] flex justify-center items-center">
            <div className="w-[40.5%] h-[78%]  !mb-[30px] flex flex-row flex-wrap">
                <div className="w-[31%] h-[100%]  flex justify-center items-center">
                    <div className="w-[100%] h-[48.1%]  !mt-[20px] flex flex-col flex-wrap">
                        <div className="w-[100%] h-[23%]  flex justify-start items-center">
                            <span className="text-red-500 text-[28.2px] !mt-[-2px] !mr-[6px]">چای گلستان</span>
                            </div>
                            <div className="w-[100%] h-[16.3%] "></div>
                            <div className="w-[100%] h-[20%]  flex justify-end items-start">
                                <span className="text-[18px] text-stone-800 !mt-[-5px] !ml-[-1px]">
                                سابقه ای به قدمت یک عمر
                                </span>
                                </div>
                                <div className="W-[100%] h-[13.6%] "></div>
                                <div className="w-[100%] h-[27%]  flex justify-start items-center">
                                    <div className="w-[130px] h-[40px] bg-stone-50 !mr-[4px] rounded-[6px] duration-300 hover:translate-y-[-10px] hover:bg-red-600 active:scale-95 flex justify-center items-center">
                                        <span className="text-stone-700 text-[14px] !mt-[2px]">اطلاعات بیشتر</span>
                                    </div>
                                </div>
                    </div>
                </div>
                <div className="w-[35.2%] h-[100%] "></div>
                <div className="w-[33.8%] h-[100%]  flex justify-end items-center"><img src={TeaImage} alt="Tea" className="scale-[1.44] block !mt-[17px] !ml-[-40px]" /></div>
            </div>
         </div>
     );
}
 
export default Tea;