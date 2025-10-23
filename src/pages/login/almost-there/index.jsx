const AlmostThere = () => {
    return (
      <main className="otp-signup bg-page-grey flex items-center justify-center">
        <div className="container">
          <div className="row justify-center py-8">
            <div className="col sm:w-8/12 lg:w-5/12">
              <div className="bg-white rounded-[5px] py-12 px-5 md:px-[50px]">
                <div className="text-center mb-7">
                  <img
                    src="/images/icons/login-thanks.svg"
                    className="max-w-full h-auto mx-auto"
                  />
                </div>
                <h1 className="mb-5 ">
                  Thanks, you're almost there
                </h1>
                <p className="text-base text-secondary-text mb-5">
                  Once our team is able to verify your identity and credentials,
                  you'll receive an email with your login information to activate
                  your account. Email us at <a className="text-primary" href="mailto:support@healthcare.com">support@healthcare.com</a> for any
                  questions. In the meantime, check out the latest Sermo news by
                  visiting our blog.
                </p>
                <p className="text-base text-secondary-text">We can't wait for you to join our community!</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  };
  
  export default AlmostThere;
  