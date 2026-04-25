"use client";

import React from "react";
import styles from "./citations.module.scss";
import { Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const Citations = ({ widgetData }) => {
  return (
    <section className={styles.citationsection}>
      <Container className={styles.citationsContainer}>
        <h3 className={styles.headingTop}>{widgetData?.heading}</h3>

        <div className={styles.citationBox}>
          <div className={styles.citationInner}>
           <div dangerouslySetInnerHTML={{ __html: widgetData?.description || "" }} />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Citations;