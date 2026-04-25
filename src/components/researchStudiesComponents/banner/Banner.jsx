"use client";
import React, { useEffect, useState } from "react";
import styles from "./banner.module.scss";
import { Container, Row, Col } from "react-bootstrap";
import Image from "next/image";

// Default fallbacks in case API data is missing
import ResearchStudiesBG from "../../../assets/images/png/researchStudiesBG.png";
import researchStudiesImageDefault from "../../../assets/images/png/researchStudiesImage.png";

const Banner = ({ widgetData }) => {
  const [isMobileView, setIsMobileView] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  // Extracting data from the API structure
  const { heading, description, data } = widgetData || {};
  const apiAssets = data?.[0] || {};

  useEffect(() => {
    const handleResize = () => setIsMobileView(window.innerWidth <= 767);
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

  // Use API images if available, otherwise fallback to local assets
  // Based on your JSON, 'image' looks like the background and 'card_1_icon' looks like the floating asset
  const backgroundImage = apiAssets.image || ResearchStudiesBG?.src;
  const foregroundImage = apiAssets.card_1_icon || researchStudiesImageDefault;

  return (
    <div
      className={`${styles.bannerMain} bannerMainNew`}
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover", // Changed to cover for better responsive filling
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className={`${styles.wraper_arrow_top} ${showButtons ? styles.showBtnArrow : ""
          } `}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <span className={styles.arrowUpSvg}></span>
      </div>

      <Container className="h-100">
        <Row className="h-100 position-relative align-items-center">
          <Col lg={6} md={6} className="mt-auto">
            <div className={styles.imageWrapper}>
              {/* <Image
                src={foregroundImage}
                width={500} // Adjust based on your design
                height={500}
                className={`${styles.imageBanner}`}
                alt={heading || "banner image"}
                priority // Load this immediately
              /> */}
            </div>
          </Col>
          <Col
            lg={5}
            md={6}
            className={`${styles["content-container"]} mx-auto my-auto`}
          >
            <h1>{heading || "Research Studies"}</h1>
            <div
              className={`${styles.text}`}
              dangerouslySetInnerHTML={{ __html: description || "Peer-reviewed research on member outcomes and health insights" }}
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Banner;