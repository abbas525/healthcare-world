import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { useState } from "react";

const PreviewPoll = () => {
    const [value, setValue] = useState("");
    return ( 
        <div>
            <InputTextarea
                autoResize
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="resize-none rounded-none border-none focus:shadow-none w-full h-full mb-8"
                placeholder="What do you want to talk about?"
              />

              <div className="content-preview border border-border-grey  p-5">
                <p className="text-[13px] text-secondary-text">How often do you schedule and attend routine check-ups with your primary physician, and what factors influence your decision to seek medical care?</p>
                <ul className="space-y-3 mt-4">
                    <li className="text-[13px] border border-border-grey p-[10px] rounded-[5px]">I visit my primary care physician once a year.</li>
                    <li className="text-[13px] border border-border-grey p-[10px] rounded-[5px]">I schedule and attend check-ups every 6 months.</li>
                    <li className="text-[13px] border border-border-grey p-[10px] rounded-[5px]">I rarely, if ever, visit a doctor unless absolutely necessary.</li>
                </ul>
              </div>
          
        </div>
     );
}
 
export default PreviewPoll;