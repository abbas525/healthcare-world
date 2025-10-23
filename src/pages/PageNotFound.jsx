import Header from "../components/header/Header";

const NotFoundPage = () => {
    return ( 
        <div>
            <Header />

            <div id="404page" className="mt-5 pt-[77px] h-screen ">
                <div className="container">
                    <div className="row items-center flex-col-reverse md:flex-row gap-y-8">
                        <div className="col md:w-6/12">
                            <div className="flex flex-col text-left">
                                <h1 className="text-[100px] md:text-[200px] font-semibold text-primary leading-none mb-[40px]">404</h1>
                                <h2 className="text-[2.5rem] text-secondary-text font-extrabold leading-[44px] mb-5">Page Not Found</h2>
                                <p className="text-2xl text-color-grey leading-7 mb-8">Sorry, the page you’re looking for does not exist or has been moved please go back to the Home page</p>
                                <div className="text-left">
                                <button className="action primary !text-base !font-normal !min-w-[280px]">Go back Home</button>
                                </div>
                            </div>
                        </div>

                        <div className="col md:w-6/12">
                            <img src="/images/pages/pagenotfound.png" alt="pagenotfound" className=" !w-[65%] mx-auto md:ml-auto"/>
                        </div>
                        
                    </div>
                </div>
            </div>
        
        
        </div>
     );
}
 
export default NotFoundPage;