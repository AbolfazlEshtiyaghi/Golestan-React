import Button from "../button/Button";
import ZaferanImg from "../../dist/images/Mahsolat/5.png"
const Zaferan = () => {
    return ( 
        <div className="w-[100%] h-[400px] bg-[#cde4b0] flex justify-center items-center">
            <div className="w-[710px] h-[240px]  !mt-[-10px] !ml-[55px] flex flex-row flex-wrap">
                <div className="w-[35.2%] h-[100%]  flex flex-col flex-wrap">
                    <div className="w-[100%] h-[21%] "></div>
                    <div className="w-[100%] h-[14%]  flex justify-start items-center">
                        <span className="text-[27px] scale-[1.04] text-red-600 !mr-[6px] !mt-[3px]">زعفران و زرشک گلستان</span>
                    </div>
                    <div className="w-[100%] h-[11%] "></div>
                    <div className="w-[100%] h-[8%]  flex justify-start items-center">
                        <span className="text-[18px] !mr-[2px]">سوغات خراسان</span>
                        </div>
                    <div className="w-[100%] h-[14%] "></div>
                    <div className="w-[100%] h-[16.4%]  flex justify-start items-center">
                        <div className="!mr-[8px] !mb-[2px]"><Button/></div>
                    </div>
                </div>
                <div className="w-[20.9%] h-[100%] "></div>
                <div className="w-[43.9%] h-[100%]  flex justify-center items-center"><img src={ZaferanImg} alt="Zaferan" className="scale-[1.06] !mr-[2px]" /></div>
            </div>
        </div>
     );
}
 
export default Zaferan;