import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

const REGIONS = [
  { label: 'Staten Island', image: '/images/regions/Staten-Island.png' },
  { label: 'NYC',           image: '/images/regions/NYC.png' },
  { label: 'MA & CT',       image: '/images/regions/MA&CT.png' },
  { label: 'CA',            image: '/images/regions/CA.png' },
  { label: 'Upper NJ',      image: '/images/regions/Upper-NJ.png' },
  { label: 'Lower NJ & PA', image: '/images/regions/Lower-NJ&PA.png' },
  { label: 'NY & NJ',       image: '/images/regions/NY&NJ.png' },
  { label: 'Upstate NY',    image: '/images/regions/Upstate-NY.png' },
];

export default function RegionsSwiper() {
  return (
    <section className="regions-part">
      <div className="container">
        <div className="regions-title">Amergy Solar Map</div>
        <div className="regions-des">
          In the past 15 years, how many solar systems have been installed by
          Amergy? How wide is the scope of installation? Let's take a look.
        </div>

        <Swiper
          className="regions-swiper"
          modules={[Pagination, Autoplay]}
          loop
          centeredSlides
          slidesPerView="auto"
          spaceBetween={20}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            0:    { slidesPerView: 1.4, spaceBetween: 12 },
            768:  { slidesPerView: 3,   spaceBetween: 16 },
            1024: { slidesPerView: 'auto', spaceBetween: 24 },
          }}
        >
          {REGIONS.map((r) => (
            <SwiperSlide key={r.label}>
              <div className="img-text">{r.label}</div>
              <div
                className="swiper-img"
                style={{ backgroundImage: `url('${r.image}')` }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
