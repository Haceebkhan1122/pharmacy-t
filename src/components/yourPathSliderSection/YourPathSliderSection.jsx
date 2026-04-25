"use client";

import React, { useState, useEffect } from "react";
import styles from "./yourPathSliderSection.module.scss";
import { Container, Row, Col } from "react-bootstrap";
import Image from "next/image";
import { usePathname } from "next/navigation";
import parse from 'html-react-parser';


const YourPathSliderSection = ({ widgetData }) => {
  const pathname = usePathname();
  const locale = pathname?.startsWith?.("/ur") ? "ur" : "en";

  const [selectedDosage, setSelectedDosage] = useState(widgetData?.data?.[0]?.heading);
  const [imageLoaded, setImageLoaded] = useState(false);

  const dosages = widgetData?.data;

  useEffect(() => {
    setImageLoaded(false);
  }, [selectedDosage]);

  return (
    <div
      className={`${styles.tirzeePenBanner} ${locale === "ur" ? "urdu" : ""}`}
    >
      <Container>
        <Row>
          <Col md={12}>
            <div className={styles.headingg}>
              <h1>{widgetData?.heading}</h1>
              <p>{widgetData?.description && parse(widgetData?.description)}</p>
            </div>
          </Col>
          <Col lg={6} md={6}>
            {/* Pen Image Container */}
            <div className={styles.penImageWrapper}>
              {dosages?.length > 0 && dosages?.filter((x => x?.heading == selectedDosage))?.map((item) => {
                return (
                  <>
                    <Image
                      width={630}
                      height={440}
                      key={item?.image}
                      src={item?.image}
                      alt="Tirzee Pen"
                      className={`${styles.penImage} ${imageLoaded ? styles.loaded : ""
                        }`}
                      priority
                      onLoadingComplete={() => setImageLoaded(true)}
                    />
                  </>
                )
              })}
            </div>
          </Col>
          <Col lg={6} md={6}>
            <div className={styles.contentWrapper}>
              <div className={styles.penImageWrapperRight}>
                {dosages?.length > 0 && dosages?.filter((x => x?.heading == selectedDosage))?.map((item) => {
                  return (
                    <>
                      {item?.description && parse(item?.description)}
                    </>
                  )
                })}


              </div>
            </div>
          </Col>
          <Col lg={12}>
            {/* Dosage Buttons */}
            <div
              className={styles.dosageButtonsWrapper}
              role="tablist"
              aria-label="Dosage options"
            >
              {dosages?.length > 0 && dosages?.map((dosage) => {
                const isSelected = selectedDosage === dosage?.heading;
                return (
                  <button
                    key={dosage?.heading}
                    onClick={() => setSelectedDosage(dosage?.heading)}
                    className={`${styles.dosageButton} ${isSelected ? styles.selected : ""
                      }`}
                    aria-pressed={isSelected}
                    role="tab"
                    aria-selected={isSelected}
                  >
                    <h4>{dosage?.heading}</h4>
                    <h5>{dosage?.sub_head}</h5>
                  </button>
                );
              })}
            </div>
          </Col>
          <Col md={12}>
            <div className={styles.arrowNav}>
              {/* LEFT ARROW */}
              <button
                className={styles.arrowBtn}
                onClick={() => {
                  const currentIndex = dosages.findIndex(
                    (d) => d?.heading === selectedDosage
                  );
                  const prevIndex = (currentIndex - 1 + dosages?.length) % dosages?.length;
                  setSelectedDosage(dosages[prevIndex].heading);
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <path d="M19.0013 25.3145L26.668 17.6478L24.3346 15.3145L14.3346 25.3145L24.3346 35.3145L26.668 32.9811L19.0013 25.3145Z" fill="#F15938" />
                </svg>
              </button>

              {/* RIGHT ARROW */}
              {/* DOTS NAVIGATION */}
              <div className={styles.dotsWrapper}>
                {dosages?.length > 0 && dosages?.map((item, index) => {
                  const isActive = selectedDosage == item?.heading;
                  return (
                    <span
                      key={index}
                      className={`${styles.dot} ${isActive ? styles.activeDot : ""}`}
                      onClick={() => setSelectedDosage(item?.heading)}
                    ></span>
                  );
                })}
              </div>
              <button
                className={styles.arrowBtn}
                onClick={() => {
                  const currentIndex = dosages.findIndex(
                    (d) => d?.heading === selectedDosage
                  );
                  const nextIndex = (currentIndex + 1) % dosages?.length;
                  setSelectedDosage(dosages[nextIndex]?.heading);
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <path d="M20.9987 25.3145L13.332 17.6478L15.6654 15.3145L25.6654 25.3145L15.6654 35.3145L13.332 32.9811L20.9987 25.3145Z" fill="#F15938" />
                </svg>
              </button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default YourPathSliderSection;
