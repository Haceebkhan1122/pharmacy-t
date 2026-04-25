import { Container, Row, Col } from "react-bootstrap";
import styles from "./receptorActivation.module.scss";

const ReceptorActivation = ({ widgetData }) => {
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
          <Col lg={12} className="text-center">
            <div className={styles.product}>
              <img
                src={widgetData?.data?.[0]?.image}
                alt="Receptor Activation"
                className="img-fluid"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ReceptorActivation;
