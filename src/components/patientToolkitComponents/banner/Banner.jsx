"use client";
import React, { useEffect, useState } from "react";
import styles from "./banner.module.scss";
import { Container, Row, Col } from "react-bootstrap";
import parse from "html-react-parser";

const Banner = ({ widgetData }) => {
  const [isMobileView, setIsMobileView] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth <= 767);
    };

    // initial check + listen for resizes
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const triggerElement = document.querySelector("#whatistirzee");
      if (!triggerElement) return;

      const triggerPoint = triggerElement.offsetTop;
      const scrollY = window.scrollY + window.innerHeight / 3;
      setShowButtons(scrollY >= triggerPoint);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // pick which slide set to use based on device
  const currentSlides = isMobileView ? widgetData?.data[0]?.card_1_icon : widgetData?.data[0]?.image;

  return (
    <div
      className={`${styles.bannerMain} bannerMainNew`}
      style={{
        backgroundImage: `url(${currentSlides})`,
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className={`${styles.wraper_arrow_top} ${
          showButtons ? styles.showBtnArrow : ""
        } `}
        onClick={() => window.scrollTo(0, 0)}
      >
        <span className={styles.arrowUpSvg}></span>
      </div>
      <Container className="h-100">
        <Row className="h-100 position-relative">
          <Col
            lg={5}
            md={6}
            className={`${styles["content-container"]} ms-auto my-auto`}
          >
            <h1>{widgetData?.heading}</h1>
            <p className={`${styles.text}`}>
              {parse(widgetData?.description)}
            </p>
            <button
              className={styles.DownloadButton}
              onClick={() =>
                window.open(
                  widgetData?.data[0]?.redirect_url,
                  "_blank",
                )
              }
            >
              <svg
    className={styles.downloadIcon}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
  >
    <path
      d="M16.5 22.0616L9.6692 15.2308L11.3556 13.4956L15.3 17.44V4H17.7V17.44L21.6444 13.4956L23.3308 15.2308L16.5 22.0616ZM7.3924 28C6.58413 28 5.9 27.72 5.34 27.16C4.78 26.6 4.5 25.9159 4.5 25.1076V20.7692H6.9V25.1076C6.9 25.2308 6.95133 25.3436 7.054 25.446C7.1564 25.5487 7.2692 25.6 7.3924 25.6H25.6076C25.7308 25.6 25.8436 25.5487 25.946 25.446C26.0487 25.3436 26.1 25.2308 26.1 25.1076V20.7692H28.5V25.1076C28.5 25.9159 28.22 26.6 27.66 27.16C27.1 27.72 26.4159 28 25.6076 28H7.3924Z"
      fill="currentColor"
    />
  </svg>
              {widgetData?.data[0]?.button_text }
            </button>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Banner;
