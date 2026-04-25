"use client";

import React, { useState } from "react";
import styles from "./patientjourney.module.scss";
import Image from "next/image";
import { Col, Container, Row, Button } from "react-bootstrap";
import playButton from "../../../assets/images/svg/youtubeIcon.svg";
import VideoModal from "../../videomodal/videomodal";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import PatientJourneyOne from "../../../assets/images/png/patientJourneyOne.png";
import PatientJourneywo from "../../../assets/images/png/patientJourneyTwo.png";
import PatientJourneyThree from "../../../assets/images/png/patientJourneyThree.png";


const PatientJourney = ({ data }) => {
  const [open, setOpen] = useState(false);
  const [videoId, setVideoId] = useState("");

  const doctorsData = [
    {
      name: "Ayesha Khan",
      designation: "Marketing Manager",
      videoId: "Cf5PbT5SXjg",
      image: PatientJourneyOne?.src,
    },
    {
      name: "Ali Raza",
      designation: "Entrepreneur",
      videoId: "oFVOvtRbJ6w",
      image: PatientJourneywo?.src,
    },
    {
      name: "Hassan Malik",
      designation: "Consultant",
      videoId: "d80kllF3gWo",
      image: PatientJourneyThree?.src,
    },
    {
      name: "Hassan Malik",
      designation: "Consultant",
      videoId: "d80kllF3gWo",
      image: PatientJourneyThree?.src,
    },

  ];

  return (
    <div className={`${styles.patientJourney}`}>
      <Container>
        <Row className="align-items-center justify-content-between">
          <Col md={12} className={`${styles.patientJourneyImagesContainer}`}>
            <Row>
              <Row className={styles.header}>
                <Col lg={8}>
                  <h3 className={styles.title}>
                    Patient Journeys with Tirzee
                  </h3>
                  <p className={styles.desc}>
                    Real-world stories from patients using Tirzee GLP-1 therapy.
                  </p>
                </Col>
              </Row>
              <div className={styles.swiperWrap}>
                <Swiper
                  modules={[Navigation, Pagination]}
                  spaceBetween={24}
                  slidesPerView={3}
                  navigation={{
                    nextEl: `.${styles.nextArrow}`,
                    prevEl: `.${styles.prevArrow}`,
                  }}
                  pagination={{
                    el: `.${styles.customPagination}`,
                    clickable: true,
                    renderBullet: (index, className) =>
                      `<span class="${className}"></span>`,
                  }}
                  breakpoints={{
                    0: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                  }}
                  className={styles.swiper}
                >
                  {doctorsData?.map((item, index) => (
                    <SwiperSlide key={index}>
                      <div
                        className={styles.patientJourneyCard}
                        style={{
                          backgroundImage: `url(${item.image})`,
                        }}
                        onClick={() => {
                          setVideoId(item.videoId);
                          setOpen(true);
                        }}
                      >
                        <h5>{item.name}</h5>
                        <span>{item.designation}</span>
                        <span className={styles.youtIco}>
                          <Image src={playButton} alt="icon" />
                        </span>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* bottom arrows + pagination */}
                <div className={styles.controlsRow}>
                  <button className={styles.prevArrow}>❮</button>
                  <div className={styles.customPagination}></div>
                  <button className={styles.nextArrow}>❯</button>
                </div>
              </div>
            </Row>
          </Col>
        </Row>
      </Container>
      <VideoModal
        isOpen={open}
        onClose={() => setOpen(false)}
        videoId={videoId}
      />
    </div>
  );
};

export default PatientJourney;
