import { Container, Row, Col } from "react-bootstrap";
import styles from "./rapidRiseInDiabetes.module.scss";

const RapidRiseInDiabetes = ({widgetData}) => {
  return (
    <section className={styles.wrapper}>
      <Container>
        {/* Header */}
        <Row className={styles.header}>
          <Col lg={9}>
            <h3 className={styles.title}>{widgetData?.heading}</h3>
          </Col>
        </Row>

        {/* Product Area */}
        <Row className="align-items-center">
          {/* Product Image */}
          <Col lg={6} md={6} className="text-center">
            <div className={styles.product}>
              <img
                src={widgetData?.data?.[0]?.card_1_icon}
                alt="diabetes"
                className="img-fluid"
              />
            </div>
          </Col>
          <Col lg={6} md={6} className="text-center mt-3 mt-sm-0">
            <div className={styles.product}>
              <img
                src={widgetData?.data?.[0]?.image}
                alt="Obesity"
                className="img-fluid"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default RapidRiseInDiabetes;
