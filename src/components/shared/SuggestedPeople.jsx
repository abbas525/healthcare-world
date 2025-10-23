import { Link } from "react-router-dom";
import React from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import RequestCard from './RequestCard'
const SuggestedPeople = () => {

    const people = [
        { id: 1, name: "Marcus Levin", description: "Radiologist", src: '/images/avatars/user2.jpg' },
        { id: 2, name: "Jakob Gouse", description: "Psychiatrist", src: '/images/avatars/user3.png' },
        { id: 3, name: "Arrington Chelsea", description: "Psychiatrist", src: '/images/avatars/user4.png' },
        { id: 4, name: "Marcus Levin", description: "Radiologist", src: '/images/avatars/user5.png' },
        { id: 5, name: "Jakob Gouse", description: "Psychiatrist", src: '/images/avatars/user2.jpg' },
        { id: 6, name: "Arrington Chelsea", description: "Radiologist", src: '/images/avatars/user3.png' },
        
      ];

    
  return (
    <div className="suggested-people componentOutline  relative pb-6">
      <div className="flex justify-between items-center p-5">
        <h3 className="text-[15px] !font-medium leading-none">People from your interest</h3>
        <Link to="#" className="text-sm text text-primary font-medium">
          See All
        </Link>
      </div>

      <Swiper
      navigation={true}
      modules={[Navigation]}
      spaceBetween={14}
      slidesPerView={3.4}
      slidesPerGroup={3}
      className="!px-5"
      breakpoints={{
        370: {
          slidesPerView: 2,
        },
        768: {
          slidesPerView: 3,
        },
        1024: {
          slidesPerView: 3.4,
        },
      }}
    >
      {people.map((person) => (
           <SwiperSlide>
              <RequestCard key={person.id} person={person} />
           </SwiperSlide>
      ))}
    </Swiper>
    </div>
  );
};

export default SuggestedPeople;
