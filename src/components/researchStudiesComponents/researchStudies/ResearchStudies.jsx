"use client";
import React from "react";
import styles from "./researchStudies.module.scss";
import { Container } from "react-bootstrap";

const ResearchStudies = ({ widgetData }) => {
  // 1. Pull the array of studies from the widgetData 'data' property
  const studies = Array.isArray(widgetData?.data) ? widgetData.data : [];

  // 2. Map top-level heading/description if the API provides them for the section
  const sectionTitle = widgetData?.heading || "Our Research Studies";
  const sectionSubtitle = widgetData?.description || "Browse clinical and real-world studies detailing Tirzee program quality, safety, & member adherence.";

  return (
    <section className={styles.wrapper}>
      <Container>
        {/* Header Section */}
        <div className={styles.header}>
          <h3 className={styles.title}>{sectionTitle}</h3>
          <div
            className={styles.subtitle}
            dangerouslySetInnerHTML={{ __html: sectionSubtitle }}
          />
        </div>

        {/* Dynamic Cards Grid */}
        <div className={styles.cardsGrid}>
          {studies.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.cardContent}>
                {/* Journal & Authors */}
                <p className={styles.journal}>{item.heading}</p>

                {/* Full Study Title */}
                <h3 className={styles.cardTitle}>{item.sub_head}</h3>

                {/* Publication Date (Parsed from HTML) */}
                <div
                  className={styles.date}
                  dangerouslySetInnerHTML={{ __html: item.description }}
                />

                {/* Dynamic Button with Redirect */}
                <button
                  className={styles.viewButton}
                  onClick={() => {
                    if (item.redirect_url) {
                      window.open(item.redirect_url, "_blank", "noopener,noreferrer");
                    }
                  }}
                >
                  {item.button_text || "View Research"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ResearchStudies;