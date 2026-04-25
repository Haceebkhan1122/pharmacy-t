import React from 'react'
import styles from './blogArticleSingle.module.scss';
import { Col, Row } from 'react-bootstrap';
import Image from 'next/image';
import Link from 'next/link';

const BlogArticleSingle = ({img,href, heading, subHeading, buttonText}) => {
    return (
        <div className={`${styles.articleList}`}>
            <Row>
                <Col md={6}>
                    <img src={img} alt="article" />
                </Col>
                <Col md={6} className="ps-md-0">
                    <h6>{heading}</h6>
                    <h4>{subHeading}</h4>
                    <Link href={`${href}`}>{buttonText}</Link>
                </Col>
            </Row>
        </div>
    )
}

export default BlogArticleSingle;