
import { SelectButton } from 'primereact/selectbutton';
import { useState } from 'react';
const SearchPop = () => {

    const [value, setValue] = useState(null);
    const items = [
        { name: 'Discipline', value: 1 },
        { name: 'Location', value: 2 },
        { name: 'Name', value: 3 }
    ];
    return ( 
        <div id="SearchPop" className="componentOutline max-w-[288px] shadow px-5 py-7">

         <span className='text-[13px] text-color-grey'>Tags</span>   
        <SelectButton value={value} onChange={(e) => setValue(e.value)} optionLabel="name" options={items} multiple 
        className='flex items-center gap-2.5 mt-6'
           pt={{
            button:{className:"!border !border-color-grey !rounded-[5px] !px-3 !py-[10px]"},
            label:{className:"text-sm !font-normal leading-[14px]"}
           }} 
            />
        </div>
     );
}
 
export default SearchPop;