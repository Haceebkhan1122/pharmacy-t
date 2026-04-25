import React from 'react'
import styles from './medicines.module.scss'
import { Col, Container, Row } from 'react-bootstrap';

export default function Medicines({ widgetData }) {
    const sanitizedHTML = widgetData?.description
  ? widgetData.description.replace('<ul>', `<ul class="${styles.description}">`)
  : '';

  return (
    <section className={styles.section}>
      <Container>
        <Row>
          <Col lg="12">
            <div className={`${styles.card} container`}>
              {/* image + reflection */}
              <Row>
                <Col lg="6" className='my-auto'>
                  <div className={styles.mediaWrap}>
                    <div className={styles.imageWrap}>
                      <img
                        src={widgetData?.data?.[0]?.image}
                        alt="Tirzee packs"
                        className={styles.mainImage}
                      />
                    </div>

                  </div>
                </Col>
                <Col lg="6">
                  <div className={styles.mediaWrap}>
                    <div dangerouslySetInnerHTML={{ __html: sanitizedHTML }} />
                  </div>
                </Col>
              </Row>

            </div>
          </Col>
        </Row>
      </Container>

    </section>
  )
}