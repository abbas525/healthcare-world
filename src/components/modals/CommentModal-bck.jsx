
import React, { useState } from "react";
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Carousel } from 'primereact/carousel';
import { Tag } from 'primereact/tag';

export default function BasicDemo() {
    const [visible, setVisible] = useState(false);
    const images = [
        { itemImageSrc: '/images/pages/post2.jpg', alt: 'Image 1' },
        { itemImageSrc: '/images/pages/post.jpg', alt: 'Image 2' },
        // Add more images as needed
    ];
    const imageTemplate = (image) => {
        return (
            <div className="border-1 surface-border border-round m-2 text-center py-5 px-3">
                <div className="mb-3 w-full">
                    <img src={image.itemImageSrc} alt="Image" className="w-full shadow-2" />
                </div>
            </div>
        );
    };

    return (
        <div className="card flex justify-content-center">
            <Button label="Show" icon="pi pi-external-link" onClick={() => setVisible(true)} />
            <Dialog visible={visible} style={{ width: '100%', maxWidth:"80%" }} onHide={() => {if (!visible) return; setVisible(false); }}
            className="h-full"
                pt={{
                    item:{className:"w-full"},
                    header:{className:"hidden"},
                    content:{className:"!p-0 max-h-[90vh]"}
                }}
                >
            <div className="row">
                <div className="col md:w-7/12 bg-black">
                <Carousel 
                value={images} 
                numVisible={1}
                itemTemplate={imageTemplate} 
                className="hide-dots overflow-hidden"
                pt={{
                    indicators:{className:"hidden"},
                    item:{className:"w-full !items-center"},
                    previousbutton:{className:"!bg-white"},
                    nextbutton:{className:"!bg-white size-[32px] rounded-full shrink-0"},
                    nextButtonIcon:{className:"mx-auto"},
                    container:{className:" !items-center"},
                }}
            />
                </div>
                <div className="col md:w-5/12">
                
                </div>
            </div>
            </Dialog>
        </div>
    )
}
        