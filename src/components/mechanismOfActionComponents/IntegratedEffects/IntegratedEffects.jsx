"use client";

import React, { useState } from "react";
import styles from "./integratedEffects.module.scss";
import { Container, Row, Col } from "react-bootstrap";
import { usePathname } from "next/navigation";
import parse from "html-react-parser";

const IntegratedEffects = ({ widgetData }) => {
  const pathname = usePathname();
  const locale = pathname?.startsWith?.("/ur") ? "ur" : "en";
  const [selectedDosage, setSelectedDosage] = useState("Step 1");

  const dosages = (widgetData?.data || [])?.map((item, idx) => ({
    title: `Step ${idx + 1}`,
    heading: item.heading || `Step ${idx + 1}`,
    img: item.image,
    desc: item.description || "",
  }));

  const penImages = {
    "step 1": widgetData?.data?.[0]?.card_1_icon,
    "step 2": widgetData?.data?.[1]?.card_1_icon,
    "step 3": widgetData?.data?.[2]?.card_1_icon,
    "step 4": widgetData?.data?.[3]?.card_1_icon,
  };

  return (
    <div
      className={`${styles.integratedEffects} ${locale === "ur" ? "urdu" : ""}`}
    >
      <Container>
        <Row>
          <Col md={12}>
            <div className={styles.headingg}>
              <h1>{widgetData?.heading}</h1>
            </div>
          </Col>

          <Col lg={12}>
            {/* Dosage Buttons */}
            <div
              className={styles.dosageButtonsWrapper}
              role="tablist"
              aria-label="Dosage options"
            >
              {dosages?.map((dosage) => {
                const isSelected = selectedDosage === dosage.title;
                return (
                  <button
                    key={dosage.title}
                    onClick={() => setSelectedDosage(dosage.title)}
                    className={`${styles.dosageButton} ${
                      isSelected ? styles.selected : ""
                    }`}
                    aria-pressed={isSelected}
                    role="tab"
                    aria-selected={isSelected}
                  >
                    <img src={dosage.img} alt="icon" />
                    <h5>{dosage.heading}</h5>
                  </button>
                );
              })}
            </div>
          </Col>

          <Col lg={6} md={6}>
            {/* Pen Image Container */}
            <div className={styles.penImageWrapper}>
              {/* key forces Next/Image to remount on src change */}
              <img
                key={selectedDosage}
                src={
                  penImages[selectedDosage.toLowerCase()] // ← CORRECT image mapping
                }
                alt="Tirzee Pen"
                className={`${styles.penImage}`}
              />
            </div>
          </Col>
          <Col lg={6} md={6}>
            <div className={styles.contentWrapper}>
              <div className={styles.penImageWrapperRight}>
                {(() => {
                  const active = dosages.find(
                    (d) => d.title === selectedDosage,
                  );
                  if (!active) return null;
                  return <div>{parse(active.desc)}</div>;
                })()}
              </div>
            </div>
          </Col>

          <Col md={12}>
            <div className={styles.arrowNav}>
              {/* LEFT ARROW */}
              <button
                className={styles.arrowBtn}
                onClick={() => {
                  const currentIndex = dosages.findIndex(
                    (d) => d.title === selectedDosage,
                  );
                  const prevIndex =
                    (currentIndex - 1 + dosages.length) % dosages.length;
                  setSelectedDosage(dosages[prevIndex].title);
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                >
                  <path
                    d="M19.0013 25.3145L26.668 17.6478L24.3346 15.3145L14.3346 25.3145L24.3346 35.3145L26.668 32.9811L19.0013 25.3145Z"
                    fill="#F15938"
                  />
                </svg>
              </button>

              {/* RIGHT ARROW */}
              {/* DOTS NAVIGATION */}
              <div className={styles.dotsWrapper}>
                {dosages?.map((item, index) => {
                  const isActive = selectedDosage === item.title;
                  return (
                    <span
                      key={index}
                      className={`${styles.dot} ${isActive ? styles.activeDot : ""}`}
                      onClick={() => setSelectedDosage(item.title)}
                    ></span>
                  );
                })}
              </div>
              <button
                className={styles.arrowBtn}
                onClick={() => {
                  const currentIndex = dosages.findIndex(
                    (d) => d.title === selectedDosage,
                  );
                  const nextIndex = (currentIndex + 1) % dosages.length;
                  setSelectedDosage(dosages[nextIndex].title);
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                >
                  <path
                    d="M20.9987 25.3145L13.332 17.6478L15.6654 15.3145L25.6654 25.3145L15.6654 35.3145L13.332 32.9811L20.9987 25.3145Z"
                    fill="#F15938"
                  />
                </svg>
              </button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default IntegratedEffects;
