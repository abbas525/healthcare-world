import React, { useState, useRef } from 'react';
import { Galleria } from 'primereact/galleria';

const PostGallery = ({ media }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const galleria = useRef(null);

    const itemTemplate = (item) => {
        if (item.type === 'video') {
            return (
                <video controls style={{ width: '100%', height: '100%', display: 'block' }} className="h-full object-cover">
                    <source src={item.src} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            );
        } else {
            return (
                <img src={item.src} alt={item.alt} style={{ width: '100%', display: 'block' }} className='h-full object-cover' />
            );
        }
    };

    const thumbnailTemplate = (item) => {
        if (item.type === 'video') {
            return (
                <video style={{ display: 'block' }} className="object-cover h-[100px]">
                    <source src={item.src} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            );
        } else {
            return (
                <img src={item.src} alt={item.alt} style={{ display: 'block' }} />
            );
        }
    };

    const renderMedia = () => {
        const mediaCount = media.length;

        if (mediaCount === 1) {
            return (
                <figure className="w-full h-auto relative">
                    {media[0].type === 'video' ? (
                        <>
                            <video   className="w-full h-auto rounded-[5px] cursor-pointer border border-border-grey"
                            onClick={() => { setActiveIndex(0); galleria.current.show(); }} >
                            <source src={media[0].src} type="video/mp4" />
                          </video>
                          <span className='absolute top-[50%] left-[50%] size-[60px] translate-x-[-50%] translate-y-[-50%] pointer-events-none'><img src="/images/icons/play-button.svg" alt="" /></span>
                        </>
                    ) : (
                        <img src={media[0].src} alt="Gallery" className="w-full h-auto rounded-[5px] cursor-pointer"
                            onClick={() => { setActiveIndex(0); galleria.current.show(); }} />
                    )}
                </figure>
            );
        } else if (mediaCount === 2) {
            return (
                <div className="grid grid-cols-2 gap-[5px]">
                    {media.slice(0, 2).map((item, index) => (
                        <div key={index} className="w-full h-[270px] rounded-[5px] cursor-pointer relative border border-border-grey"
                            onClick={() => { setActiveIndex(index); galleria.current.show(); }}>
                            {item.type === 'video' ? (
                                <>
                                    <video controls className="w-full h-full object-cover rounded-[5px]">
                                          <source src={item.src} type="video/mp4" />
                                     </video>
                                     <span className='absolute top-[50%] left-[50%] size-[50px] translate-x-[-50%] translate-y-[-50%] pointer-events-none'><img src="/images/icons/play-button.svg" alt="" /></span>
                                </>
                            ) : (
                                <img src={item.src} alt={`Gallery-${index}`} className="w-full h-full object-cover rounded-[5px]" />
                            )}
                        </div>
                    ))}
                </div>
            );
        } else if (mediaCount === 3) {
            return (
                <div className="grid grid-cols-2 gap-[5px]">
                    {media.slice(0, 2).map((item, index) => (
                        <div key={index} className="w-full h-[270px] rounded-[5px] cursor-pointer relative border border-border-grey"
                            onClick={() => { setActiveIndex(index); galleria.current.show(); }}>
                            {item.type === 'video' ? (
                                <>
                                 <video className="w-full h-full object-cover rounded-[5px]">
                                    <source src={item.src} type="video/mp4" />
                                </video>
                                <span className='absolute top-[50%] left-[50%] size-[40px] translate-x-[-50%] translate-y-[-50%] pointer-events-none'><img src="/images/icons/play-button.svg" alt="" /></span>
                                </>
                               
                            ) : (
                                <img src={item.src} alt={`Gallery-${index}`} className="w-full h-full object-cover rounded-[5px]" />
                            )}
                        </div>
                    ))}
                    <div className="col-span-2 w-full h-[270px] rounded-[5px] cursor-pointer relative border border-border-grey"
                        onClick={() => { setActiveIndex(2); galleria.current.show(); }}>
                        {media[2].type === 'video' ? (
                           <>
                           <video className="w-full h-full object-cover rounded-[5px]">
                                <source src={media[2].src} type="video/mp4" />
                            </video>
                           <span className='absolute top-[50%] left-[50%] size-[40px] translate-x-[-50%] translate-y-[-50%] pointer-events-none'><img src="/images/icons/play-button.svg" alt="" /></span>
                           </> 
                            
                        ) : (
                            <img src={media[2].src} alt="Gallery-2" className="w-full h-full object-cover rounded-[5px]" />
                        )}
                    </div>
                </div>
            );
        } else if (mediaCount === 4) {
            return (
                <div className="grid grid-cols-2 gap-[5px]">
                    {media.slice(0, 4).map((item, index) => (
                        <div key={index} className="w-full h-[200px] rounded-[5px] cursor-pointer relative border border-border-grey"
                            onClick={() => { setActiveIndex(index); galleria.current.show(); }}>
                            {item.type === 'video' ? (
                                <>
                                 <video className="w-full h-full object-cover rounded-[5px]">
                                    <source src={item.src} type="video/mp4" />
                                </video>
                                <span className='absolute top-[50%] left-[50%] size-[40px] translate-x-[-50%] translate-y-[-50%] pointer-events-none'><img src="/images/icons/play-button.svg" alt="" /></span>
                                </>    

                               
                            ) : (
                                <img src={item.src} alt={`Gallery-${index}`} className="w-full h-full object-cover rounded-[5px]" />
                            )}
                        </div>
                    ))}
                </div>
            );
        } else if (mediaCount > 4) {
            return (
                <div className="grid grid-cols-2 gap-2">
                    {media.slice(0, 3).map((item, index) => (
                        <div key={index} className="cursor-pointer w-full h-[200px] rounded-[5px] object-cover object-top overflow-hidden relative border border-border-grey"
                            onClick={() => { setActiveIndex(index); galleria.current.show(); }}>
                            {item.type === 'video' ? (
                               <>
                                <video className="w-full h-full object-cover rounded-[5px]">
                                    <source src={item.src} type="video/mp4" />
                                </video>
                                <span className='absolute top-[50%] left-[50%] size-[40px] translate-x-[-50%] translate-y-[-50%] pointer-events-none'><img src="/images/icons/play-button.svg" alt="" /></span>
                               </>
                            ) : (
                                <img src={item.src} alt={`Gallery-${index}`} className="w-full h-full object-cover rounded-[5px]" />
                            )}
                        </div>
                    ))}
                    <div className="relative">
                        <div className="cursor-pointer w-full h-[200px] rounded-[5px] object-cover object-top overflow-hidden relative border border-border-grey"
                            onClick={() => { setActiveIndex(3); galleria.current.show(); }}>
                            {media[3].type === 'video' ? (
                                <>
                                 <video className="w-full h-full object-cover rounded-[5px]">
                                    <source src={media[3].src} type="video/mp4" />
                                </video>
                                <span className='absolute top-[50%] left-[50%] size-[40px] translate-x-[-50%] translate-y-[-50%] pointer-events-none'><img src="/images/icons/play-button.svg" alt="" /></span>
                                </>
                               
                            ) : (
                                <img src={media[3].src} alt="Gallery-3" className="w-full h-full object-cover rounded-[5px]" />
                            )}
                        </div>
                        <div className="cursor-pointer absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white text-2xl font-bold rounded-[5px]"
                            onClick={() => { setActiveIndex(3); galleria.current.show(); }}>
                            +{mediaCount - 4}
                        </div>
                    </div>
                </div>
            );
        }
    };

    return (
        <div className="mt-4 w-full h-auto">
            <Galleria
                ref={galleria}
                value={media}
                numVisible={1}
                style={{ maxWidth: '850px' }}
                circular
                fullScreen
                showItemNavigators
                showThumbnails={false}
                item={itemTemplate}
                thumbnail={thumbnailTemplate}
                activeIndex={activeIndex}
                onItemChange={(e) => setActiveIndex(e.index)}

                pt={{
                    item: { className: "h-[600px]" }
                }}
            />
            {renderMedia()}
        </div>
    );
};

export default PostGallery;
