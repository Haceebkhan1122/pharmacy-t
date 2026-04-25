import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./frameworkForObesity.module.scss";
import Image from "next/image";

const FrameworkForObesity = ({ widgetData }) => {
  const cards = widgetData?.data || [];

  const title = widgetData?.heading || "";
  const subtitle = widgetData?.description || "";

  const renderTitle = () => {
    const formattedTitle = title.replace(
      /(\[5\])$/,
      '<sup>$1</sup>'
    );

    return (
      <h3
        className={styles.title}
        dangerouslySetInnerHTML={{ __html: formattedTitle }}
      />
    );
  };

  const renderSubtitle = () => {
    if (!subtitle) return null;

    return (
      <div
        className={styles.subtitle}
        dangerouslySetInnerHTML={{ __html: subtitle }}
      />
    );
  };

  return (
    <section className={styles.wrapper}>
      <Container>
        <Row>
          <Col>
            <div className={styles.frameworkHeader}>
              {renderTitle()}
              {renderSubtitle()}
            </div>
          </Col>
        </Row>

        <Row className="justify-content-center">
          {cards.map((card) => (
            <Col xl={4} lg={6} md={6} sm={12} key={card.id} className="mb-3">
              <div className={styles.componentCard}>
                {card.image ? (
                  <Image
                    className={styles.cardIcon}
                    src={card.image}
                    alt={card.heading}
                    width={72}
                    height={72}
                  />
                ) : null}

                <h4 className={styles.cardTitle}>{card.heading}</h4>

                <div
                  className={styles.cardDescription}
                  dangerouslySetInnerHTML={{ __html: card.description }}
                />
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default FrameworkForObesity;