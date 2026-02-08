import Paragraph from "./Paragraph";
import TeaImage from "./TeaImage";

const Part1 = () => {
    return ( 
        <div className="w-[100%] h-[458px] specialBackground flex justify-center items-center">
            <div className="w-[60%] h-[100%]  flex flex-row flex-wrap">
                <Paragraph/>
                <TeaImage/>
            </div>
        </div>
     );
}
 
export default Part1;