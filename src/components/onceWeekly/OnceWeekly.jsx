"use client";

import Image from "next/image";
import styles from "./onceWeekly.module.scss";
import { Col, Container, Row } from "react-bootstrap";
import JourneyBoyImage from "../../assets/images/png/JourneyTirzeeBoy1.png";
import parse from "html-react-parser";

export default function Page({ data }) {

  return (
    <div id='howtouse'>
      <main className="flex-1 flex justify-center p-6">
        <section className="">
          <div className={styles.outerFrameSemP}>
            <Container className={styles.containerSemP}>
              <Row className=" justify-content-center ">
                <Col lg={5} md={5} className="pe-0">
                  <aside className={styles.leftSemP}>
                    <div className={styles.leftInnerSemP}>
                      <div className={styles.imageMaskSemP}>
                        <Image
                          src={JourneyBoyImage}
                          alt="Person"
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </aside>
                </Col>
                <Col lg={6} md={6} className={`${styles.cardContainerSemP} ms-auto my-auto`}>
                  {/* RIGHT: white card with form */}
                  <article className={styles.cardSemP}>
                    <p className={styles.cardTitleSemP}>
                      {data?.HomePage?.tirzeeJourneySection?.journey_title}
                    </p>
                    <p className={styles.cardDescriptionSemP}>
                      {parse(data?.HomePage?.tirzeeJourneySection?.journey_description1)}
                    </p>
                    <p className={styles.cardDescriptionSemP}>
                      {parse(data?.HomePage?.tirzeeJourneySection?.journey_description2)}{" "}
                    </p>

                    <p className={styles.cardFooterSemP}>
                      {parse(data?.HomePage?.tirzeeJourneySection?.journey_description3)}
                    </p>
                  </article>
                </Col>
              </Row>
            </Container>
          </div>
        </section>
      </main>
    </div>
  );
}
