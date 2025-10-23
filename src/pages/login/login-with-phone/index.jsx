import { Button } from "primereact/button";
import { Image } from "primereact/image";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Link } from "react-router-dom";
import { useState } from "react";

import 'primeicons/primeicons.css';
        

const LoginPhone = () => {
    const [value, setValue] = useState('');

    return ( 
        <main className="login-phone bg-page-grey flex items-center justify-center">
        <div className="container">
          <div className="row justify-center py-16">
            <div className="col sm:w-8/12 lg:w-5/12">
              <div className="bg-white rounded-[5px] p-10">
                <div className="mb-10 heading flex items-center">
               <Link to="/login"> <i className="pi pi-chevron-left" style={{color:"#1E2022", fontSize:"18px"}}></i></Link>
                <h1 className="text-center mx-auto">Login</h1>
                </div>
                <form id="login-form" action="#" className="mt-8">
                <div className="form-group mb-6">
                  <label htmlFor="Phone" className="form-label !flex justify-between items-center">Phone Number
                   <Link to="/login/login-with-email" className="!mb-0 form-label text-secondary-text !font-normal underline">Login with email</Link>
                  </label>
                  <InputText
                    type="text"
                    id="Phone"
                    name="phone"
                    placeholder="Enter Phone"
                    className="form-input w-full"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="Password" className="form-label">Password</label>
                 <Password 
                 className="w-full !block"
                 id="Password"
                 name="password"
                 placeholder="Enter Password"
                 pt={{
                    input: {className: 'form-input w-full'}
                 }}
                 value={value} onChange={(e) => setValue(e.target.value)} toggleMask />
       
                </div>

                <div className="forgot-pass  text-center">
                  <Button type="button" className="action primary w-full my-6">Login</Button>
                  <Link href="#" className="font-semibold block underline text-base text-secondary-text text-c">Forgot Password?</Link>
                </div>
              </form>
                  <div className="form-footer text-center mt-10">
                  <span className="text-[13px]">Don’t have an account yet? <Link to="/signup" className="text-primary font-medium">Sign up here</Link></span>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </main>
     );
}
 
export default LoginPhone;