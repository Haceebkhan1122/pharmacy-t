"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./weightConditions.module.scss";


const LeftList = [
  "Cardiovascular Diseases (CVD)",
  "Type 2 Diabetes Mellitus (T2DM)",
  "Non-Alcoholic Fatty Liver Disease",
  "Obstructive Sleep Apnea (OSA)",
  "Osteoarthritis (Knee/Hip)",
];

const RightList = [
  "Polycystic Ovary Syndrome",
  "Obesity-related Cancers",
  "Chronic Kidney Disease (CKD)",
  "Depression/ Mental Health Disorders",
  "Gastroesophageal Reflux Disease (GERD)",
];

export default function WeightConditions({
}) {
  return (
    <section className={styles.wrapper} aria-labelledby="conditions-title">
        <Container>
      <div
        aria-label="Understanding weight related health conditions background"
      >
          {/* Title pill */}
          <div className={styles.titlePill} id="conditions-title">
            Understanding Weight Related Health Conditions
          </div>

          {/* Main layout: left card - center image - right card */}
          <Row className={styles.mainRow} noGutters="true">
            <Col xs={12} lg={4} className={styles.sideCol}>
              <div className={styles.infoCard}>
                <ul>
                  {LeftList.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
            </Col>

            <Col xs={12} lg={4} className={styles.sideCol}>
              <div className={styles.infoCard}>
                <ul>
                  {RightList.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
            </Col>
          </Row>
      </div>
        </Container>
    </section>
  );
}
