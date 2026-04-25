"use client";

import React from "react";
import styles from "./citations.module.scss";
import { Container } from "react-bootstrap";
import parse from "html-react-parser";
import "bootstrap/dist/css/bootstrap.min.css";

const Citations = ({ data }) => {
  const citations = data?.HomePage?.citations || {};
  const title = citations.citations_title || "Citations";

  // Get all citation keys dynamically
  const citationKeys = Object.keys(citations).filter(key =>
    key.startsWith('citation_') && key !== 'citation_text'
  );

  return (
    <section className={styles.citationsection}>
      <Container className={styles.citationsContainer}>
        <h3 className={styles.headingTop}>References</h3>

        <div className={styles.citationBox}>
          <div className={styles.citationInner}>
           <p>
              <sup>[1]</sup> International Diabetes Federation. IDF Country Profile: Pakistan, 2024.
           </p>
           <p>
              <sup>[2]</sup> World Health Organization. Obesity and Overweight — Fact Sheet.
           </p>
           <p>
              <sup>[3]</sup> World Obesity Atlas 2025
           </p>
           <p>
              <sup>[4][5]</sup> Busetto, L., Dicker, D., Frühbeck, G. et al. A new framework for the diagnosis, staging and management of obesity in  adults. Nat Med 30, 2395–2399 (2024)
           </p>
           <p>
              <sup>[6]</sup> McGowan, B., Ciudin, A., Baker, J.L. et al. Framework for the pharmacological treatment of obesity and its complications from the European Association for the Study of Obesity (EASO). Nat Med 31, 3229–3232 (2025).
           </p>
           <p>
              <sup>[7]</sup> Nauck. Diabetes Obes Metab. 2021;23:5. Müller. Mol Metab. 2019;30:72
           </p>
           <p>
              <sup>[8]</sup> Frias JP, Davies MJ, Rosenstock J, et al; for the SURPASS-2 Investigators. Tirzepatide versus semaglutide once weekly in patients with type 2 diabetes. N Engl J Med. 2021;385(6):503-515. doi:10.1056/NEJMoa2107519
           </p>
           <p>
              <sup>[9]</sup> Ania M. Jastreboff, et al. N Engl J Med 2022;387:205-216
           </p>
           <p>
              <sup>[10]</sup> Malhotra A, Grunstein RR, Fietze I, et al., on behalf of the SURMOUNT-OSA Investigators. Tirzepatide for the Treatment of Obstructive Sleep Apnea and Obesity. N Engl J Med 2024;391:1193-205
           </p>
           <p>
              <sup>[11]</sup> Vuppalanchi R et al. Aliment Pharmacol Ther. 2024 Jul;60(1):17-32.
           </p>
           <p>
              <sup>[12]</sup> 3P-MACE: Non-fatal MI, non-fatal Stroke and CV Death
           </p>
           <p>
              <sup>[13]</sup> Frias JP, Davies MJ, Rosenstock J, et al; for the SURPASS-2 Investigators. Tirzepatide versus semaglutide once weekly in patients with type 2 diabetes. N Engl J Med. 2021;385(6):503-515. doi:10.1056/NEJMoa2107519
           </p>
           <p>
              <sup>[14]</sup> Ania M. Jastreboff, et al. N Engl J Med 2022;387:205-216
           </p>

           <h3>Abbreviations:</h3>
              <ul>
                <li>EASO: The European Association for the Study of Obesity</li>
                <li>OSA: Obstructive Sleep Apnea</li>
                <li>KOA: Knee Osteoarthritis</li>
                <li>CVD: Cardio Vascular Diseases</li>
                <li>MASLD: Metabolic Dysfunction Associated Steatotic Liver Disease</li>
                <li>MASH: Metabolic Dysfunction Associated Steatohepatitis</li>
                <li>MACE: Major Adverse Cardiovascular Events</li>
                <li>AHI: Apnea Hypopnea Index</li>
              </ul>

          </div>
        </div>
      </Container>
    </section>
  );
};

export default Citations;