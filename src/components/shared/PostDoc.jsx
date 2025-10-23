const PostDoc = () => {
  return (
    <a href="#">
      <div className="flex gap-2.5 p-2.5 bg-page-grey rounded-[5px] mt-5 items-center">
      <div className=" bg-white shrink-0 border border-[#0000000D] rounded-[3px] p-2" >
        <img src="/images/icons/docs-icon.svg" alt="docs icon" />
      </div>
      <div>
        <p className="text-[15px] font-medium text-secondary-text">
          Health Report.pdf
        </p>
        <p className="text-[13px] text-color-grey leading-[20px] tracking-tight flex items-center">
          2MB
          <span className="bg-color-grey size-[3px] inline-block rounded-full mx-1.5"></span>
          Urologist
        </p>
      </div>
      <span className="ml-auto mr-2.5">
        <i className="pi pi-download text-primary text-[24px]"></i>
      </span>
    </div>
    </a>
  );
};

export default PostDoc;
