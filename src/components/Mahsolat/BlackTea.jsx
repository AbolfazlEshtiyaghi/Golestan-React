import BllackTeaImg from "../../dist/images/Mahsolat/12.png"
const BlackTea = () => {
  return (
    <div className="w-[100%] h-[380px] bg-stone-50 flex justify-center items-center">
      <div className="w-[530px] h-[280px] !ml-[10px] !mt-[-3px] flex flex-row items-center">
        <div className="w-[40.6%] h-[100%] flex justify-center items-center">
            <img src={BllackTeaImg} className="scale-[1.07] !mr-[4px]" alt="" />
        </div>
        <div className="w-[21.2%] h-[100%] "></div>
        <div className="w-[38.2%] h-[57%]  !mt-[40px] flex flex-col flex-wrap">
          <div className="w-[100%] h-[22.5%] flex justify-center items-start">
            <span className="text-red-600 text-[28px] !mr-[-5px]">
              محصولات توینینگز
            </span>
          </div>
          <div className="w-[100%] h-[17.5%]"></div>
          <div className="w-[100%] h-[13%]  flex justify-start items-end ">
            <span className="text-[19px] !mb-[-1.5px] !mr-[9px]">
              ۳۰۰ سال تجربه
            </span>
          </div>
          <div className="w-[100%] h-[19%] "></div>
          <div className="w-[100%] h-[25%]  flex justify-center items-center">
             <button className="w-[130px] h-[40px] rounded-[5px] duration-300 hover:bg-yellow-700 !ml-[65px] hover:translate-y-[-10px] bg-stone-100 border-solid  border-stone-600 border-[0.1px] hoverTextSubMenu"><span className="text-[14px] text-stone-800 duration-300">اطلاعات بیشتر</span></button>
          </div>
          <div className="w-[100%] h-[3%] "></div>
        </div>
      </div>
    </div>
  );
};

export default BlackTea;
