"use client";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./autoInjector.module.scss";
import { useMemo } from "react";

export default function AutoInjector({widgetData}) {

  const FEATURES = useMemo(() => {
    if (!widgetData?.data?.[0]) return [];

    const item = widgetData.data[0];
    // Order matters: card_1, card_2, card_3, card_4...
    const cards = [1, 2, 3, 4]?.map((i) => ({
      head: item[`card_${i}_head`],
      icon: item[`card_${i}_icon`],
      headColor: item[`card_${i}_color`] || "#000",
      innerColor: item[`card_${i}_inner_color`] || "#000",
    }));
    return cards.filter((c) => c.head); 
  }, [widgetData]);

  return (
    <section className={styles.wrapper}>
      <Container fluid>
        <Row className="g-0">
          <Col lg={6} md={6} className={styles.left}>
            <img
              src={widgetData?.data?.[0]?.image}
              alt="Auto injector device"
              className={styles.image}
            />  
          </Col>

          <Col lg={6} md={6} className={styles.right}>
            <h3 className={styles.title}>
              {widgetData?.heading}
            </h3>

            <div className={styles.list}>
              {FEATURES?.map((item, index) => (
                <div key={index} className={styles.card}>
                  <span className={styles.number}>{index + 1}</span>
                  <p style={{ color: item.headColor }}>{item.head}</p>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
