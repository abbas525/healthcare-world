const NoPostFound = () => {
  return (
    <div className="feed p-5 componentOutline h-screen flex items-center justify-center">
      <div className="text-center">
        <img
          src="/images/pages/no-post.png"
          alt="no-post"
          className="w-[265px] h-auto"
        />
        <div>
          <h3 className="text-base font-medium text-secondary-text">
            No Posts Yet
          </h3>
          <p className="text-[13px] text-color-grey">
            Check back later for posts!
          </p>
        </div>
      </div>
    </div>
  );
};

export default NoPostFound;
