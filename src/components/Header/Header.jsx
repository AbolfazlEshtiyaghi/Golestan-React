
import Logo from "./logo";
import Nav from "./Menu";

const Header = () => {
    function scrollTop(){
   window.scrollTo({
     top:0,
     behavior:"smooth"
   })
    }
    return ( 
        <header className="w-[100%] h-[100px] bg-stone-900 flex flex-row flex-wrap sticky top-0 z-50">
          
            <div className="w-[33%] h-[100%]  flex  justify-end items-center relative">
              <Logo/>
            </div>
            <menu className="w-[67%] h-[100%] flex justify-start items-center">
                <div className="space w-[1.2%] h-[50%]"></div>
             <Nav/>
            </menu>
            

        
        <a href="#top" className="fixed w-[45px] h-[45px]  left-[20px] bottom-[21px] flex justify-center items-center duration-300 hover:bg-red-600 hover:scale-95 hover:translate-y-[-10px] opacity-75 hover:rounded-[50%] hover:opacity-50 bg-stone-500 flex justify-center items-center " onClick={scrollTop}>
          <span className="fa fa-angle-up !text-[26px] text-slate-100 !mb-[5px] !ml-[1px]"></span>
        </a>
        </header>
     );
}
 
export default Header;