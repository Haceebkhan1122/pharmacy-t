"use client";

import styles from "./mechanismHero.module.scss";
import { Col, Container, Row } from "react-bootstrap";
import parse from "html-react-parser";

export default function Page({ widgetData }) {

  return (
    <div>
      <main className="flex-1 flex justify-center p-6">
        <section className="">
          <div className={styles.outerFrame}>
            <Container className={styles.container}>
              <Row className="justify-content-center justify-content-center">
                <Col lg={6} md={6} className={`${styles.cardContainer} my-auto`}>
                  {/* RIGHT: white card with form */}
                  <article className={styles.card}>
                    <p className={styles.cardTitle}>
                      {widgetData?.heading}
                    </p>
                    <p className={styles.cardDescription}>
                      {parse(widgetData?.description)}
                    </p>
                  </article>
                </Col>
                <Col lg={6} md={6} className="pe-0 my-4 ms-auto">
                  <aside className={styles.left}>
                    <div className={styles.leftInner}>
                      <div className={styles.imageMask}>
                        <img
                          src={widgetData?.data?.[0]?.image}
                          alt="hero image"
                          className="object-contain"
                          priority
                          loading="eager"
                        />
                      </div>
                    </div>
                  </aside>
                </Col>
              </Row>
            </Container>
          </div>
        </section>
      </main>
    </div>
  );
}
