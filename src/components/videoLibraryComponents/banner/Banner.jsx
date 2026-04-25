"use client";
import React, { useEffect, useState } from "react";
import styles from "./banner.module.scss";
import { Container, Row, Col } from "react-bootstrap";
import VideoLibraryBG from "../../../assets/images/png/videoLibraryBG.png";
import VideoLibraryMobileBg from "../../../assets/images/png/videoMobileBg.png"
import VideoLibraryImage from "../../../assets/images/png/videoLibraryImage.png";
import Image from "next/image";

const Banner = ({ data }) => {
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
    ? VideoLibraryMobileBg?.src
    : VideoLibraryBG?.src;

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
            <Image
              src={VideoLibraryImage}
              className={`${styles.imageBanner}`}
              alt="banner image"
            ></Image>
          </Col>
          <Col
            lg={5}
            md={6}
            className={`${styles["content-container"]} mx-auto my-auto`}
          >
            <h1>Video Library</h1>
            <p className={`${styles.text}`}>
             Videos, podcasts, and experiences on Tirzee GLP-1 therapy.
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Banner;
