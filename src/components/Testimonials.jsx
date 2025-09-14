import React, { useRef } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";

// import './styles.css';

// import required modules
import { Autoplay } from "swiper/modules";
const Testimonials = () => {
  const progressCircle = useRef(null);
  const progressContent = useRef(null);
  const onAutoplayTimeLeft = (s, time, progress) => {
    progressCircle.current.style.setProperty("--progress", 1 - progress);
    progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
  };
  return (
    <>
      <div className=" py-10 bg-[#252525] text-white">
        {/* Center Div */}
        <div className="flex flex-col items-center text-center font-bold capitalize text-3xl mb-10">
          <h1>Testimonials</h1>
          <div className="bg-orange-400 w-[100px] h-[2px] mt-3"></div>
        </div>

        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          modules={[Autoplay]}
          onAutoplayTimeLeft={onAutoplayTimeLeft}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="flex flex-col items-center gap-4">
              <img
                src="https://abdulrhman-liart.vercel.app/assets/user-3-DxQ0dwHV.jpg"
                className="w-20 h-20 rounded-full"
              />
              <p className="text-lg">Amazing service and top-notch coffee!</p>
              <h3 className="font-bold">- John Doe</h3>
            </div>
          </SwiperSlide>
          <SwiperSlide>
                        <div className="flex flex-col items-center gap-4">
              <img
                src="https://abdulrhman-liart.vercel.app/assets/user-4-C4kCMyS9.jpg"
                className="w-20 h-20 rounded-full"
              />
              <p className="text-lg">A perfect start to my day, every day.</p>
              <h3 className="font-bold">- Jane Smith</h3>
            </div>
          </SwiperSlide>
          <SwiperSlide>
                        <div className="flex flex-col items-center gap-4">
              <img
                src="https://abdulrhman-liart.vercel.app/assets/user-5-CpjWc7BS.jpg"
                className="w-20 h-20 rounded-full"
              />
              <p className="text-lg">Best coffee shop in town!</p>
              <h3 className="font-bold">- Emily Brown</h3>
            </div>
          </SwiperSlide>

          <div className="autoplay-progress" slot="container-end">
            <svg viewBox="0 0 48 48" ref={progressCircle}>
              <circle cx="24" cy="24" r="20"></circle>
            </svg>
            <span ref={progressContent}></span>
          </div>
        </Swiper>
      </div>
    </>
  );
};

export default Testimonials;
