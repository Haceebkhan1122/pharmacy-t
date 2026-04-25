import React from "react"
import { Col, Container, Row } from "react-bootstrap"
import styles from './blogReadArticle.module.scss';
import BlogArticleSingle from '../blogArticleSingle/BlogArticleSingle';

export default function FitnessReadArticle({ widgetData }) {
    const articles = widgetData?.data || []

    // Split into two columns
    const leftColumn = articles.slice(0, 3)
    const rightColumn = articles.slice(3, 6)

    const renderArticles = (items) =>
        items?.map((item, index) => (
            <Col
                md={12}
                key={item?.id || index}
                style={{ marginBottom: "30px", padding: "0" }}
            >
                <BlogArticleSingle
                    href={item?.redirect_url}
                    img={item?.image}
                    heading={item?.heading}
                    subHeading={item?.sub_head}
                    buttonText={item?.button_text}
                />
            </Col>
        ))

    return (
        <div className={`${styles.blogReadArticle}`}>
            <Container>
                <Row>
                    <Col md={6} className="mb-4 mb-lg-0">
                        <div className={styles.nutritionArticleList}>
                            <Container>
                                <Row>
                                    {renderArticles(leftColumn)}
                                </Row>
                            </Container>
                        </div>
                    </Col>

                    <Col md={6}>
                        <div className={styles.nutritionArticleList}>
                            <Container>
                                <Row>
                                    {renderArticles(rightColumn)}
                                </Row>
                            </Container>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}