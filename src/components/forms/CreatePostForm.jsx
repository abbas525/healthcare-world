import { InputTextarea } from "primereact/inputtextarea";
import { useState } from "react";

const CreatePostForm = () => {
    const [value, setValue] = useState("");
    return ( 
        <form>
            <InputTextarea
              autoResize
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="resize-none rounded-none border-none focus:shadow-none w-full h-full"
              placeholder="What do you want to talk about?"
            />
            </form>
     );
}
 
export default CreatePostForm;