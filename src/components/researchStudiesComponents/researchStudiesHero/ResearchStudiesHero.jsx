"use client";

import Image from "next/image";
import styles from "./researchStudiesHero.module.scss";
import { Col, Container, Row } from "react-bootstrap";
import heroImage from "../../../assets/images/png/researchStudiesHero.png";
import { usePathname } from "next/navigation";
import parse from "html-react-parser";
export default function Page({ data }) {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ur") ? "ur" : "en";
  const handleSubmit = (e) => {
    e.preventDefault();
    // aage validation / API call yahan add karein
    console.log("submit");
  };

  return (
    <div>
      <main className="flex-1 flex justify-center p-6" id="whatistirzee">
        <section className="">
          <div className={styles.outerFrame}>
            <Container className={styles.container}>
              <Row className="justify-content-center justify-content-center">
                <Col lg={6} md={6} className={`${styles.cardContainer} my-auto`}>
                  {/* RIGHT: white card with form */}
                  <article className={styles.card}>
                    <p className={styles.cardTitle}>
                      Research at Tirzee
                    </p>
                    <p className={styles.cardDescription}>
                      At Tirzee, we are committed to advancing safe and effective care. By sharing our research with the medical community, we aim to improve standards and support evidence-based decision making.{" "}
                    </p>
                    <p className={styles.cardDescription}>
                      Our studies focus on program quality, safety, and patient adherence, using real-world evidence from self-directed members. By sharing these insights, we contribute meaningful knowledge to the medical community and help enhance patient outcomes.{" "}
                    </p>
                  </article>
                </Col>
                <Col lg={6} md={6} className="pe-0 my-4">
                  <aside className={styles.left}>
                    <div className={styles.leftInner}>
                      <div className={styles.imageMask}>
                        <Image
                          src={heroImage}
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
