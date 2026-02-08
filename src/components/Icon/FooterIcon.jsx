const FooterIcon = () => {
    return ( 
        <div className="w-[100%] h-[95px] specialBackground flex justify-center items-center">
            <div className="w-[20%] h-[52%]  flex flex-row !mr-[15px] justify-center items-center gap-[10px]">
                <div className="w-[15%] h-[100%] bg-stone-400 rounded-[60%] duration-300 hover:translate-y-[-20px] flex justify-center items-center hover:bg-blue-600"><span className="text-[35px] font-bold text-stone-100 !mr-[1px] !mt-[5px]">f</span></div>
                <div className="w-[15%] h-[100%] bg-stone-400 rounded-[60%] flex justify-center items-center duration-300 hover:bg-sky-600 hover:translate-y-[-20px]">
                    <span className="text-[30px] font-bold text-stone-100 !mr-[1px] !mt-[5px]">in</span>
                </div>
                <div className="w-[15%] h-[100%] bg-stone-400 rounded-[60%] duration-300 hover:bg-red-700 hover:translate-y-[-20px] flex justify-center items-center"><span className="fa fa-instagram  !text-4xl text-slate-100"></span></div>
                <div className="w-[15%] h-[100%] bg-stone-400 rounded-[60%] duration-300 hover:translate-y-[-20px] flex justify-center items-center hover:bg-blue-600"><span className="fa fa-telegram  !text-4xl text-slate-100"></span></div>
                <div className="w-[15%] h-[100%] bg-stone-400 rounded-[60%] duration-300 hover:translate-y-[-20px] flex justify-center items-center hover:bg-pink-500"><span className="fa fa-spotify !text-4xl text-slate-100"></span></div>
                <div className="w-[15%] h-[100%] bg-stone-400 rounded-[60%] duration-300 hover:translate-y-[-20px] flex justify-center items-center hover:bg-green-600">  <span className="text-[28px] font-bold text-stone-100 !mr-[1px] !mt-[5px]">GL</span></div>
            </div>
        </div>
     );
}
 
export default FooterIcon;