import React from 'react'
import styles from "./bloodSugarSection.module.scss"
import { Col, Container, Row } from 'react-bootstrap'

function BloodSugarSection() {
    return (
        <div className={`${styles.bloodSmainBox} pt-100 pb-100`}>
            <Container>
                <Row>
                    <Col lg={10} className='mx-auto'>
                        <h2>SEM-P has been proven to significantly <span>lower blood sugar and A1C.</span></h2>
                    </Col>
                    <Col lg={12} className='mx-auto'>
                        <div className={styles.box01}>
                            <h3>65%</h3>
                            <p>of people with a starting A1C of 8.3% who took 0.5 mg SEM-P lowered their A1C below 7% </p>
                        </div>
                    </Col>
                    <Col lg={6} className='mx-auto'>
                        <div className={`${styles.box001} ${styles.boxstyle}`}>
                            <h6>1.5%</h6>
                            <p>average A1C reduction for people who took 1 mg SEM-P</p>
                        </div>
                    </Col>
                    <Col lg={6} className='mx-auto'>
                        <div className={`${styles.box002} ${styles.boxstyle}`}>
                            <h6>7–14 lbs</h6>
                            <p>average weight loss for people who took SEM-P</p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default BloodSugarSection
