"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { Container, Row } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./patientProfiles.module.scss";

const PatientSlider = ({ widgetData }) => {
  const [viewMode, setViewMode] = useState("profile");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const swiperRef = useRef(null);

  const patients = useMemo(() => {
    return widgetData?.data?.map((item, index) => ({
      id: item.id || index,
      label: item.heading || "",
      image: item.image || null,
      profileIcon: item.card_1_icon || null,
      clinicalIcon: item.card_2_icon || null,
    })) || [];
  }, [widgetData]);

  const current = patients[selectedIdx] || patients[0];

  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.slideTo(selectedIdx);
    }
  }, [selectedIdx]);

  return (
    <section className={styles.patientSection}>
      <Container>

    
      {/* ================= SLIDER ================= */}
        <div className={styles.thumbWrapper}>
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            onSwiper={(s) => (swiperRef.current = s)}
            navigation={{
              nextEl: `.${styles.nextArrow}`,
              prevEl: `.${styles.prevArrow}`,
            }}
            pagination={{
              el: `.${styles.customPagination}`,
              clickable: true,
            }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
            onSlideChange={(s) => setSelectedIdx(s.activeIndex)}
          >
            {patients?.map((p, idx) => (
              <SwiperSlide key={p.id}>
                <div
                  className={`${styles.thumb} ${
                    selectedIdx === idx ? styles.activeThumb : ""
                  }`}
                  onClick={() => setSelectedIdx(idx)}
                >
                  <div className={styles.thumbImg}>
                    {p.image && (
                      <img
                        src={p.image}
                        alt={p.label}
                      />
                    )}
                  </div>
                  <p>{p.label}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* NAV */}
          <div className={styles.controlsRow}>
            <button className={styles.prevArrow}>❮</button>
            <div className={styles.customPagination} />
            <button className={styles.nextArrow}>❯</button>
          </div>
        </div>

        {/* ================= TOGGLE ================= */}
        <div className={styles.toggleWrapper}>
          <div className={styles.pill}>
            <button
              className={viewMode === "profile" ? styles.active : ""}
              onClick={() => setViewMode("profile")}
            >
              Patient Profile
            </button>
            <button
              className={viewMode === "clinical" ? styles.active : ""}
              onClick={() => setViewMode("clinical")}
            >
              Clinical Data
            </button>
          </div>
        </div>

          {/* ================= MAIN DISPLAY ================= */}
        <div className={styles.displayCard}>

          {viewMode === "profile" ? (
            <Row className="justify-content-center">
                {current?.profileIcon && (
                  <img
                    src={current.profileIcon}
                    alt="profile icon"
                    className={styles.icon}
                  />
                )}
            </Row>
          ) : (
            <Row className="justify-content-center">
                {current?.clinicalIcon && (
                  <img
                    src={current.clinicalIcon}
                    alt="clinical icon"
                    className={styles.icon}
                  />
                )}
            </Row>
          )}
        </div>
      </Container>
    </section>
  );
};

export default PatientSlider;