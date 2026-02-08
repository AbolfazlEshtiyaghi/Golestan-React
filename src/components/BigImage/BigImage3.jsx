import Big3 from "../../dist/images/bigImage/Big3.png"
const BigImage3 = () => {
    return (  <div className="w-[100%] h-[70vh] bg-amber-200 flex flex-col">
                <div className="w-[100%] h-[96%] bg-sky-700 flex justify-center items-center !object-cover"><img src={Big3} className="w-[100%] h-[100%] object-cover" alt="" /></div>
                <div className="w-[100%] h-[4%] relative">
                    <div className="absolute w-[300px] h-[100px] bg-red-600 bottom-[0px] left-[54%] flex flex-col">
                         <div className="w-[100%] h-[50%]  flex justify-start items-center"><span className="text-[30px] !mr-[40px] !mt-[5px] text-stone-100">پسته گلستان</span></div> 
                         <div className="w-[100%] h-[50%]  flex justify-start items-center"><span className="text-stone-100 !mr-[45px] !mb-[8px]">معرفی محصول</span></div> 
                        
                    </div>
                </div>
            </div> );
}
 
export default BigImage3;