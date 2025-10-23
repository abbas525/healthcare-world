const NoRequest = () => {
  return (
    <div className="feed p-5 componentOutline min-h-[230px] flex items-center justify-center">
      <div className="text-center">
        <img
          src="/images/pages/no-request.png"
          alt="no-post"
          className="w-[200px] h-auto"
        />
        <div>
          <h3 className="text-base font-medium text-secondary-text">
            No Request
          </h3>
          <p className="text-[13px] text-color-grey">
            You have zero Friend Request
          </p>
        </div>
      </div>
    </div>
  );
};

export default NoRequest;
