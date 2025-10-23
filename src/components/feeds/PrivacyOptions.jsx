
import { RadioButton } from 'primereact/radiobutton';
import { useState } from 'react';

const PrivacyOptions = ({handleChange, option, setOption}) => {

    return ( 
        <div className="bg-white w-[400px]">
            <p className="text-sm font-medium mb-[30px]">Who can see your post?</p>
            <div className='flex items-center justify-between mb-5' >
                <div className="flex items-center gap-3"> 
                    <span className="size-[54px] rounded-full bg-[#EEF0F7] flex items-center justify-center"><img src="/images/icons/globe-dark.svg" className="size-[24px]" /></span>
                    <span className="text-sm">Anyone</span>
                </div>
                <RadioButton className='!size-8' inputId="public" name="public" value="Anyone" onChange={(e) => {handleChange(e, setOption)}} checked={option === 'Anyone'} 
                    pt={{
                        input:{className:"cursor-pointer focus:!shadow-none"}
                    }}/>
            </div>
            <div className='flex items-center justify-between'>
                <div className="flex items-center gap-3"> 
                    <span className="size-[54px] rounded-full bg-[#EEF0F7] flex items-center justify-center"><img src="/images/icons/friends.svg" className="size-[24px]" /></span>
                    <span className="text-sm">Friends Only</span>
                </div>
                <RadioButton  className='cursor-pointer !size-8' inputId="friends" name="friends" value="Friends" onChange={(e) => {handleChange(e, setOption)}} checked={option === 'Friends'} 
                     pt={{
                        input:{className:"cursor-pointer focus:!shadow-none"}
                    }}/>
            </div>
        </div>
     );
}
 
export default PrivacyOptions;