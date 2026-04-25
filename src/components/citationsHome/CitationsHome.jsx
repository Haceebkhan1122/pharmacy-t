"use client";

import React from "react";
import styles from "./citationsHome.module.scss";
import { Container } from "react-bootstrap";
import parse from "html-react-parser";
import "bootstrap/dist/css/bootstrap.min.css";

const CitationsHome = ({ widgetData }) => {
  return (
    <section className={styles.citationsection}>
      <Container className={styles.citationsContainer}>
        <h3 className={styles.headingTop}>{widgetData?.heading}</h3>

        <div className={styles.citationBox}>
          <div className={styles.citationInner}>
            <p className={styles.citationItem}>
              {widgetData?.description && parse(widgetData?.description)}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CitationsHome;