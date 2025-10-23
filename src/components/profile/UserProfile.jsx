




const UserProfile = () => {
    return ( 
        <div className=" flex flex-col items-center ">
                <img src="/images/avatars/avatar.png" className="w-20 h-20" alt="user profile" />
                <h3 className="text-base font-medium text-secondary-text mt-[14px]">Facil Nelson</h3>
                <p className="text-[13px] text-color-grey mt-[5px] flex items-center">Radiologist <span className="mx-1 size-[3px] rounded-full bg-color-grey block"></span>Physiotherapist</p>
            </div>
     );
}
 
export default UserProfile;