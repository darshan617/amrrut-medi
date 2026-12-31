import { useRef, useState } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ITC from "@/src/assets/images/companies/itc.jpeg"
import JW from '@/src/assets/images/companies/jw.jpeg'
import Aurika from '@/src/assets/images/companies/aurika.jpeg'
import Hyatt from '@/src/assets/images/companies/hayat.jpeg'
import Sahara from '@/src/assets/images/companies/sahara.jpeg'
import Hilton from '@/src/assets/images/companies/hilton.jpeg'
import Taj from '@/src/assets/images/companies/taj.jpeg'
import Novotel from '@/src/assets/images/companies/novotel.jpeg'


import styles from "./HotelPartners.module.css";

const HOTELS = [
  {
    name: "ITC Grand Maratha",
    logo: ITC
  },
  {
    name: "JW Marriott",
    logo: JW,
  },
  {
    name: "Aurika by Lemon Tree",
    logo: Aurika,
  },
  {
    name: "Grand Hyatt",
    logo: Hyatt,
  },
  {
    name: "Hotel Sahara Star",
    logo: Sahara,
  },
  {
    name: "Hilton Mumbai International Airport",
    logo: Hilton,
  },
  {
    name: "Taj Santacruz",
    logo: Taj,
  },
  {
    name: "Novotel Mumbai International Airport",
    logo: Novotel,
  },
];

export default function HotelPartners() {
  const swiperRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const toggleAutoplay = () => {
    const autoplay = swiperRef.current?.autoplay;
    if (!autoplay) return;

    if (isPaused) {
      autoplay.start();
    } else {
      autoplay.stop();
    }

    setIsPaused(!isPaused);
  };

  return (
    <section className={styles.hotelPartners} aria-labelledby="hotel-partners-title">
      <div className="container">
        <div className={styles.heading}>
          <div>
            <span className="section-title">
              <span></span> STAY SUPPORT IN MUMBAI
            </span>
            <h2 className="title" id="hotel-partners-title">
              Hotel Partners
            </h2>
            <p className="p-content">
              Through our travel partner, we can help arrange patient stays at
              these Mumbai hotels.
            </p>
          </div>
        </div>

        <Swiper
          className={styles.hotelSwiper}
          modules={[Autoplay]}
          slidesPerView="auto"
          spaceBetween={18}
          loop
          speed={5000}
          allowTouchMove={false}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
            stopOnLastSlide: false,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          aria-label="Hotel partners"
        >
          {HOTELS.map((hotel) => (
            <SwiperSlide className={styles.hotelSlide} key={hotel.name}>
              <div className={styles.hotelWordmark}>
                <img
                  src={hotel.logo.src}
                  alt={hotel.name}
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
