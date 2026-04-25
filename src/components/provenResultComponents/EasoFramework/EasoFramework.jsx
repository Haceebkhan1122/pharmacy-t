import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./easoFramework.module.scss";

const EasoFramework = ({ widgetData }) => {
  const cards = widgetData?.data || [];

  const title = widgetData?.heading || "";
 const rawHTML = widgetData?.description || "";

// h1 → h3 fix
const cleanedHTML = rawHTML
  .replace(/<h1>/g, "<h3>")
  .replace(/<\/h1>/g, "</h3>");

// extract title
const titleMatch = cleanedHTML.match(/<h3>(.*?)<\/h3>/);
const takeawaysTitle = titleMatch ? titleMatch[1] : "";

// extract list items
const listItems = [...cleanedHTML.matchAll(/<li>(.*?)<\/li>/g)].map(
  (item) => item[1]
);
  

  const renderTitle = () => {
    return (
      <h3 className={styles.title}>
        {title}
      </h3>
    );
  };

  return (
    <section className={styles.wrapper}>
      <Container>
        {/* Main Heading */}
        <Row>
          <Col>
            <div className={styles.frameworkHeader}>
              {renderTitle()}
            </div>
          </Col>
        </Row>

        {/* Component Cards */}
        <Row className="justify-content-center">
          {cards.map((card, index) => (
            <Col xl={4} lg={6} md={6} sm={12} key={card.id} className="mt-2">
              <div
                className={`${styles.componentCard} ${
                  styles[`card${index + 1}`] || ""
                }`}
              >
                <h4 className={styles.cardTitle}>{card.heading}</h4>

                <div
                  className={styles.cardDescription}
                  dangerouslySetInnerHTML={{ __html: card.description }}
                />
              </div>
            </Col>
          ))}
        </Row>

        {/* Key Takeaways (from API HTML) */}
        <div className={styles.keyTakeaways}>
  {takeawaysTitle && (
    <h3 className={styles.takeawaysTitle}>{takeawaysTitle}</h3>
  )}

  <ul className={styles.takeawaysList}>
    {listItems.map((item, index) => (
      <li
        key={index}
        className={styles.takeawayItem}
        dangerouslySetInnerHTML={{ __html: item }}
      />
    ))}
  </ul>
</div>
      </Container>
    </section>
  );
};

export default EasoFramework;