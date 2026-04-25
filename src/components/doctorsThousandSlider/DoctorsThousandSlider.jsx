'use client';
import React, { useState } from 'react';
import styles from './doctorsThousandSlider.module.scss';
import Image from 'next/image';
import Left from '../../assets/images/svg/left.svg';
import Right from '../../assets/images/svg/right.svg';
import { isMobile } from 'react-device-detect';
import SliderImg1 from '../../assets/images/png/sliderImage1.png';
import SliderImg2 from '../../assets/images/png/sliderImage2.png';
import SliderImg3 from '../../assets/images/png/sliderImage3.png';
import { Container } from 'react-bootstrap';

const DoctorsThousandSlider = ({ data }) => {
  const slides = [
    {
      description: `${data?.HomePage?.doctors_thousand_slider?.story_first}`,
      heading: `${data?.HomePage?.doctors_thousand_slider?.dr_name_first}`,
      category: `${data?.HomePage?.doctors_thousand_slider?.dr_speciality_first}`,
      image : SliderImg1,
    },
    {
      description: `${data?.HomePage?.doctors_thousand_slider?.story_second}`,
      heading: `${data?.HomePage?.doctors_thousand_slider?.dr_name_second}`,
      category: `${data?.HomePage?.doctors_thousand_slider?.dr_speciality_second}`,
      image : SliderImg2,
    },
    {
      description: `${data?.HomePage?.doctors_thousand_slider?.story_third}`,
      heading: `${data?.HomePage?.doctors_thousand_slider?.dr_name_third}`,
      category: `${data?.HomePage?.doctors_thousand_slider?.dr_speciality_third}`,
      image : SliderImg3,
    },
  ];
    const [current, setCurrent] = useState(0);
    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
     const curr = slides[current];
    const next = slides[(current + 1) % slides.length];

    return (
        <div className={styles.allWrape} id='stories'>
            <Container className={styles.sliderWrapper}>
                <div className={styles.topWrapeee}>
            <h2>{data?.HomePage?.doctors_thousand_slider?.section_title}</h2>
                    {!isMobile && (
                        <div className={styles.arrows}>
                            <Image  src={Left} alt='' onClick={prevSlide} />
                            <Image onClick={nextSlide} src={Right} alt='' />
                        </div>
                    )}
                </div>

        <div className={styles.sliderContainer}>
                  {/* LEFT: current slide - text */}
                  <div className={`${styles.slide} ${styles.sideSlide}`}>
                    <div className={styles.textSlide}>
                      <p>{curr.description}</p>
                      <div className="headingg">
                        <p>{curr.heading}</p>
                        <p>{curr.category}</p>
                      </div>
                    </div>
                  </div>

                  {/* CENTER: current slide - image */}
                  <div className={`${styles.slide} ${styles.centerSlide}`}>
                    <Image
                      src={curr.image}
                      alt="slide"
                      width={740}
                      height={500}
                      className={styles.image}
                    />
                  </div>

                  {/* RIGHT: next slide - text */}
                  <div className={`${styles.slide} ${styles.sideSlide}`}>
                    <div className={styles.textSlide}>
                      <p>{next.description}</p>
                      <div className="headingg">
                        <p>{next.heading}</p>
                        <p>{next.category}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {isMobile && (
                    <div className={styles.arrows}>
                        <Image src={Left} alt='' onClick={prevSlide} />
                        <Image onClick={nextSlide} src={Right} alt='' />
                    </div>
                )}
            </Container>
        </div>
    );
};

export default DoctorsThousandSlider;
