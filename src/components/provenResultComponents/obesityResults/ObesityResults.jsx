import Image from "next/image";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./obesityResults.module.scss";
import RapidRiseOne from "../../../assets/images/png/obesityresults.png";

const ObesityResults = ({ widgetData }) => {
  const sections = widgetData?.data?.filter(Boolean) || [];

  const leftCount = 5;
  const rightCount = 6;

  const leftSections = sections.slice(0, leftCount);
  const rightSections = sections
    .slice(leftCount, leftCount + rightCount)
    .concat(sections.slice(leftCount + rightCount));

  const renderSection = (section) => (
    <div key={section.id} className={styles.section}>
      <h4 className={styles.sectionTitle}>{section.heading}</h4>

      {section.description && (
        <div
          className={styles.sectionDescription}
          dangerouslySetInnerHTML={{ __html: section.description }}
        />
      )}
    </div>
  );

   const title = widgetData?.heading || "";
   const renderTitle = () => {
    const formattedTitle = title.replace(
      /(\[4\])$/,
      '<sup>$1</sup>'
    );

    return (
      <h3
        className={styles.title}
        dangerouslySetInnerHTML={{ __html: formattedTitle }}
      />
    );
  };

  return (
    <section className={styles.wrapper}>
      <Container>
        <Row className={styles.header}>
          <Col lg={12}>
            <h3 className={styles.title}>
              {renderTitle()}
            </h3>
          </Col>
        </Row>
      </Container>

      <div className={styles.band}>
        <div className={styles.silhouette}>
          <Image
            src={RapidRiseOne}
            alt=""
            fill
            style={{ objectFit: "contain" }}
            priority
          />
        </div>

        <Container className={styles.columnsWrap}>
          <div className={styles.columns}>
            <div className={styles.col}>{leftSections.map(renderSection)}</div>
            <div className={styles.col}>{rightSections.map(renderSection)}</div>
          </div>
        </Container>
      </div>

      <Container>
       <Row>
          <Col>
           {widgetData?.description && (
              <div
                className={styles.alertBanner}
                dangerouslySetInnerHTML={{ __html: widgetData?.description }}
              />
            )}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ObesityResults;