// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "./Hero.css";
// import required modules
import { Pagination, Autoplay } from "swiper/modules";
function Hero() {
  return (
    <>
    <div className="Home">
        <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 3000, // 3 secondes entre les slides
          disableOnInteraction: false, // continue même si on clique/glisse
        }}
        pagination={{ clickable: true }} // ✅ seulement les points
        modules={[Pagination, Autoplay]} // ❌ pas Navigation
        className="mySwiper"
      >
        <SwiperSlide> 
            <img src="./Assets/Backgrounds/bg1.jpg" alt="slide3" />
        </SwiperSlide>
        <SwiperSlide> 
            <img src="./Assets/Backgrounds/bg1.jpg" alt="slide3" />
        </SwiperSlide><SwiperSlide> 
            <img src="./Assets/Backgrounds/bg1.jpg" alt="slide3" />
        </SwiperSlide>
      </Swiper>
      {/* <div className="Title" >
        <h1>Location Et Vente Des Ecrans Led</h1>
        <h3>Brillez Plus Fort ! Voyez Plus Loin ....</h3>
      </div> */}
    </div>
    </>
  );
}

export default Hero;
