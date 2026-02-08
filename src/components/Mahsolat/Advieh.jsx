import Button from "../button/Button";
import Advieh from "../../dist/images/Mahsolat/3.png"
const Adiveh = () => {
  return (
    <div className="w-[100%] h-[400px] specialBackground flex justify-center items-center">
      <div className="w-[675px] h-[245px]  !ml-[8px] !mt-[-15px] flex flex-row flex-wrap">
        <div className="w-[31.6%] h-[100%]  flex flex-col flex-wrap">
          <div className="w-[100%] h-[21%] "></div>
          <div className="w-[100%] h-[11%]  flex justify-start items-center">
            <span className="text-[28px] !mr-[3px] text-red-500">
              ادویه و چاشنی
            </span>
          </div>
          <div className="w-[100%] h-[11%] "></div>
          <div className="w-[100%] h-[9%]  flex justify-center items-center">
            <span className="text-[20px] !ml-[-21.2px]  !mt-[2px] text-stone-800">
              طعم‌دهنده‌های درجه یک
            </span>
          </div>
          <div className="w-[100%] h-[13.2%] "></div>
          <div className="w-[100%] h-[16%]  flex justify-start items-center">
               <Button/>
          </div>
        </div>
        <div className="w-[29.1%] h-[100%] "></div>
        <div className="w-[39.3%] h-[100%]  flex justify-center items-center"><img src={Advieh} className="scale-[1.145] !mr-[2px] !mt-[-2px]" alt="" /></div>
      </div>
    </div>
  );
};

export default Adiveh;
