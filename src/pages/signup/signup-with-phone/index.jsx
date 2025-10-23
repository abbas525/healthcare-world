import "primeicons/primeicons.css";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Dialog } from 'primereact/dialog';
import { Dropdown } from "primereact/dropdown";
import { Calendar } from "primereact/calendar";
import { useState, useRef } from "react";
import { FileUpload } from "primereact/fileupload";
import { SelectButton } from "primereact/selectbutton";
import { Inplace, InplaceContent, InplaceDisplay } from "primereact/inplace";
import { classNames } from "primereact/utils";
import { Link } from "react-router-dom";
import FirstSignup from "../../../components/forms/auth/FirstSignup";
import SecondSignup from "../../../components/forms/auth/SecondSignup";

function SignupForm() {


  return (
    <main className="login-page bg-page-grey flex items-center justify-center">
      <div className="container">
        <div className="row justify-center py-16">
          <div className="col sm:w-8/12 lg:w-5/12">
            <div className="bg-white rounded-[5px] ">
              <div className="form-header p-10 !pb-2 bg-white">
                <div className="title flex items-baseline justify-between">
                  <Link to="/login">
                    {" "}
                    <i
                      className="pi pi-chevron-left"
                      style={{ color: "#1E2022", fontSize: "18px" }}
                    ></i>
                  </Link>
                  <div className="text-center">
                    <h1 className="text-[23px] font-semibold mb-4">Signup</h1>
                    <p className="text-color-grey">Add Your Personal Details</p>
                  </div>
                  <span className="text-[23px] font-semibold">1/3</span>
                </div>

                <ul className="form-progress mt-6 flex justify-between">
                  <li className="h-1 bg-border-input rounded-full w-[28%] active"></li>
                  <li className="h-1 bg-border-input rounded-full w-[28%]"></li>
                  <li className="h-1 bg-border-input rounded-full w-[28%]"></li>
                </ul>
              </div>

              <form
                id="signup-form"
                action="#"
                className=" p-10 "
              >
                {/* Step 1 starts */}
                <FirstSignup />
                {/* Step 2 starts */}
                <SecondSignup />
                <div className="form-footer text-center">
                  <Button type="button" className="action primary w-full mb-6">
                    Continue
                  </Button>

                  <span className="text-[13px]">
                    By signing up, you agree to our{" "}
                    <a href="#" className="text-primary font-medium">
                      Terms and Policies.
                    </a>
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default SignupForm;
