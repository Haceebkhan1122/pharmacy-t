"use client";
import React from "react";
import styles from "./howTirzeeWorks.module.scss";
import { Container, Row, Col } from "react-bootstrap";
import Accordion from "react-bootstrap/Accordion";
import "bootstrap/dist/css/bootstrap.min.css";
import howitworkImg from "../../assets/images/svg/howitworkImg.svg";
import howitworkImgUrdu from "../../assets/images/svg/howItWorkUrduImage.svg";
import Image from "next/image";
import parse from 'html-react-parser';
import { usePathname } from "next/navigation";

const HowTirzeeWorks = ({ data }) => {
    const pathname = usePathname();
  const locale = pathname.startsWith("/ur") ? "ur" : "en";
   const how = data?.HomePage?.howTirzeeWroks || {};

  // Helper: convert newlines to <br/> so parser respects line breaks from JSON
  const formatAnswer = (text) => {
    if (!text && text !== "") return null;
    // Escape null/undefined; if already HTML you may remove this replacement
    const html = String(text).replace(/\r\n|\r|\n/g, "<br/>");
    return parse(html);
  };

  const steps = [
    {
      key: "step1",
      title: how.step1,
      answer: how.step1_answer,
    },
    {
      key: "step2",
      title: how.step2,
      answer: how.step2_answer,
    },
    {
      key: "step3",
      title: how.step3,
      answer: how.step3_answer,
    },
    {
      key: "step4",
      title: how.step4,
      answer: how.step4_answer,
    },
  ];

  return (
    <>
      <section className={`${styles.howTirzeeWorks}  pt-100  pb-100 tirzeeWorkSection`} id="dosing">
        <Container className="">
          <Row>
            <Col lg={6} className={styles.tirzeeContentSection}>
              <h3 className={`${styles.headingTop}`}>
                {how?.tirzee_title}
              </h3>
              <p className={styles.pera}>
                {" "}
               {how?.tirzee_description1}
              </p>
              <Accordion
                defaultActiveKey="0"
                className={`${styles.accordianCustom} accordianHIW`}
              >
                 {steps.map((s, idx) => (
                  <Accordion.Item eventKey={`${idx + 1}`} key={s.key}>
                    <Accordion.Header className={styles.accordianCustomHeader}>
                      <p className={styles.accordionTitle}>{parse(s.title)}</p>
                    </Accordion.Header>
                    <Accordion.Body className={styles.accordianCustomBody}>
                      {formatAnswer(s.answer)}
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Col>
            <Col lg={6} className="position-relative">
              <Image
                src={locale === "ur" ? howitworkImgUrdu : howitworkImg}
                className={`${styles.boxImageBottom11} `}
                alt="banner image"
                priority
                loading="eager"
                quality={85}
              ></Image>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default HowTirzeeWorks;
