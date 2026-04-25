import Image from 'next/image'
import React from 'react'
import styles from './medicines.module.scss'
import TirzeeMedicine from '../../assets/images/svg/medicineImage.svg';
import { Col, Container, Row } from 'react-bootstrap';

export default function Medicines({ data }) {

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
                      <Image
                        src={TirzeeMedicine}
                        alt="Tirzee packs"
                        className={styles.mainImage}
                        priority
                      />
                    </div>

                  </div>
                </Col>
                <Col lg="6">
                  <div className={styles.mediaWrap}>
                    <h3 className={styles.heading}>{data?.HomePage?.medicineSection?.medicine_heading}</h3>
                    {/* <p className={styles.description}>
                      {data?.HomePage?.medicineSection?.medicine_description}
                    </p> */}
                    <ul className={styles.description}>
                      <li> {data?.HomePage?.medicineSection?.medicine_list1}</li>
                      <li> {data?.HomePage?.medicineSection?.medicine_list2}</li>
                      <li> {data?.HomePage?.medicineSection?.medicine_list3}</li>
                      <li> {data?.HomePage?.medicineSection?.medicine_list4}</li>
                      <li> {data?.HomePage?.medicineSection?.medicine_list5}</li>
                      <li> {data?.HomePage?.medicineSection?.medicine_list6}</li>
                    </ul>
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