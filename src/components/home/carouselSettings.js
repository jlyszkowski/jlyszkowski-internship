const carouselSettings = {
  slidesToShow: 4,
  slidesToScroll: 1,
  infinite: true,
  responsive: [
    { breakpoint: 1200, settings: { slidesToShow: 3 } },
    { breakpoint: 900, settings: { slidesToShow: 2 } },
    { breakpoint: 600, settings: { slidesToShow: 1 } },
  ],
};

export default carouselSettings;