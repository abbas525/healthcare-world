import { RadioButton } from "primereact/radiobutton";
import { useState } from "react";
import { ProgressBar } from "primereact/progressbar";
const PollProgress = () => {
  const [option, setOption] = useState("");
  const [value, setValue] = useState(20);

  return (
    <form action="" className="space-y-2">
     <p className="text-[13px] text-secondary-text mb-4">
          How often do you schedule and attend routine check-ups with your
          primary physician, and what factors influence your decision to seek
          medical care?
        </p>
      <div className={`${option === 'option1' ? 'border-primary' : 'border-border-grey'} form-group mb-3 rounded-[5px] border  p-2.5`}>
        <div className="flex items-center ">
          <RadioButton
            inputId="option1"
            name="option"
            value="option1"
            onChange={(e) => setOption(e.value)}
            checked={option === "option1"}
            pt={{
              input:{className:"focus:!shadow-none"}
            }}
          />
          <label htmlFor="option1" className="text-[13px] text-secondary-text cursor-pointer">
            I schedule and attend check-ups every 6 months.
          </label>
          <span className="text-[13px] text-secondary-text ml-auto">
            {value}%
          </span>
        </div>
        <ProgressBar
          value={value}
          color="#447AFA"
          className="!h-[5px] mt-[7px] bg-[#ececec]"
          pt={{
            label: { className: "hidden" },
            value: {className:`${option === 'option1' ? '!bg-primary' : '!bg-[#cccccc]'}`}
          }}
        ></ProgressBar>
      </div>
      <div className={`${option === 'option2' ? 'border-primary' : 'border-border-grey'} form-group mb-3 rounded-[5px] border  p-2.5`}>
        <div className="flex items-center ">
          <RadioButton
            inputId="option2"
            name="option"
            value="option2"
            onChange={(e) => setOption(e.value)}
            checked={option === "option2"}
            pt={{
              input:{className:"focus:!shadow-none"}
            }}
          />
          <label htmlFor="option2" className="text-[13px] text-secondary-text cursor-pointer">
            I schedule and attend check-ups every 6 months.
          </label>
          <span className="text-[13px] text-secondary-text ml-auto">
            {value}%
          </span>
        </div>
        <ProgressBar
          value={value}
          color="#447AFA"
          className="!h-[5px] mt-[7px] bg-[#ececec]"
          pt={{
            label: { className: "hidden" },
            value: {className:`${option === 'option2' ? '!bg-primary' : '!bg-[#cccccc]'}`}
          }}
        ></ProgressBar>
      </div>
      <div className={`${option === 'option3' ? 'border-primary' : 'border-border-grey'} form-group mb-3 rounded-[5px] border  p-2.5`}>
        <div className="flex items-center ">
          <RadioButton
            inputId="option3"
            name="option"
            value="option3"
            onChange={(e) => setOption(e.value)}
            checked={option === "option3"}
            pt={{
              input:{className:"focus:!shadow-none"}
            }}
          />
          <label htmlFor="option3" className="text-[13px] text-secondary-text cursor-pointer">
            I schedule and attend check-ups every 6 months.
          </label>
          <span className="text-[13px] text-secondary-text ml-auto">
            {value}%
          </span>
        </div>
        <ProgressBar
          value={value}
          color="#447AFA"
          className="!h-[5px] mt-[7px] bg-[#ececec]"
          pt={{
            label: { className: "hidden" },
            value: {className:`${option === 'option3' ? '!bg-primary' : '!bg-[#cccccc]'}`}
          }}
        ></ProgressBar>
      </div>
    </form>
  );
};

export default PollProgress;
