import gray from "../../dist/images/fourImage/gray.png"
import red from "../../dist/images/fourImage/red.png"
import yellow from "../../dist/images/fourImage/yellow.png"
import green from "../../dist/images/fourImage/green.png"
const FourPart = () => {
    return ( 
       
        <div className="w-[100%] h-[250px]  flex justify-center items-center">
            <div className="w-[47%] h-[100%]  !mr-[18px] flex flex-row flex-wrap">
                <div className="w-[23%] h-[100%]  flex flex-col flex-wrap">
                    <div className="w-[100%] h-[74%] bg-sky-600">
                        <img src={gray} alt="" />
                    </div>
                    <div className="w-[100%] h-[26%]  flex justify-center items-center border-solid border-b-[1px] border-stone-400"><span className="text-stone-500 !mt-[-4px]">سرمایه انسانی</span></div>
                </div>
                <div className="w-[2.5%] h-[100%] "></div>
                <div className="w-[23.1%] h-[100%]  flex flex-col flex-wrap">
                    <div className="w-[100%] h-[74%] bg-sky-600">
                        <img src={red} alt="" />
                    </div>
                    <div className="w-[100%] h-[26%]  flex justify-center items-center border-solid border-b-[1px] border-stone-400"><span className="text-stone-500 !mt-[-4px] !mr-[1px]">مراكز فروش</span></div>
                </div>
                <div className="w-[2.5%] h-[100%] "></div>
                <div className="w-[23.1%] h-[100%]  flex flex-col flex-wrap">
                    <div className="w-[100%] h-[74%] bg-sky-600">
                        <img src={yellow} alt="" />
                    </div>
                    <div className="w-[100%] h-[26%]  flex justify-center items-center border-solid border-b-[1px] border-stone-400"><span className="text-stone-500 !mr-[1px] !mt-[-4px]">محصولات گلستان</span></div>
                </div>
                <div className="w-[2.5%] h-[100%] "></div>
                     <div className="w-[23.2%] h-[100%]  flex flex-col flex-wrap">
                    <div className="w-[100%] h-[74%] bg-sky-600">
                        <img src={green} alt="" />
                    </div>
                    <div className="w-[100%] h-[26%]  flex justify-center items-center border-solid border-b-[1px] border-stone-400"><span className="text-stone-500 !mr-[1px] !mt-[-4px]">مشتریان گلستان</span></div>
                </div>
            </div>
        </div>
     );
}
 
export default FourPart;