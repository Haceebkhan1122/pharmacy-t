"use client";
import React from "react";
import styles from "./cta.module.scss";
import { Container, Row, Col } from "react-bootstrap";

const CTA = ({ widgetData }) => {

  return (
    <div className={`${styles.howitworks}`}>
      <Container className={styles.container}>
        {/* CTA BAR (big orange) */}
        <Row className={styles.ctaRow}>
          <Col lg={12}>
            <div className={styles.ctaCard}>
              <Row className="mx-auto justify-content-center align-items-center h-100">
                <Col lg={5} md={6}>
                  <div className={styles.ctaContent}>
                    <h3 className={styles.ctaTitle}>
                      {widgetData?.heading}
                    </h3>
                    <button className={styles.ctaButton} onClick={() => window.open(widgetData?.data?.[0]?.redirect_url, "_blank")}>
                     {widgetData?.data?.[0]?.button_text}
                      <span className={styles.ctaArrow}>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="32"
                          height="32"
                          viewBox="0 0 32 32"
                          fill="none"
                        >
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M23.8768 15.9982L14.9375 7.05882L17.0588 4.9375L28.1194 15.9982L17.0588 27.0588L14.9375 24.9376L23.8768 15.9982Z"
                            fill="#1A1A1A"
                          />
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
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
                      <img
                        src={widgetData?.data?.[0]?.image}
                        alt="doctor"
                        className={styles.doctorImage}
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
