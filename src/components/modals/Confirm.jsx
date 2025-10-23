const Confirm = ({message}) => {
    return ( 
        <div className="componentOutline w-[300px] p-5 !border-0"> 
            <div className="flex flex-col items-center justify-center">
                {/* <p className="text-base font-semibold text-[#D60101]">Delete Post?</p> */}
                <p className="text-sm ">{message}</p>
            </div>
        </div>
     );
}
 
export default Confirm;