"use client";

import React, {useState} from "react";
import styles from "../faqs/faqs.module.scss";
import { Container } from "react-bootstrap";
import Accordion from "react-bootstrap/Accordion";
import "bootstrap/dist/css/bootstrap.min.css";
import parse from "html-react-parser";

const Faqs = ({ widgetData }) => {
  const [activeKeys, setActiveKeys] = useState([widgetData?.data?.[0]?.question]);

  const handleExpandAll = () => {
    const allKeys = widgetData?.data?.map((item) => item.question);
    setActiveKeys(allKeys);
  };

  const handleCollapseAll = () => {
    setActiveKeys([]);
  };

  const handleToggle = (key) => {
    if (activeKeys.includes(key)) {
      setActiveKeys(activeKeys.filter((k) => k !== key));
    } else {
      setActiveKeys([...activeKeys, key]);
    }
  };
  return (
    <section className={`${styles.faqSection} pb-100 faqsectionContainer`} id="faqs">
      <Container className={styles.faqContainer}>
         <h2 className={`${styles.headingTop}`}>
            {widgetData?.heading}
            <div className={styles.btnWrapper}>
              <button onClick={handleExpandAll}> Expand All</button>
              <button onClick={handleCollapseAll}> Collapse All</button>
            </div>
          </h2>
       

        <Accordion activeKey={activeKeys}
            onSelect={setActiveKeys} 
            alwaysOpen  className={styles.accordianCustom}>
          {widgetData?.data?.map((it) => (
            <Accordion.Item eventKey={it?.question} key={it?.question}>
              <Accordion.Header className={styles.accordianCustomHeader}>
                <p className={styles.accordionTitle}>{it?.question}</p>
              </Accordion.Header>
              <Accordion.Body className={styles.accordianCustomBody}>
                {/* parse the formatted HTML into React nodes */}
                <div>{parse(it?.answer)}</div>
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </Container>
    </section>
  );
};

export default Faqs;
