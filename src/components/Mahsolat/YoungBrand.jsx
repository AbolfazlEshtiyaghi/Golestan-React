import YoungBrandImg from "../../dist/images/Mahsolat/13.png";
import Button from "../button/Button";
const YoungBrand = () => {
  return (
    <div className="w-[100%] h-[250px] bg-[#cde4b0] flex justify-center items-center">
      <div className="w-[810px] h-[149px]  !mb-[14px] !mr-[50px] flex flex-row flex-wrap">
        <div className="w-[26%] h-[100%]  flex flex-col flex-wrap">
          <div className="w-[100%] h-[21%]  flex justify-center items-center">
            <span className="text-[27px] text-red-600 scale-[1.04]">
              محصولات هاتی كارا
            </span>
          </div>
          <div className="w-[100%] h-[17%] "></div>
          <div className="w-[100%] h-[16%]  flex justify-start items-center">
            <span className="text-[20px] !mr-[8.5px]">برندی جوان</span>
          </div>
          <div className="w-[100%] h-[20.5%] "></div>
          <div className="w-[100%] h-[25.5%]  flex justify-start items-center">
            <div className="!mr-[-4px]">
                <Button/>
            </div>
          </div>
        </div>
        <div className="w-[22.5%] h-[100%] "></div>
        <div className="w-[51.5%] h-[100%]  flex justify-center items-center">
          <img
            src={YoungBrandImg}
            className="scale-[1.02] !mb-[8px] !ml-[3px]"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default YoungBrand;
