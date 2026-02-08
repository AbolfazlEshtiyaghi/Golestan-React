import Button from "../button/Button";
import SugarProduct from "../../dist/images/Mahsolat/9.png"
const Sugar = () => {
    return ( 
        <div className="w-[100%] h-[380px] bg-[#cde4b0] flex justify-center items-center">
            <div className="w-[592px] h-[250px]  !ml-[167px] !mb-[18px] flex flex-row flex-wrap">
                <div className="w-[38%] h-[100%]  flex justify-center items-center">
                    <div className="w-[100%] h-[60%] !mt-[7px] flex flex-col flex-wrap">
                        <div className="w-[100%] h-[21%]  flex justify-start items-end">
                            <span className="text-red-600 text-[28px] !mb-[-5px]">قند و شكر گلستان</span>
                        </div>
                        <div className="w-[100%] h-[19%] "></div>
                        <div className="w-[100%] h-[12%]  flex justify-center items-end">
                            <span className="text-[17px] scale-[1.06] !mb-[-2px] ">
                            همنشين جدانشدنی چای و قهوه
                            </span>
                            </div>
                            <div className="w-[100%] h-[20.7%] "></div>
                            <div className="w-[100%] h-[26.8%] ">
                               <div className="!mr-[5px]">
                                 <Button/>
                               </div>
                            </div>
                    </div>
                </div>
                <div className="w-[30%] h-[100%]  "></div>
                <div className="w-[32%] h-[100%]  flex flex-row justify-center items-center">
                    <div className="w-[13%] h-[100%] "></div>
                    <div className="w-[87%] h-[100%]  flex  justify-center items-center">
                        <img src={SugarProduct} alt="" className="scale-[2.07] !mr-[96px] !mt-[27px]" />
                    </div>
                </div>
            </div>
        </div>
     );
}
 
export default Sugar;