import Button from "../button/Button";
import NodelImg from "../../dist/images/Mahsolat/10.png"
const Nodel = () => {
  return (
    <div className="w-[100%] h-[380px] bg-[#105153] flex justify-center items-center">
      <div className="w-[465px] h-[220px] flex flex-row flex-wrap items-center  !ml-[81px] !mt-[43px]">
        <div className="w-[48%] h-[100%]  flex justify-center items-center">
            <img src={NodelImg} className="scale-[1.436] !mt-[6px]" alt="" />
        </div>
        <div className="w-[22.6%] h-[100%] "></div>
        <div className="w-[29.4%] h-[68%]  flex flex-col flex-wrap">
          <div className="w-[100%] h-[21.4%]  flex justify-start items-end">
            <span className="text-[28px] !mb-[-3px] text-stone-100">
                هاتی نودل
            </span>
          </div>
          <div className="w-[100%] h-[16.3%]"></div>
          <div className="w-[100%] h-[12.2%]  flex justify-center items-end"><span className="text-orange-200 text-[19px] !ml-[4px] !mb-[-5px]">یک غذای کامل</span></div>
           <div className="w-[100%] h-[21.9%] "></div>
        <div className="w-[100%] h-[28.2%] flex justify-center items-center ">
           <div className="scale-[1.02] !mr-[3px] !mb-[1px]">
             <Button/>
           </div>
        </div>
        </div>
       
      </div>
    </div>
  );
};

export default Nodel;
