import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { useState } from "react";

const CreatePoll = () => {
    const [value, setValue] = useState("");
    return ( 
        <form>
            <InputTextarea
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="resize-none focus:shadow-none w-full h-[140px] mb-5"
              placeholder="Add Question..."
            />
             <div className="form-group mb-5">
                    <label htmlFor="Name" className="form-label">
                      Option 1
                    </label>
                    <InputText
                      type="text"
                      id="name"
                      name="name"
                      className="form-input w-full"
                      placeholder="Enter Name"
                    />
                  </div>
                  <div className="form-group mb-5">
                    <label htmlFor="Name" className="form-label">
                      Option 2
                    </label>
                    <InputText
                      type="text"
                      id="name"
                      name="name"
                      className="form-input w-full"
                      placeholder="Enter Name"
                    />
                  </div>

                  <Button label="Add Option" icon="pi pi-plus text-primary" size="small" className="action secondary !border-primary  !px-[11px] !py-[6px]"
                  pt={{
                    label:{className:"text-primary !font-medium"}
                  }}/>
        </form>
     );
}
 
export default CreatePoll;