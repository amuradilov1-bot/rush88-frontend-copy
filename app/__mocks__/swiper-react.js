import React from 'react';

const Swiper = ({ children, onSwiper }) => {
  React.useEffect(() => {
    onSwiper?.({
      isBeginning: true,
      isEnd: false,
      slideNext: jest.fn(),
      slidePrev: jest.fn(),
    });
  }, []);
  return <div data-testid="swiper">{children}</div>;
};

const SwiperSlide = ({ children }) => <div>{children}</div>;

module.exports = { Swiper, SwiperSlide };
