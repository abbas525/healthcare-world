import { InputTextarea } from "primereact/inputtextarea";

const AboutProfile = ({ handleModal }) => {
 
  let contentTemplate = (
          <div>
            <h4 className="text-sm font-medium mb-2">Bio</h4>
            <InputTextarea
                className="form-input w-full p-[23px] !h-auto text-[14px] resize-none text-secondary-text focus:shadow-none !focus:outline-none"
                rows={9}
              />
              <div className="flex justify-end"><span className="text-[13px] text-color-grey">272/2,500</span></div>
          </div>
        )

    return ( 
        <>
         <div className="p-5 border-b border-border-grey flex items-center justify-between">
                  <h3 className="text-base font-semibold ">About</h3>
                  <button type="button" onClick={() => handleModal('Edit About', contentTemplate)}>
                    <img
                      src="/images/icons/edit-icon-dark.svg"
                      alt="Edit Icon"
                    />
                  </button>
                </div>
                <div className="p-5">
                  <p className="text-[13px] text-secondary-text">
                    As an experienced radiologist specializing in diagnostic
                    imaging, including X-rays, CT scans, MRIs, and ultrasounds,
                    I am dedicated to delivering precise and reliable diagnoses.
                    With a keen eye for detail and a strong commitment to
                    patient care, I work closely with healthcare providers to
                    interpret complex medical images and ensure that patients
                    receive accurate.
                  </p>
                </div>
        </>
     );
}
 
export default AboutProfile;