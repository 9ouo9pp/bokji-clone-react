import React, { useRef, useState } from "react";
import "../../style/main/visual.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const slides = [
  {
    pc: "img/main/main_visual/main_visual01.jpg",
    mobile: "img/main/main_visual/main_visual01_m.jpg",
    title: "함께라서 힘이 되는 좋은 이웃",
    spanText: "서울시각장애인복지관 ",
    subtitle: "다같이 함께하는 사회구현을 위해",
    subtitleBreak: "항상 노력과 봉사하는 정신으로 임하겠습니다.",
  },
  {
    pc: "img/main/main_visual/main_visual02.jpg",
    mobile: "img/main/main_visual/main_visual02_m.jpg",
    title: "기억할게요. 당신은",
    spanText: "우리에게 소중한 사람인 걸 ",
    subtitle: "사랑의 나눔을 기다립니다.",
    subtitleBreak: "문의 02-3433-3688",
  },
  {
    pc: "img/main/main_visual/main_visual03.jpg",
    mobile: "img/main/main_visual/main_visual03_m.jpg",
    title: "시각장애인에게",
    spanText: "희망의 빛이 되는 복지관 ",
    subtitle: "서울시각장애인복지관 홈페이지를 ",
    subtitleBreak: "방문해 주신 여러분을 진심으로 환영합니다.",
  },
];

const MainVisual = () => {
  const swiperRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const toggleAutoplay = () => {
    if (!swiperRef.current) return;
    if (isPaused) {
      swiperRef.current.autoplay.start();
    } else {
      swiperRef.current.autoplay.stop();
    }
    setIsPaused(!isPaused);
  };

  return (
    <div className="main-visual">
      <Swiper
        className="swiperVisual"
        spaceBetween={800}
        centeredSlides={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation={{ nextEl: ".visual-next", prevEl: ".visual-prev" }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          if (swiper.autoplay) {
            swiper.autoplay.start();
          }
        }}
        modules={[Autoplay, Navigation]}
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx} className="swiper-slide">
            <picture>
              <source media="(min-width: 640px)" srcSet={slide.pc} />
              <img src={slide.mobile} alt={`슬라이드 ${idx + 1}`} className="slide-image" />
            </picture>
            <div className="visual-txt-wrap">
              <h2 className="txtani">
                {slide.title}
                <br />
                <span>{slide.spanText}</span>
              </h2>
              <h6 className="txtani">
                {slide.subtitle}
                <br className="mo" />
                {slide.subtitleBreak}
              </h6>
            </div>
          </SwiperSlide>
        ))}
        <div className="swiper-navi">
          <div className="visual-prev custom-prev"></div>
          <div className={`visual-stop-play ${isPaused ? "playing" : ""}`} onClick={toggleAutoplay}></div>
          <div className="visual-next custom-next"></div>
        </div>
      </Swiper>
    </div>
  );
};

export default MainVisual;