"use client";

import { Container, Row, Col, Button } from "react-bootstrap";
import styles from "./howTirzeeWorks.module.scss";
import parse from "html-react-parser";
import Image from "next/image";

const TirzeeHowItWorks = ({ widgetData }) => {
  return (
    <section className={styles.wrapper}>
      <Container>
        {/* Header */}
        <Row className={styles.header}>
          <Col lg={8}>
            <h3 className={styles.title}>{widgetData?.heading}</h3>
            <p className={styles.desc}>
              {widgetData?.description && parse(widgetData?.description)}
            </p>
          </Col>
        </Row>

        {/* Top Card */}
        <Row className="justify-content-center">
          <Col lg={12}>
            <div className={`${styles.card}`}>
              <div className={styles.innerContent}>
                <div className={styles.iconWrapper}>
                  <Image src={widgetData?.data?.[0]?.image} width={67} height={80} alt="Icon" />
                </div>
                <p>
                  {widgetData?.data?.[0]?.heading}
                </p>
              </div>
            </div>
          </Col>
        </Row>

        {/* Bottom Cards */}
        <Row className={styles.bottomCardWrapper}>
          <Col lg={6} md={6}>
            <div className={`${styles.bottomCard}`}>
              <div className={styles.innerContent}>
                <div className={styles.iconWrapper}>
                  <Image src={widgetData?.data?.[0]?.card_1_icon} width={67} height={80} alt="Icon" />
                </div>
                <p>{widgetData?.data?.[0]?.card_1_head} </p>
              </div>
            </div>
          </Col>

          <Col lg={6} md={6}>
            <div className={`${styles.bottomCard}`}>
              <div className={styles.innerContent}>
                <div className={styles.iconWrapper}>
                  <Image src={widgetData?.data?.[0]?.card_2_icon} width={67} height={80} alt="Icon" />
                </div>
                <p>
                  {widgetData?.data?.[0]?.card_2_head}
                </p>
              </div>
            </div>
          </Col>
        </Row>

        {/* CTA */}
        <Row className="justify-content-center">
          <Col xs="auto">
            <Button className={styles.cta} onClick={() => window.location.href = (widgetData?.data?.[0]?.redirect_url)}>{widgetData?.data?.[0]?.button_text}</Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default TirzeeHowItWorks;
