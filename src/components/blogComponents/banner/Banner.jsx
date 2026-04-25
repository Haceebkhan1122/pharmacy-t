"use client";
import React, { useEffect, useState } from "react";
import styles from "./banner.module.scss";
import { Container, Row, Col } from "react-bootstrap";
import BlogBG from "../../../assets/images/png/blogBG.png";
import BlogMobileBg from "../../../assets/images/png/blogMobileBg.png";
import BlogImage from "../../../assets/images/png/blogImage.png";
import Image from "next/image";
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
  const currentSlides = isMobileView
    ? widgetData?.data[0]?.card_1_icon
    : widgetData?.data[0]?.image;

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
          <Col lg={6} md={6} className="mt-auto">
          </Col>
          <Col
            lg={5}
            md={6}
            className={`${styles["content-container"]} mx-auto my-auto`}
          >
            <h1>{widgetData?.heading}</h1>
            <p className={`${styles.text}`}>
              {parse(widgetData?.description)}
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Banner;
