import { Container, Row, Col } from "react-bootstrap";
import styles from "./doseCalculation.module.scss";
import parse from "html-react-parser";

export default function AutoInjector({ widgetData }) {
  return (
    <section className={styles.wrapper}>
      <Container fluid>
        <Row className="g-0">
          <Col lg={6} className={styles.left}>
            <img
              src={widgetData?.data[0]?.image}
              alt="Dose Calculation"
              className={styles.image}
            />
          </Col>

          <Col lg={6} className={styles.right}>
            <h3 className={styles.title}>{widgetData?.heading}</h3>

            <div className={styles.doseSection}>
              <h4 className={styles.sectionTitle}>{widgetData?.data[0]?.card_1_head}</h4>
              <div className={styles.doseCards}>
                <img src={widgetData?.data[0]?.card_1_icon} alt="Dose Calculation" className={styles.cardIcon} />
              </div>
              <p className={styles.instruction}>
                {parse(widgetData?.data[0]?.card_1_desc)}
              </p>
            </div>

            <div className={styles.doseSection}>
              <h4 className={styles.sectionTitle}>{widgetData?.data[0]?.card_2_head}</h4>
              <div className={styles.doseCards}>
                <img src={widgetData?.data[0]?.card_2_icon} alt="Dose Calculation" className={styles.cardIcon} />
              </div>
              <p className={styles.instruction}>
                {parse(widgetData?.data[0]?.card_2_desc)}
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
