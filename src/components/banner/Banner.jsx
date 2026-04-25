"use client";
import React, { useEffect, useState, useRef } from "react";
import styles from "./banner.module.scss";
import { Container, Row, Col} from "react-bootstrap";
import bgResponsive1 from "../../assets/images/png/bannerResponsive.png";
import bgResponsive2 from "../../assets/images/png/bannerResponsive2.png";
import bgResponsive3 from "../../assets/images/png/bannerResponsive3.png";
import Image from "next/image";
import parse from "html-react-parser";

const Banner = ({ widgetData }) => {
  const [isMobileView, setIsMobileView] = useState(false);


  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth <= 767);
    };

    // initial check + listen for resizes
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const slides = widgetData?.data;
  const slidesResponsive = [
    bgResponsive1?.src ?? bgResponsive1,
    bgResponsive2?.src ?? bgResponsive2,
    bgResponsive3?.src ?? bgResponsive3,
  ];

  const currentSlides = isMobileView ? slidesResponsive : slides;

  const [bgIndex, setBgIndex] = useState(0);
  const intervalMs = 5000; // autoplay interval
  const timerRef = useRef(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    setBgIndex((prev) => (prev >= currentSlides.length ? 0 : prev));

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (!pausedRef.current) {
        setBgIndex((i) => (i + 1) % currentSlides.length);
      }
    }, intervalMs);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [currentSlides.length, isMobileView]);

  useEffect(() => {
    setBgIndex(0);
  }, [isMobileView]);

  const bgImage = !isMobileView ? widgetData && widgetData?.data?.[0]?.image : widgetData && widgetData?.data?.[0]?.card_2_icon

  return (
    <div
      className={`${styles.bannerMain} bannerMainNew`}
    style={{
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      transition: "background-image 0.6s ease-in-out", 
    }}
    >
      <Container className="h-100">

        <Row className="h-100 position-relative">
          {/* <Image src={widgetData && widgetData?.data?.[0]?.card_1_icon} className={`${styles.imageBanner} img-fluid`} alt='banner image' fill /> */}
          <Col lg={6} md={6} className="mt-auto">
          </Col>
          <Col
            lg={5}
            md={6}
            className={`${styles["content-container"]} mx-auto my-auto`}
          >
            <h1
            >
              {widgetData && widgetData?.data?.[0]?.heading}
            </h1>
            <p
              className={`${styles.text} ${styles.whiteText}`}
            >
              {parse(widgetData && widgetData?.data?.[0]?.description || "")}
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Banner;
