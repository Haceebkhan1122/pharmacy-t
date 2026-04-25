import React from "react";
import styles from "./knowYourTirzee.module.scss";
import { Container } from "react-bootstrap";
import parse from "html-react-parser";

const KnowYourTirzee = ({ widgetData }) => {
  const cards = widgetData?.data || [];

  return (
    <section className={styles.wrapper}>
      <Container>
        {/* Header */}
        <div className={styles.header}>
          <h3 className={styles.title}>{widgetData?.heading}</h3>
          <p className={styles.subtitle}>
            {parse(widgetData?.description || "")}
          </p>
        </div>

        {/* Research Cards Grid */}
        <div className={styles.cardsGrid}>
          {cards?.map((item, index) => (
            <div
              key={item.id}
              className={`${styles.card} ${styles[`card${index + 1}`]}`}
            >
              <div
                className={styles.cardContent}
              >
                <div className={styles.iconWrapper}>
                  <img
                    src={item.image}
                    alt={item.heading}
                    className={styles.cardIcon}
                  />
                </div>

                <h3 className={styles.cardTitle}>
                  {item.heading}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default KnowYourTirzee;
