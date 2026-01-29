import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { ArrowLeft, ArrowRight } from "lucide-react";
import s1 from '../assets/s1.jpg';
import s2 from '../assets/s2.jpg';
import s3 from '../assets/s3.jpg';
import s4 from '../assets/s4.jpg';
import s5 from '../assets/s5.jpg';
import s6 from '../assets/s6.jpg';
import s7 from '../assets/s7.jpg';

const SliderComponent = ({ sideBar }) => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 7,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  // images
  const slides = [
    s1,s2,s3,s4,s5,s6,s7,s1,s2,s3
  ];

  return (
    <div className={`relative ${sideBar ? "w-[650px]" : "w-[536px]"} h-[76px]`}>
      <Slider {...settings}>
        {slides.map((src, index) => (
          <div key={index} className={`flex justify-center items-center ${sideBar ? "ml-1" : ""}`}>
            <div className={`rounded-base h-[76px] ${sideBar ? "w-[70px]" : "w-[61px]"} flex justify-center items-center`}>
              <img src={src} alt={`Slide ${index + 1}`} className="object-cover w-full h-full rounded-base" />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default SliderComponent;


// right button
const NextArrow = ({ onClick }) => {
  return (
    <div onClick={onClick} className="absolute top-1/2 -right-2 -translate-y-1/2 z-10 w-8 h-8 bg-primary-p100 shadow rounded-full-custom flex items-center justify-center cursor-pointer hover:bg-[#a2e4e1]">
      <ArrowRight size={18} />
    </div>
  );
}


// left button
const PrevArrow = ({ onClick }) => {
  return (
    <div onClick={onClick} className="absolute top-1/2 -left-5 -translate-y-1/2 z-10 w-8 h-8 bg-primary-p100 shadow rounded-full-custom flex items-center justify-center cursor-pointer hover:bg-[#a2e4e1]">
      <ArrowLeft size={18} />
    </div>
  );
}
