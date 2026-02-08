import Button from "../button/Button";
import StickSugarImg from "../../dist/images/Mahsolat/11.png"
const StickSugar = () => {
  return (
    <div className="w-[100%] h-[400px] specialBackground flex justify-center items-center">
      <div className="w-[597px] h-[250px]  !ml-[255px] !mt-[12px] flex flex-row flex-wrap">
        <div className="w-[35.2%] h-[100%]  flex justify-center items-center">
          <div className="w-[100%] h-[60%]  !mb-[24px] flex flex-col flex-wrap">
            <div className="w-[100%] h-[21%] flex justify-start items-end">
              <span className="text-red-600 text-[28px] !mb-[-5px] !mr-[3px]">
                سایر محصولات
              </span>
            </div>
            <div className="w-[100%] h-[17%] "></div>
            <div className="w-[100%] h-[15%] flex justify-end items-center">
              <span className="text-[20px] !mb-[2px] !mr-[1px]">
                گلستان حرفه ای در طعم
              </span>
            </div>
            <div className="w-[100%] h-[20.5%] "></div>
            <div className="w-[100%] h-[25.6%]  flex justify-start items-center">
                <div className="">
                    <Button/>
                </div>
            </div>
          </div>
        </div>
        <div className="w-[36.06%] h-[100%]"></div>
        <div className="w-[28.7%] h-[100%]  flex justify-center items-center">
            <img src={StickSugarImg} className="scale-[1.99] !mr-[105px] !mt-[12px]" alt="" />
        </div>
      </div>
    </div>
  );
};

export default StickSugar;
