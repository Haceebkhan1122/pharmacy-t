import Image from "next/image";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./aboutTirzee.module.scss";
import AboutTirzeePen from "../../assets/images/svg/aboutTirzeePen.svg";
import parse from "html-react-parser";

const AboutTirzee = ({ widgetData }) => {
  return (
    <section className={styles.wrapper} style={{backgroundImage: `url(${widgetData && widgetData?.data?.[0]?.image})`}}>
      {/* <Image src={widgetData && widgetData?.data?.[0]?.image} alt="Bg Image" width={100} height={100} className={styles.bgImage} /> */}
      <Container>
        {/* Header */}
        <Row className={styles.header}>
          <Col lg={9}>
            <h3 className={styles.title}>{widgetData?.heading}</h3>
            <p className={styles.desc}>
              {widgetData?.description && parse(widgetData?.description)}
            </p>
          </Col>
        </Row>

        {/* Product Area */}
        <Row className="align-items-center">
          {/* Product Image */}
          <Col lg={12} className="text-center">
            <div className={styles.product}>
              <img
                src={widgetData?.data?.[0]?.card_1_icon}
                alt="Tirzee Pen"
                priority
                className="img-fluid"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section >
  );
};

export default AboutTirzee;
