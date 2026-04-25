"use client";
import React from "react";
import styles from "./cta.module.scss";
import { Container, Row, Col } from "react-bootstrap";
import DoctorImage from "../../../assets/images/svg/doctorBoyImage.svg";
import Image from "next/image";
import { usePathname } from "next/navigation";

const CTA = ({ data }) => {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ur") ? "ur" : "en";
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
                      The science behind how Tirzee works
                    </h3>
                    <button className={styles.ctaButton}>
                     Explore the science{" "}
                      <span className={styles.ctaArrow}>
                        {locale === "ur" ? (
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
                              d="M6.1232 15.9981L15.0625 7.05876L12.9412 4.93744L1.8806 15.9981L12.9412 27.0587L15.0625 24.9375L6.1232 15.9981Z"
                              fill="#1A1A1A"
                            />
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M4 17.4999H28V14.4999H4V17.4999Z"
                              fill="#1A1A1A"
                            />
                          </svg>
                        ) : (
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
                              d="M25.8768 15.9981L16.9375 7.05876L19.0588 4.93744L30.1194 15.9981L19.0588 27.0587L16.9375 24.9375L25.8768 15.9981Z"
                              fill="#1A1A1A"
                            />
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M28 17.4999H4V14.4999H28V17.4999Z"
                              fill="#1A1A1A"
                            />
                          </svg>
                        )}
                      </span>
                    </button>
                  </div>
                </Col>
                <Col lg={5} md={6} className="h-100 position-relative">
                  <div className={styles.ctaImageWrap}>
                    <div className={styles.doctorWrap}>
                      <Image
                        src={DoctorImage}
                        alt="doctor"
                        className={styles.doctorImage}
                        priority
                        quality={70 - 85}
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
