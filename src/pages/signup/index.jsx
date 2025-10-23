import { Image } from "primereact/image";
import { Link } from "react-router-dom";
import EditProfileImage from "../../components/profile/EditProfileImage";
import { Divider } from "primereact/divider";
import EditProfileForm from "../../components/forms/EditProfileForm";
import OnBoarding from "../../components/forms/auth/Onboarding";
const Signup = () => {
  return (
    <main className="signup-page bg-page-grey flex items-center justify-center">
      <div className="container">
        <div className="row justify-center py-16">
          <div className="col md:w-9/12">
            <div className="componentOutline p-[30px]">
              <form>
                <EditProfileImage isSignup={true}/>
                <Divider
                  className="!my-[30px] "
                  pt={{ content: { className: "bg-border-grey" } }}
                />
                <OnBoarding />
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Signup;
