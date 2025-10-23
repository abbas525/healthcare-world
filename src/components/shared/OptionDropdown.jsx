import React, { forwardRef } from "react";
import { OverlayPanel } from "primereact/overlaypanel";

const OptionDropdown = forwardRef(({ children, top }, ref) => {
  
  return (
    <>
      <OverlayPanel
       
        ref={ref}
        className={`componentOutline before:content-none  ${top ? '!top-[73px]' : '!origin-left'}`}
        pt={{
          content: { className: "!p-0 w-full" },
        }}
      >
        {children}
      </OverlayPanel>
    </>
  );
});

export default OptionDropdown;
