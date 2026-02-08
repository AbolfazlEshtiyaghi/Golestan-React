import food1 from "../../dist/images/food/food1.png"
import food2 from "../../dist/images/food/food2.png"
import food3 from "../../dist/images/food/food3.png"
const GreenPage = () => {
    return ( 
        <div className="w-[100%] h-[770px] bg-[#CDE4B0]  flex justify-center items-center">
            <div className="w-[980px] h-[601px]  !mb-[-10px] !ml-[-20px] flex flex-row justify-between items-center  ">
           <div className="w-[32.5%] h-[100%] bg-stone-50  flex flex-col  cursor-pointer CardShadow">
                    <div className="w-[100%] h-[51%]  relative parent">
                        <div className="w-[100%] h-[100%] absolute bg-stone-100 opacity-0 firstChild"></div>
                        <img className="w-[100%] h-[100%] object-cover" src={food1}  alt="" />
                    </div>
                    <div className="w-[100%] h-[38px] "></div>
                    <div className="w-[100%] h-[3.5%]  flex justify-start items-center">
                        <span className="text-red-500 text-[20px] !mr-[21px]">ماکارونی با سبزیجات</span>
                        </div>
                        <div className="w-[100%] h-[4%] "></div>
                        <div className="w-[100%] h-[20%]  flex justify-center items-center">
                            <div className="w-[88%] h-[90%]  !mt-[-10px] flex">
                                <p className="text-stone-600 text-[14px] leading-[30px] !mt-[-6px] !mt-[0.1px]">
                                 ابتدا ماکارانی‌ها را در ظرفی‌ به‌ همراه‌ آب‌، روغن‌ مایع‌ و نمک‌ می‌ریزیم‌ تا کمی‌ بپزد. در این‌ حین‌ پیازها را خرد کرده‌ و روی‌ روغن‌ تفت‌ می‌دهیم‌ تا طلایی‌ شود… 
                                </p></div>
                        </div>
                        <div className="w-[100%] h-[15.22%]  flex justify-start items-center">
                            <button className="text-stone-600 w-[105px] h-[41px]  rounded-[8px] border-solid border-stone-400 border-[1px] !mr-[20px] !mt-[-5px] flex justify-center items-center duration-300  hover:bg-red-600 hoverTextSubMenu hover:translate-y-[-10px]"><span className="text-[14px] !mb-[-2px] duration-300">ادامه مطلب</span></button>
                        </div>
                </div>
                <div className="w-[32.5%] h-[100%] bg-stone-50 CardShadow flex flex-col  cursor-pointer">
                    <div className="w-[100%] h-[51%]  relative parent">
                        <div className="w-[100%] h-[100%] absolute bg-stone-100 opacity-0 firstChild"></div>
                        <img className="w-[100%] h-[100%] object-cover" src={food2}  alt="" />
                    </div>
                    <div className="w-[100%] h-[38px] "></div>
                    <div className="w-[100%] h-[3.5%]  flex justify-start items-center">
                        <span className="text-red-500 text-[20px] !mr-[21px]">
				سوپ مکزیکی</span>
                        </div>
                        <div className="w-[100%] h-[4%] "></div>
                        <div className="w-[100%] h-[20%]  flex justify-center items-center">
                            <div className="w-[88%] h-[90%]  !mt-[-10px] flex">
                                <p className="text-stone-600 text-[14px] leading-[30px] !mt-[-6px] !mt-[0.1px]">
                                 گوشت بوقلمون را در یک ماهیتابه بزرگ ریخته، آب روی آن بریزید تا روی آن را بپوشاند و به مدت نیم ساعت آن را بپزید. گوشت را از مایع آن بیرون آورده…  </p></div>
                        </div>
                        <div className="w-[100%] h-[15.22%]  flex justify-start items-center">
                            <button className="text-stone-600 w-[105px] h-[41px]  rounded-[8px] border-solid border-stone-400 border-[1px] !mr-[20px] !mt-[-5px] flex justify-center items-center duration-300  hover:bg-red-600 hoverTextSubMenu hover:translate-y-[-10px]"><span className="text-[14px] !mb-[-5px] duration-300">ادامه مطلب</span></button>
                        </div>
                </div>
                  <div className="w-[32.5%] h-[100%] bg-stone-50  flex flex-col  cursor-pointer CardShadow">
                    <div className="w-[100%] h-[51%]  relative parent">
                        <div className="w-[100%] h-[100%] absolute bg-stone-100 opacity-0 firstChild"></div>
                        <img className="w-[100%] h-[100%] object-cover" src={food3}  alt="" />
                    </div>
                    <div className="w-[100%] h-[38px] "></div>
                    <div className="w-[100%] h-[3.5%]  flex justify-start items-center">
                        <span className="text-red-500 text-[20px] !mr-[21px]">چیلاکیله</span>
                        </div>
                        <div className="w-[100%] h-[4%] "></div>
                        <div className="w-[100%] h-[20%]  flex justify-center items-center">
                            <div className="w-[88%] h-[90%]  !mt-[-10px] flex">
                                <p className="text-stone-600 text-[14px] leading-[30px] !mt-[-6px] !mt-[0.1px]">
                                احتمالا نام چیلا کیله را نشنیده باشید ولی اگر یکبار این غذای فوق‌العاده خوشمزه را تهیه کنید و نوش جان کنید جزئی جدانشدنی از فهرست </p></div>
                        </div>
                        <div className="w-[100%] h-[15.22%]  flex justify-start items-center">
                            <button className="text-stone-600 w-[105px] h-[41px]  rounded-[8px] border-solid border-stone-400 border-[1px] !mr-[20px] !mt-[-5px] flex justify-center items-center duration-300  hover:bg-red-600 hoverTextSubMenu hover:translate-y-[-10px]"><span className="text-[14px] !mb-[-5px] duration-300">ادامه مطلب</span></button>
                        </div>
                </div>
            </div>
        </div>
     );
}
 
export default GreenPage;