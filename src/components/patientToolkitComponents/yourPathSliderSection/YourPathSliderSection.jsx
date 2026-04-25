"use client";

import React, { useEffect, useMemo, useState } from "react";
import styles from "./yourPathSliderSection.module.scss";
import { Container, Row, Col } from "react-bootstrap";
import Image from "next/image";
import { usePathname } from "next/navigation";
import parse from "html-react-parser";

const YourPathSliderSection = ({ widgetData }) => {
  const pathname = usePathname();
  const locale = pathname?.startsWith?.("/ur") ? "ur" : "en";

  const steps = widgetData?.data || [];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const selectedStep = useMemo(() => {
    return steps?.[selectedIndex] || null;
  }, [steps, selectedIndex]);

  useEffect(() => {
    setImageLoaded(false);
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex >= steps.length) {
      setSelectedIndex(0);
    }
  }, [steps, selectedIndex]);

  const goPrev = () => {
    if (!steps.length) return;
    setSelectedIndex((prev) => (prev - 1 + steps.length) % steps.length);
  };

  const goNext = () => {
    if (!steps.length) return;
    setSelectedIndex((prev) => (prev + 1) % steps.length);
  };

  return (
    <div className={`${styles.tirzeePenBanner} ${locale === "ur" ? "urdu" : ""}`}>
      <Container>
        <Row>
          <Col md={12}>
            <div className={styles.headingg}>
              <h1>{widgetData?.heading}</h1>
              <div>
                {widgetData?.description ? parse(widgetData.description) : null}
              </div>
            </div>
          </Col>

          <Col lg={12}>
            <div
              className={styles.dosageButtonsWrapper}
              role="tablist"
              aria-label="Usage steps"
            >
              {steps?.map((step, index) => {
                const isSelected = selectedIndex === index;

                return (
                  <button
                    key={step.id || index}
                    onClick={() => setSelectedIndex(index)}
                    className={`${styles.dosageButton} ${isSelected ? styles.selected : ""}`}
                    aria-pressed={isSelected}
                    role="tab"
                    aria-selected={isSelected}
                  >
                    <h4>{step.heading}</h4>
                    <h5>{step.sub_head}</h5>
                  </button>
                );
              })}
            </div>
          </Col>

          <Col md={12}>
            <div className={styles.arrowNav}>
              <button className={styles.arrowBtn} onClick={goPrev} disabled={!steps.length}>
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <path
                    d="M19.0013 25.3145L26.668 17.6478L24.3346 15.3145L14.3346 25.3145L24.3346 35.3145L26.668 32.9811L19.0013 25.3145Z"
                    fill="#F15938"
                  />
                </svg>
              </button>

              <div className={styles.dotsWrapper}>
                {steps?.map((item, index) => {
                  const isActive = selectedIndex === index;
                  return (
                    <span
                      key={item.id || index}
                      className={`${styles.dot} ${isActive ? styles.activeDot : ""}`}
                      onClick={() => setSelectedIndex(index)}
                    />
                  );
                })}
              </div>

              <button className={styles.arrowBtn} onClick={goNext} disabled={!steps.length}>
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <path
                    d="M20.9987 25.3145L13.332 17.6478L15.6654 15.3145L25.6654 25.3145L15.6654 35.3145L13.332 32.9811L20.9987 25.3145Z"
                    fill="#F15938"
                  />
                </svg>
              </button>
            </div>
          </Col>

          <Col lg={6} md={6}>
            <div className={styles.penImageWrapper}>
              {selectedStep?.image ? (
                <Image
                  key={selectedStep.id || selectedIndex}
                  src={selectedStep.image}
                  alt={selectedStep.heading || "Tirzee Pen"}
                  width={600}
                  height={600}
                  className={`${styles.penImage} ${imageLoaded ? styles.loaded : ""}`}
                  priority
                  unoptimized
                  onLoadingComplete={() => setImageLoaded(true)}
                />
              ) : null}
            </div>
          </Col>

          <Col lg={6} md={6}>
            <div className={styles.contentWrapper}>
              <div className={styles.penImageWrapperRight}>
                {selectedStep?.description ? (
                  parse(selectedStep.description)
                ) : null}
              </div>
            </div>
          </Col>

        </Row>
      </Container>
    </div>
  );
};

export default YourPathSliderSection;