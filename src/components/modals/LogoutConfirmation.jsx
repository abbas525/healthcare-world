const LogoutConfirmation = () => {
    return ( 
        <div className="componentOutline w-[300px] p-5 !border-0"> 
            <div className="flex flex-col items-center justify-center">
               <div className="mb-4 p-3 bg-[#F0F5F7] rounded-full">
               <img src="/images/icons/logout.svg" alt="logout" className="size-10 ml-[5px]" />
               </div>
                <p className="text-base font-semibold text-[#D60101]">Logout</p>
                <p className="text-sm ">Are you sure you want to Logout? </p>
            </div>
        </div>
     );
}
 
export default LogoutConfirmation;