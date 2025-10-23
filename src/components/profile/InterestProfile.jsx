import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { SelectButton } from "primereact/selectbutton";
import { useState } from "react";

const InterestProfile = () => {
  const [visible, setVisible] = useState(false);
  const [interest, setInterest] = useState(null);


  const items = [
    { name: "Cardiology", value: 1 },
    { name: "Neurology", value: 2 },
    { name: "Oncology", value: 3 },
    
  ];
    return ( 
        <>
        <div className="p-5 border-b border-border-grey flex items-center justify-between">
                  <h3 className="text-base font-semibold ">Interest</h3>
                  <div className="flex gap-2.5">
                    <button type="button" onClick={() => setVisible(true)}>
                      <img src="/images/icons/plus-icon.svg" alt="Add Icon" />
                    </button>
                  </div>
                </div>
                <div className="p-5">
                  <SelectButton
                    value={interest}
                    onChange={(e) => setInterest(e.value)}
                    optionLabel="name"
                    options={items}
                    multiple
                    className="flex flex-wrap gap-y-3"
                    pt={{
                      button: {
                        className: "!rounded-full mr-2 !px-3 !py-1.5 !border",
                      },
                      label: { className: "font-normal text-sm" },
                    }}
                  />

                  <Dialog
                    draggable={false}
                    header="Add Interest"
                    visible={visible}
                    footer={
                      <Button
                        className="bg-primary dark:bg-primary border-primary text-sm text-white !py-2"
                        label="Add"
                        onClick={() => setVisible(false)}
                        autoFocus
                      />
                    }
                    onHide={() => {
                      if (!visible) return;
                      setVisible(false);
                    }}
                    pt={{
                      mask: { className: "!bg-transparent z-10 " },
                      root: { className: "w-[80vw] md:w-[34vw]" },
                      content: { className: "pb-4" },
                    }}
                  >
                    <InputText className="form-input" />
                  </Dialog>
                </div>
        </>
     );
}
 
export default InterestProfile;