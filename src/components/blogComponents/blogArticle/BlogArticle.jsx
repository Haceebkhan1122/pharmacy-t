"use client";

import { Col, Container, Row } from "react-bootstrap";
import Image from "next/image";
import React from "react";
import styles from './blogArticle.module.scss';
import BlogArticleSingle from '../blogArticleSingle/BlogArticleSingle';
import { useRouter } from "next/navigation";
import parse from "html-react-parser";

export default function BlogArticle({ widgetData }) {
  const router = useRouter();
  const data = widgetData?.data;

  return (
    <div className={`${styles.blogArticle}`}>
      <Container>
        <Row>
          <Col md={6}>
            <div className={`${styles.article}`}>
              <div
              className={styles.imgWrapper}
              >
                <Image
                  src={data[0]?.image}
                  alt="Nutrition Article Image"
                  fill
                  priority
                  style={{ objectFit: "cover" }}
                />
              </div>
              <h6>{data[0]?.heading}</h6>
              <h4>{data[0]?.sub_head}</h4>
              <p>{parse(data[0]?.description || "")}</p>
              <button onClick={() => router.push(`${data[0]?.redirect_url}`)}>
               {data[0]?.button_text}
              </button>
            </div>
          </Col>
          <Col md={6}>
            <div className={`${styles.fitnessArticleList}`}>
              <Container>
                <Row>
                  <Col md={12} style={{ marginBottom: "30px", padding: "0" }}>
                    <BlogArticleSingle
                      href={data[1]?.redirect_url}
                      img={data[1]?.image}
                      heading={data[1]?.heading}
                      subHeading={data[1]?.sub_head}
                      buttonText={data[1]?.button_text}
                    />
                  </Col>
                  <Col md={12} style={{ marginBottom: "30px", padding: "0" }}>
                    <BlogArticleSingle
                      href={data[2]?.redirect_url}
                      img={data[2]?.image}
                      heading={data[2]?.heading}
                      subHeading={data[2]?.sub_head}
                      buttonText={data[2]?.button_text}
                    />
                  </Col>
                  <Col md={12} style={{ padding: "0" }}>
                    <BlogArticleSingle
                     href={data[3]?.redirect_url}
                      img={data[3]?.image}
                      heading={data[3]?.heading}
                      subHeading={data[3]?.sub_head}
                      buttonText={data[3]?.button_text}
                    />
                  </Col>
                </Row>
              </Container>
            </div>
          </Col>
          <Col lg={12} className={`${styles.spacing}`}>
            <hr></hr>
          </Col>
        </Row>
      </Container>
    </div>
  );
}