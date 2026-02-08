const Text3 = () => {
    return ( 
        <div className="w-[100%] h-[430px]  flex flex-col justify-center items-center">
            <div className="w-[100] h-[55px]"></div>
            <div className="w-[39%] h-[70%]  flex flex-col !mr-[20px] flex-wrap">
                <div className="w-[100%] h-[12%]  flex justify-start items-center">
                    <span className="text-red-500 text-[20px] !mt-[10px] !mr-[1px] font-bold">رکن اول غذای ایرانی</span>
                    </div>
                    <div className="w-[100%] h-[11%] "></div>
                    <div className="w-[100%] h-[40.7%]  flex justify-center items-center">
                        <p className="leading-[35px] text-[14.9px] text-stone-600">مرغوب‌ترین برنج دنیا، برنج ایران است و بهترین نوع برنج ایرانی،‌ طارم و هاشمی. این برنج‌ها از بهترین شالیزارهای مازندران برداشت شده، پس از كنترل كیفیت در آزمایشگاه‌های تخصصی گلستان وارد چرخه بسته‌بندی و در وزن‌های مختلف به بازار عرضه می‌شوند. عطر و طعم بی‌نظیر برنج گلستان با هیچ برنج دیگری قابل مقایسه نیست. با گلستان،‌ كیفیت زندگی بالاتر از همیشه است چرا كه مشتریان گلستان؛‌ لایق بهترین‌ها هستند.</p>
                    </div>
                    <div className="w-[100%] h-[16.2%] "></div>
                    <div className="w-[100%] h-[20.1%]  flex justify-start items-start gap-[5px]"><button className="w-[140px] h-[40px] border-solid border-[1px] border-stone-300 rounded-[8px] !mt-[5px] duration-300 hover:bg-red-600 hoverTextSubMenu hover:translate-y-[-10px]"><span className="text-[15px] text-stone-500">محصولات برنج</span></button><button className="w-[145px] h-[40px] border-solid border-[1px] border-stone-300 rounded-[8px] !mt-[5px] duration-300 hover:bg-red-600 hoverTextSubMenu hover:translate-y-[-10px]"><span className="text-[15px] text-stone-500">آشپزخانه گلستان</span></button></div>
            </div>
            <div className="w-[100%] h-[20%] "></div>
        </div>
     );
}
 
export default Text3;