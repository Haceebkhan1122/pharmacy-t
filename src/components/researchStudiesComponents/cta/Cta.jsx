"use client";
import React from "react";
import styles from "./cta.module.scss";
import { Container, Row, Col } from "react-bootstrap";
import Image from "next/image";
import { useRouter } from "next/navigation";

// Fallback image in case API image is missing
import DoctorImageFallback from "../../../assets/images/svg/doctorBoyImage.svg";

const CTA = ({ widgetData }) => {
  const router = useRouter();

  // 1. Extract dynamic data
  const heading = widgetData?.heading || "The science behind how Tirzee works";
  const apiAssets = widgetData?.data?.[0] || {};

  // 2. Map Image and Button Text
  const displayImage = apiAssets.image || DoctorImageFallback;
  const buttonLabel = apiAssets.button_text || "Explore the science";
  const redirectPath = widgetData?.redirect_url || "/science"; // Logic for button click

  return (
    <div className={`${styles.howitworks}`}>
      <Container className={styles.container}>
        <Row className={styles.ctaRow}>
          <Col lg={12}>
            <div className={styles.ctaCard}>
              <Row className="mx-auto justify-content-center align-items-center h-100">
                <Col lg={5} md={6}>
                  <div className={styles.ctaContent}>
                    <h3 className={styles.ctaTitle}>{heading}</h3>

                    <button
                      className={styles.ctaButton}
                      onClick={() => router.push(redirectPath)}
                    >
                      {buttonLabel}{" "}
                      <span className={styles.ctaArrow}>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="32"
                          height="32"
                          viewBox="0 0 32 32"
                          fill="none"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M23.8768 15.9982L14.9375 7.05882L17.0588 4.9375L28.1194 15.9982L17.0588 27.0588L14.9375 24.9376L23.8768 15.9982Z"
                            fill="#1A1A1A"
                          />
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M26 17.5H2V14.5H26V17.5Z"
                            fill="#1A1A1A"
                          />
                        </svg>
                      </span>
                    </button>
                  </div>
                </Col>

                <Col lg={5} md={6} className="h-100 position-relative">
                  <div className={styles.ctaImageWrap}>
                    <div className={styles.doctorWrap}>
                      <Image
                        src={displayImage}
                        alt="science illustration"
                        width={400} 
                        height={400} 
                        className={styles.doctorImage}
                        priority
                      />
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default CTA;