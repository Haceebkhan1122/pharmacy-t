import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./treatmentAlgorithm.module.scss";

const TreatmentAlgorithm = ({ widgetData }) => {
  const title = widgetData?.heading || "";
  const image = widgetData?.data?.[0]?.image;

  // optional: [6] ko superscript banana
  const formattedTitle = title.replace(
    /(\[\d+\])/,
    '<sup style="font-size:0.65em;">$1</sup>'
  );

  return (
    <section className={styles.wrapper}>
      <Container>
        {/* Heading */}
        <Row>
          <Col>
            <div className={styles.header}>
              <h3
                className={styles.title}
                dangerouslySetInnerHTML={{ __html: formattedTitle }}
              />
            </div>
          </Col>
        </Row>

        {/* Scrollable Image */}
        {image && (
          <Row>
            <Col>
              <div className={styles.scrollContainer}>
                <div className={styles.imageWrapper}>
                  <img
                    src={image}
                    alt={title}
                    className={styles.algorithmImage}
                  />
                </div>
              </div>
            </Col>
          </Row>
        )}
      </Container>
    </section>
  );
};

export default TreatmentAlgorithm;