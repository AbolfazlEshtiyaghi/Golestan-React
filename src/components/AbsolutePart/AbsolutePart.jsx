import Hospital from "../../dist/images/Hospitalimg/Hospital.png"
const AbsolutePart = () => {
    return ( 
        <div className="w-[100%] h-[620px] bg-[#105153] flex flex-col flex-wrap">
            <div className="w-[100%] h-[45.4%]  flex justify-center items-end border-solid border-cyan-800 border-b-[1px]">
                <span className="text-stone-100 text-[18px] !mr-[16px] !mb-[10px]"
                >مسئوليت‌های اجتماعی شركت گلستان
                </span>
            </div>
            <div className="w-[100%] h-[12%]  flex justify-center items-center">
                <div className="w-[19%] h-[100%]  !mr-[16px] flex flex-col flex-wrap">
                    <div className="w-[100%] h-[19%]  "></div>
                    <div className="w-[100%] h-[38%]  flex flex-row justify-between">
                        <div className="w-[59.5%] h-[100%]  flex justify-center items-end"><span className="text-[19.7px] !mb-[-5px] z-10 speacialColor2 scale-[1.02]  !mr-[1px] ">Social Responsibility</span></div>
                        <div className="w-[38%] h-[100%] flex justify-center items-center"><span className="text-[30px] !mt-[4px] !mr-[-1px] speacialColor">Golestan</span></div>
                    </div>
                    <div className="w-[100%] h-[42%]  flex justify-center items-end"><span className="text-[17px] !mb-[-8px] text-stone-300">Mahdi Hospital</span></div>
                </div>
            </div>
            <div className="w-[100%] h-[39.2%]  flex justify-center items-center relative">
                <div className="w-[23.2%] h-[344px]  absolute left-[37.9%] top-[7%]"><img src={Hospital} className="w-[100%] h-[100%] " alt="" /></div>
            </div>
            <div className="w-[100%] h-[3.4%] speacialColor3"></div>
        </div>
     );
}
 
export default AbsolutePart;