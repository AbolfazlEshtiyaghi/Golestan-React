const Paragraph = () => {
    return ( 
        <div className="w-[50%] h-[100%]  flex justify-center items-center">
            <div className="w-[80%] h-[70%] !ml-[42px] !mt-[8px] flex flex-col flex-wrap">
                <div className="w-[100%] h-[11%]  flex
                 justify-start items-center"><span className="text-red-600 text-[30px]">قرعه‌کشی مصرف‌کنندگان گلستان</span></div>
                <div className="w-[100%] h-[6%] "></div>
                <div className="w-[100%] h-[7%]  flex justify-start items-center"><span className="text-stone-600 text-[20px] !mb-[3px]">قرعه‌کشی دوره‌ای مصرف‌کنندگان چای گلستان  </span></div>
                <div className="w-[100%] h-[13.3%] "></div>
                <div className="w-[100%] h-[35%]  flex justify-start items-center"><p className="text-stone-600 leading-[33px] font-[500] !mt-[2px]">هر یک از مصرف‌کنندگان محصولات چای و چای کیسه‌ای گلستان می‌توانند با ارسال کد قرعه‌کشی روی بسته به شماره 30007405 در قرعه کشی‌های دوره‌ای گلستان شرکت کنند. 
نگهداری از بسته‌بندی محصول برای اهدای جایزه الزامی است.</p></div>
                <div className="w-[100%] h-[14%] "></div>
                <div className="w-[100%] h-[13.5%]  flex justify-start items-start"><button className=" w-[32.68%] h-[92%] bg-stone-100 border-solid border-[0.2px] border-stone-400  rounded-[8px] cursor-pointer !mt-[2px] duration-300 hover:bg-red-600 hoverTextSubMenu hover:translate-y-[-10px] active:scale-95"><span class="text-[15px] text-stone-500 duration-300 !mt-[1px] block !ml-[-1px]">اطلاعات بیشتر</span></button></div>
                <div className="w-[100%] h-[0.1%]"></div>
            </div>
        </div>
     );
}
 
export default Paragraph;