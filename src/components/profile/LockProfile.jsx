const LockProfile = () => {
  return (
    <div className="componentOutline p-5 flex gap-x-4">
      <div className="rounded-md bg-primary size-[42px] shrink-0">
        <img src="/images/icons/lock.svg" alt="Lock" className="p-[9px]" />
      </div>

      <div>
        <h4 className="text-base font-semibold">Mike Locked his profile</h4>
        <p className="text-[13px] text-color-grey">
          Only his friends can see what he shares on his profile.
        </p>
      </div>
    </div>
  );
};

export default LockProfile;
