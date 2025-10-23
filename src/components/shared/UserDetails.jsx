const UserDetails = () => {
    return ( 
        <ul className="user-details">
        <li className="mb-5">
          <h4 className="text-[13px] text-color-grey mb-[5px]">Email</h4>
          <h5 className="text-[15px] text-secondary-text font-medium">
            <a href="mailto:Fasilnelson@gmail.com">Fasilnelson@gmail.com</a>
          </h5>
        </li>
        <li className="mb-5">
          <h4 className="text-[13px] text-color-grey mb-[5px]">Discipline</h4>
          <h5 className="text-[15px] text-secondary-text font-medium">
            Psychiatrist
          </h5>
        </li>
        <li className="mb-5">
          <h4 className="text-[13px] text-color-grey mb-[5px]">Phone Number</h4>
          <h5 className="text-[15px] text-secondary-text font-medium">
            <a href="tel:0213 999 44521">0213 999 44521</a>
          </h5>
        </li>
        <li>
          <h4 className="text-[13px] text-color-grey mb-[5px]">
            Doctor Licence ID
          </h4>
          <h5 className="text-[15px] text-secondary-text font-medium">
            121864582
          </h5>
        </li>
      </ul>
     );
}
 
export default UserDetails;