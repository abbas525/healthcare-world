const ProfileHeader = ({actions}) => {
    return ( 
        <div className="container">
            <div className="row py-5 items-center justify-between">
              <div className="col xxs:w-7/12 sm:w-5/12">
                <div class=" flex items-center gap-x-[16px]">
                  <img
                    src="/images/avatars/avatar.png"
                    class="w-[100px] h-[100px] shrink-0"
                    alt="user profile"
                  />
                 <div>
                    <h3 class="text-lg font-semibold text-secondary-text">
                        Facil Nelson
                    </h3>
                    <p class="text-[13px] text-color-grey">
                        Gynecologist
                    </p>
                 </div>
                </div>
              </div>
                <div className="col xxs:w-5/12 sm:w-4/12">
                <div className="actions flex gap-x-2.5 justify-end">
                      {actions}
              </div>
                </div>
              
            </div>
          </div>
     );
}
 
export default ProfileHeader;