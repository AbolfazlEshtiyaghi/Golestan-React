import teaImage from "../../dist/images/teaLogo/tea-logo.png"
const TeaImage = () => {
    return ( 
        <div className="w-[50%] h-[100%] flex justify-center items-center">
            <div className="w-[50%] h-[70%] !mr-[55px]  !mt-[-15px]">
                <img src={teaImage} alt="TEA" className="w-[500px] scale-[1.37] !mr-[40px] block !mt-[22px]" />
            </div>
        </div>
     );
}
 
export default TeaImage;