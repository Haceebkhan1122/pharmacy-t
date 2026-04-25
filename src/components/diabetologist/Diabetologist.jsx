"use client";

import React, { useState } from "react";
import styles from "./diabetologist.module.scss";
import Image from "next/image";
import { Col, Container, Row, Button } from "react-bootstrap";
import playButton from "../../assets/images/svg/youtubeIcon.svg";
import VideoModal from "../videomodal/videomodal";
import parse from 'html-react-parser'


const Diabetologist = ({ widgetData }) => {
  const [open, setOpen] = useState(false);
  const [videoId, setVideoId] = useState("");
  return (
    <div className={`${styles.diabetologist}`}>
      <Container>
        <Row className="align-items-center justify-content-between">
          <Col md={12} className={`${styles.diabetologistImagesContainer}`}>
            {/* Header row */}
            <div className={styles.header}>
              <Col lg={8} xs={12}>
                <h3 className={styles.title}>
                    {widgetData?.heading}
                  </h3>
                  <p className={styles.desc}>
                  {widgetData?.description && parse(widgetData?.description)}
                  </p>
              </Col>
            </div>

            {/* Cards row: g-4 gives consistent horizontal/vertical spacing */}
            <Row className="g-4">
              <Col lg={4} md={6} sm={12} className="mt-3">
                <div
                  className={`${styles.diabetologistImageOne}`}
                  style={{backgroundImage: `url(${widgetData?.data?.[0]?.card_1_icon})`}}
                  onClick={() => {
                    setVideoId(widgetData?.data?.[0]?.card_1_link);
                    setOpen(true);
                  }}
                >
                  <h5>{widgetData?.data?.[0]?.card_1_head}</h5>
                  <span>{widgetData?.data?.[0]?.card_1_sub_head}</span>
                  <span className={styles.youtIco}>
                    <Image src={playButton} alt="play" />
                  </span>
                </div>
              </Col>

              <Col lg={4} md={6} sm={12} className="mt-3 ">
                <div
                  className={`${styles.diabetologistImageTwo}`}
                  style={{backgroundImage: `url(${widgetData?.data?.[0]?.card_2_icon})`}}
                  onClick={() => {
                    setVideoId(widgetData?.data?.[0]?.card_2_link);
                    setOpen(true);
                  }}
                >
                  <h5>{widgetData?.data?.[0]?.card_2_head}</h5>
                  <span>{widgetData?.data?.[0]?.card_2_sub_head}</span>
                  <span className={styles.youtIco}>
                    <Image src={playButton} alt="play" />
                  </span>
                </div>
              </Col>

              {/* third card: center on md (tablet) using mx-md-auto */}
              <Col lg={4} md={6} sm={12} className="mt-3 mx-md-auto">
                <div
                  className={`${styles.diabetologistImageThree}`}
                  style={{backgroundImage: `url(${widgetData?.data?.[0]?.card_3_icon})`}}
                  onClick={() => {
                    setVideoId(widgetData?.data?.[0]?.card_3_link);
                    setOpen(true);
                  }}
                >
                  <h5>{widgetData?.data?.[0]?.card_3_head}</h5>
                  <span>{widgetData?.data?.[0]?.card_3_sub_head}</span>
                  <span className={styles.youtIco}>
                    <Image src={playButton} alt="play" />
                  </span>
                </div>
              </Col>
            </Row>

            {/* CTA centered */}
            <Row className="justify-content-center mt-4">
                  <Col xs="auto">
                    <Button className={styles.cta} onClick={() => window.location.href = (widgetData?.data?.[0]?.redirect_url)}>{widgetData?.data?.[0]?.button_text}</Button>
                  </Col>
                </Row>
          </Col>
        </Row>
      </Container>

      <VideoModal
        isOpen={open}
        onClose={() => setOpen(false)}
        videoId={videoId}
      />
    </div>
  );
};

export default Diabetologist;
