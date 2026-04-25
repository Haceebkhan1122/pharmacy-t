import Image from "next/image";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./autoInjector.module.scss";
import parse from "html-react-parser";

export default function AutoInjector({ widgetData }) {
  const item = widgetData?.data?.[0];
  // Convert backend structure → array
  const features = [1, 2, 3, 4]?.map((num) => ({
    text: item?.[`card_${num}_head`],
    icon: item?.[`card_${num}_icon`],
  }));

  return (
    <section className={styles.wrapper}>
      <Container fluid>
        <Row className="g-0">
          
          {/* LEFT IMAGE */}
          <Col lg={6} className={styles.left}>
            {/* {item?.image && ( */}
              <img
                src={item.image}
                alt="Auto injector device"
                className={styles.image}
              />
            {/* )} */}
          </Col>

          {/* RIGHT CONTENT */}
          <Col lg={6} className={styles.right}>
            <h3 className={styles.title}>
              {widgetData?.heading}
            </h3>

            {/* FEATURES LIST */}
            <div className={styles.list}>
              {features?.map((feature, index) => {
                if (!feature.text) return null;

                return (
                  <div key={index} className={styles.card}>
                    <span className={styles.number}>
                    {feature.icon && (
                       <Image
                        src={feature.icon}
                        alt={`icon-${index}`}
                        width={32}
                        height={32}
                    />
                      )}
                    </span>
                    <p>{feature.text}</p>
                  </div>
                );
              })}
            </div>

            {/* DESCRIPTION (HTML) */}
            <div className={styles.mildFoods}>
              {item?.card_5_desc
                ? parse(item.card_5_desc)
                : null}
            </div>

          </Col>
        </Row>
      </Container>
    </section>
  );
}