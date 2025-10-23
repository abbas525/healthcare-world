const NoSearchFound = () => {
    return ( 
        <main className="bg-white rounded-[5px] border border-[#E7EAF3B3] p-5 pb-10 h-screen flex justify-center items-center">
        <div className="text-center flex flex-col items-center gap-y-10">
          <img
            src="/images/pages/no-search-found.png"
            alt="no search found"
            className="w-[140px] h-auto"
          />
          <div>
            <h3 className="text-base font-medium text-secondary-text">
            Search Not found
            </h3>
            <p className="text-[13px] text-color-grey">
            No results matched your search
            </p>
          </div>
        </div>
      </main>
     );
}
 
export default NoSearchFound;