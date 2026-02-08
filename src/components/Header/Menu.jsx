const Nav = () => {
  function mouseEnterSubmenu() {
    let hoverText = document.querySelector(".hoverText");
   hoverText.lastElementChild.classList.remove("hidden")
  }
  function mouseleave() {
   let hoverText = document.querySelector(".hoverText");
   hoverText.lastElementChild.classList.add("hidden")
  }
  return (
    <div className="w-[70%] h-[30%]  cursor-pointer flex flex-row flex-wrap !mt-[20px]  !mt-[5px]">
      <nav className="w-[100%] h-[100%]  flex flex-row flex-wrap">
        <div className="w-[12.7%] h-[100%] border-solid border-[0.6px] border-stone-600 border-t-0 border-r-0 border-b-0 flex justify-start items-center ">
          <a href="../../../index.html" className="text-[16px]  text-stone-100 !mr-[3.5px]">
            صفحه اصلی
          </a>
        </div>
        <div className="w-[16.1%] h-[100%] border-solid border-[0.6px] border-stone-600 border-t-0 border-r-0 border-b-0 flex justify-center items-center duration-300 hoverText relative"
     >
          <a href="#" className="text-[16px]  text-stone-400 duration-300">
            شرکت گلستان
          </a>
          <div className="subMenu1 hidden absolute w-[11.35vw] h-[39.8vh]  bg-stone-800 z-50  top-[31px] right-[1px] flex flex-col flex-wrap">
            <div className="w-[100%] h-[14.28%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                معرفی شرکت
              </span>
            </div>
            <div className="w-[100%] h-[14.28%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                تاریخچه گلستان
              </span>
            </div>
            <div className="w-[100%] h-[14.28%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
             اخبار و اطلاعیه ها
              </span>
            </div>
            <div className="w-[100%] h-[14.28%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
              مسئولیت های اجتماعی
              </span>
            </div>
            <div className="w-[100%] h-[14.28%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                سازمان فروش
              </span>
            </div>
            <div className="w-[100%] h-[14.28%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                سازمان توزیع
              </span>
            </div>
            <div className="w-[100%] h-[14.28%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
            برندها
              </span>
            </div>
          </div>
        </div>
        <div className="w-[12.8%] h-[100%] border-solid border-[0.6px] border-stone-600 border-t-0 border-r-0 border-b-0 flex justify-start items-center duration-300 hoverText relative"
          >
          <a href="../../../Mahsolat.html" className="text-[16px]  text-stone-400 duration-300 !mr-[20px]">
            محصولات
          </a>
     <div className="subMenu1 hidden absolute w-[10.65vw] h-[68.1vh]  bg-stone-800 z-50  top-[31px] right-[1px] flex flex-col flex-wrap">
            <div className="w-[100%] h-[8.33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                چای
              </span>
            </div>
            <div className="w-[100%] h-[8.33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                ناتس
              </span>
            </div>
            <div className="w-[100%] h-[8.33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mt-[2px] !mr-[27.5px] text-stone-400">
                ادویه و چاشنی
              </span>
            </div>
            <div className="w-[100%] h-[8.33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                برنج
              </span>
            </div>
            <div className="w-[100%] h-[8.33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                زعفران و زرشک
              </span>
            </div>
            <div className="w-[100%] h-[8.33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                دمنوش
              </span>
            </div>
            <div className="w-[100%] h-[8.33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                حبوبات و غلات
              </span>
            </div>
            <div className="w-[100%] h-[8.33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                عصاره و شربت گیاهی
              </span>
            </div>
            <div className="w-[100%] h-[8.33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                قند و شکر
              </span>
            </div>
            <div className="w-[100%] h-[8.33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                هاتی نودل
              </span>
            </div>
            <div className="w-[100%] h-[8.33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                سایر محصولات
              </span>
            </div>
            <div className="w-[100%] h-[8.33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
                گل کیس
              </span>
            </div>
          </div>
        </div>
        <div className="w-[9.8%] h-[100%] border-solid border-[0.6px] border-stone-600 border-t-0 border-r-0 border-b-0 flex justify-center items-center duration-300 hoverText relative"
     >
          <a href="../../../Weblog.html" className="text-[16px]  text-stone-400 duration-300">
            وبلاگ
          </a>
          <div className="subMenu1 hidden absolute w-[10.7vw] h-[5.6vh]  bg-stone-800 z-50  top-[31px] right-[1px] flex flex-col flex-wrap">
            <div className="w-[100%] h-[100%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[28.2px] text-stone-400">
              مجله گلستان
              </span>
            </div>
            
          </div>
        </div>
        <div className="w-[12.9%] h-[100%] border-solid border-[0.6px] border-stone-600 border-t-0 border-r-0 border-b-0 flex justify-center items-center duration-300 hoverText relative"
     >
          <a href="#" className="text-[16px]  text-stone-400 duration-300">
            قرعه کشی
          </a>
        </div>
        <div className="w-[11.8%] h-[100%] border-solid border-[0.6px] border-stone-600 border-t-0 border-r-0 border-b-0 flex justify-center items-center duration-300 hoverText relative"
     >
          <a href="#" className="text-[16px]  text-stone-400 duration-300">
            استخدام
          </a>
        </div>
        <div className="w-[13.3%] h-[100%] border-solid border-[0.6px] border-stone-600 border-t-0 border-r-0 border-b-0 flex justify-center items-center duration-300 hoverText relative">
          <a href="#" className="text-[16px]  text-stone-400 duration-300">
            تماس با ما
          </a>

 <div className="subMenu1 hidden absolute w-[10.65vw] h-[17vh]  bg-stone-800 z-50  top-[31px] right-[1px] flex flex-col flex-wrap">
            <div className="w-[100%] h-[33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400">
               دفتر مرکزی
              </span>
            </div>
            <div className="w-[100%] h-[33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mr-[27.5px] text-stone-400 !mt-[3px]">
                صدای مصرف کنندگان
              </span>
            </div>
            <div className="w-[100%] h-[33%]  flex justify-start items-center  hoverTextSubMenu">
              <span className="text-[16px] duration-300 !mt-[3px] !mr-[27.5px] text-stone-400">
            ارتباط با مشترکین
              </span>
            </div>

          </div>
          
          
        </div>
                <div className="w-[10%] h-[100%]  flex justify-start items-center duration-300 hoverText relative"
     >
          <a href="#" className="text-[16px]  text-stone-400 duration-300 !mr-[20px]">
            EN
          </a>
        </div>
      </nav>
    </div>
  );
};

export default Nav;
