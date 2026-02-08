const AcardeonBtn = () => {
    function test(){
        let acardeonP3=document.querySelector(".acardeonP3")
        acardeonP3.classList.toggle("h-[2120px]")
        acardeonP3.classList.toggle("h-auto")
    }
    return ( 
        <div className="w-[1098px] !mr-[15px] h-[70px]  flex justify-center items-center">
            <div className="w-[2.7%] h-[40%] rounded-[20px]  duration-300 hover:translate-y-[-10px] hover:scale-110 active:scale-100  flex justify-center items-center  hover:rotate-x-180" onClick={test}><span className="fa fa-angle-up !text-2xl text-slate-800"></span></div>
        </div>
     );
}
 
export default AcardeonBtn;