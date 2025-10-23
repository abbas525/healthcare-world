

import { Image } from 'primereact/image';
import { Link } from 'react-router-dom';
import SignupOTP from '../../components/forms/auth/SignupOTP';


const Login = () => {
  return (
    <main className="login-page bg-page-grey flex items-center justify-center">
      <div className="container">
        <div className="row justify-center py-16">
          <div className="col sm:w-8/12 lg:w-5/12">
            <div className="site-logo flex justify-center mb-10">
           <Link to="/">
           <Image src="/images/logos/site-logo.svg" alt="Image" />
           </Link>
            </div>
            <div className="bg-white rounded-[5px] py-7 px-[62px]">
             
              <h1 className="mb-10 text-center">Login</h1>

                <div className="social-logins">
                <Link to="/login/login-with-phone" className="action !font-medium !px-[20px] !py-[12px] bg-page-grey mb-2.5 text-secondary-text flex items-center !text-sm">
                    <img src="/images/logos/login-icon.svg" alt="Login icon" />
                    <span className="mx-auto">
                    Continue with Email / Phone</span>
                  </Link>
                  <a href="#" className="action !font-medium !px-[20px] !py-[12px] bg-page-grey mb-2.5 text-secondary-text flex items-center !text-sm">
                    <img src="/images/logos/apple-icon.svg" alt="Apple icon" />
                    <span className="mx-auto">
                    Continue with Apple</span>
                  </a>
                  <a href="#" className="action !font-medium !px-[20px] !py-[12px] bg-page-grey mb-2.5 text-secondary-text flex items-center !text-sm">
                    <img src="/images/logos/fb-icon.svg" alt="Facebook icon" />
                    <span className="mx-auto">
                    Continue with Facebook</span>
                  </a>
                  <a href="#" className="action !font-medium !px-[20px] !py-[12px] bg-page-grey mb-2.5 text-secondary-text flex items-center !text-sm">
                   <img src="/images/logos/x-icon.svg" alt="Twitter icon" /> <span className="mx-auto">Continue with Twitter</span>
                  </a>
                  <a href="#" className="action !font-medium !px-[20px] !py-[12px] bg-page-grey mb-2.5 text-secondary-text flex items-center !text-sm">
                   <img src="/images/logos/insta-icon.svg" alt="Instagram icon" /> <span className="mx-auto">Continue with Instagram</span>
                  </a>
                </div>

                <div className="form-footer text-center mt-6">
                  <p className='mb-10 text-color-grey text-xs'>By continuing with an account located in <Link to="#" className='text-black'> United States</Link>, you agree to our <Link to="#" className='text-black'>Terms of Service</Link> and acknowledge that you have read our <Link to="#" className='text-black'>Privacy Policy</Link>.
                  </p>
                  <span className="text-[13px]">Don’t have an account yet? <Link to="/signup" className="text-primary font-medium">Sign up here</Link></span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </main>
    // <SignupOTP />
  );
}

export default Login;