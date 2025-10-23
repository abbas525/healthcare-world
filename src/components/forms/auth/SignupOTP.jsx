import React, { useState } from "react";
import { InputOtp } from "primereact/inputotp";
import { Link } from "react-router-dom";

export default function SignupOTP({isModal}) {
  const [token, setTokens] = useState();

  return (
    <main className="otp-signup bg-page-grey flex items-center justify-center">
      <div className="container">
        <div className={`row justify-center ${!isModal && 'py-16'}`}>
          <div className={`col ${isModal ? '!px-0' : 'sm:w-8/12 lg:w-5/12'} `}>
            <div className="bg-white rounded-[5px] py-7 px-[62px]">
              <h1 className="mb-2.5 text-center">OTP Verification</h1>
              <p className="text-base text-color-grey">
                We have sent the verification code to your email address.
              </p>

              <InputOtp
                value={token}
                onChange={(e) => setTokens(e.value)}
                integerOnly
                pt={{
                  root: { className: "flex justify-center gap-[14px] my-12" },
                }}
              />

              <button className="action primary w-full">Verify OTP</button>

              <div className="form-footer text-center mt-6">
                <span className="text-[13px]">
                Didn’t Receive OTP?{" "}
                  <Link to="/signup" className="text-primary font-medium">
                  Resend <span>(0:09)</span>
                  </Link>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
