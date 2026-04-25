"use client"
import React, { useEffect, useState } from "react";
import styles from "./howitworks.module.scss";
import { Container, Row, Col, Button } from "react-bootstrap";
import Image from "next/image";
import { usePathname } from "next/navigation";
import parse from 'html-react-parser'

const PROD_URL = "https://consult.health-fitness.pk/booking-confirmed";
const STAGING_URL = "https://staging-consult.health-fitness.pk/booking-confirmed";

const detectStagingHost = (hostname = "") => {
  const h = hostname.toLowerCase();
  return (
    h.includes("staging") ||
    h.includes("staging-")
  );
};

const Howitworks = ({ widgetData }) => {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ur") ? "ur" : "en";
  const [consultUrl, setConsultUrl] = useState(PROD_URL);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const host = window.location.hostname || "";
    if (detectStagingHost(host)) {
      setConsultUrl(STAGING_URL);
    } else {
      setConsultUrl(PROD_URL);
    }
  }, []);

  const handleStart = () => {
    // navigation via setting location (keeps current behavior)
    window.location.href = consultUrl;
  };
  return (
    <div className={`${styles.howitworks}`} id="results">
      <Container className={styles.container}>

        <Row className={styles.header}>
          <Col lg={10}>
            <h3 className={styles.title}>{widgetData?.heading}</h3>
            <p className={styles.desc}>
              {widgetData?.description && parse(widgetData?.description)}
            </p>
          </Col>
        </Row>

        <Row className="justify-content-center">
          <Col xs="auto">
            <Button className={styles.cta} onClick={() => window.location.href = (widgetData?.data?.[0]?.redirect_url)}>{widgetData?.data?.[0]?.button_text}</Button>
          </Col>
        </Row>

        {/* TOP TWO PANELS */}
        <Row className={styles.statsRow1}>
          <Col lg={6} className={styles.cardCol} sm={6} md={6}>
            <div className={styles.statCard} data-theme="pink">
              <div className={styles.statInner}>
                <div className={styles.statContentContainer}>
                  <h2 className={styles.statValue}>{widgetData?.data?.[0]?.heading}</h2>
                  <p className={styles.statLead}>
                    {widgetData?.data?.[0]?.sub_head}
                  </p>
                </div>
                <p className={styles.statNote}>
                  {parse(widgetData?.data?.[0]?.description || "")}
                </p>
              </div>

              <div className={styles.bottomImageWrap}>
                <div className={styles.bottomImageInner}>
                  <Image
                    width={252}
                    height={216}
                    src={widgetData?.data?.[0]?.image}
                    alt="Girl"
                    className={styles.bottomImage}
                  />
                </div>
              </div>
            </div>
          </Col>

          <Col lg={6} className={styles.cardCol} sm={6} md={6}>
            <div className={styles.statCard} data-theme="blue">
              <div className={styles.statInner}>
                <div className={styles.statContentContainer}>
                  <h2 className={styles.statValue}>{widgetData?.data?.[1]?.heading}</h2>
                  <p className={styles.statLead}>
                    {widgetData?.data?.[1]?.sub_head}
                  </p>
                </div>
                <p className={styles.statNote}>
                  {parse(widgetData?.data?.[1]?.description || "")}
                </p>
              </div>

              <div className={`${styles.bottomImageWrap} ${styles.secondImage}`}>
                <div className={styles.bottomImageInnerRight}>
                  <Image
                    width={252}
                    height={216}
                    src={widgetData?.data?.[1]?.image}
                    alt="Boy"
                    className={styles.bottomImageRight}
                  />
                </div>
              </div>
            </div>
          </Col>
        </Row>

        {/* CTA BAR (big orange) */}
        <Row className={styles.ctaRow}>
          <Col lg={12}>
            <div className={styles.ctaCard}>
              <Row className="mx-auto justify-content-center align-items-center h-100">
                <Col lg={6}>
                  <div className={styles.ctaContent}>
                    <h3 className={styles.ctaTitle}>
                      {widgetData?.data?.[2]?.heading}
                    </h3>
                    <p className={styles.desc1}>
                      {widgetData?.data?.[2]?.sub_head}

                    </p>
                    <p className={styles.desc2}>
                      {parse(widgetData?.data?.[2]?.description)}

                    </p>
                    {/* <button className={styles.ctaButton} onClick={handleStart}>
                      {data?.HomePage?.howitWorkSection?.bottom_button}{" "}
                      <span className={styles.ctaArrow}>
                        {locale === "ur" ?
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                              <path d="M6.1232 15.9981L15.0625 7.05876L12.9412 4.93744L1.8806 15.9981L12.9412 27.0587L15.0625 24.9375L6.1232 15.9981Z" fill="#1A1A1A" />
                              <path d="M4 17.4999H28V14.4999H4V17.4999Z" fill="#1A1A1A" />
                            </svg>
                          </>
                          :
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
                        }
                      </span>
                    </button> */}
                  </div>
                </Col>
                <Col lg={5} className="h-100 position-relative">
                  <div className={styles.ctaImageWrap}>
                    <div className={styles.doctorWrap}>
                      <Image
                        width={252}
                        height={216}
                        src={widgetData?.data?.[2]?.image}
                        alt="doctor"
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

export default Howitworks;
