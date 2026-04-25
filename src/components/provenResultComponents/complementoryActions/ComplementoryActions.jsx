import { Container, Row, Col } from "react-bootstrap";
import styles from "./complementoryActions.module.scss";

const ComplementoryActions = ({widgetData}) => {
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
        {/* Header */}
        <Row className={styles.header}>
          <Col lg={12}>
              <h3
                className={styles.title}
                dangerouslySetInnerHTML={{ __html: formattedTitle }}
              />
          </Col>
        </Row>

        <Row className="align-items-center">
          {/* Product Image */}
          <Col lg={12} className="text-center">
            <div className={styles.product}>
              <img
                src={image}
                alt="Complementory Actions"
                className="img-fluid"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ComplementoryActions;
