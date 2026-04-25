"use client";
import React from "react";
import styles from "./faqsTerms.module.scss";
import Accordion from "react-bootstrap/Accordion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Col, Container, Row } from "react-bootstrap";
import parse from "html-react-parser";
import Image from "next/image";
import term1 from "../../assets/images/term1.png"
import term2 from "../../assets/images/term2.png"
import term3 from "../../assets/images/term3.png"
import term4 from "../../assets/images/term4.png"
import term5 from "../../assets/images/term5.png"
function FaqsTerms({ data }) {
    // Convert termsCondition object into array
    const terms = data?.termsCondition || {};

    // Filter all heading keys
    const faqKeys = Object.keys(terms).filter((key) =>
        key.startsWith("termsCondition_accordHead")
    );


    return (
        <div className={styles.FaqSemoTerms}>
            <Container>
                <Row>
                    <Col lg={12}>
                        <div className={styles.FaqSemoEverythingBoxx}>
                            <h1 className={styles.FaqSemoEverythingHeading}>
                                {data?.termsCondition?.termsCondition_heading}
                                <span>
                                    {data?.termsCondition?.termsCondition_subHeading}

                                </span>
                            </h1>
                            <h5 className={styles.topH}> Solution for Injection<br></br>
                                Pre-filled Pen Autoinjector</h5>
                            <Accordion defaultActiveKey="0" className={`${styles.accordianCustom} faqEverything termNew01`}>
                                <Accordion.Item eventKey="1">
                                    <Accordion.Header className={styles.accordianCustomHeader}> <p>DESCRIPTION  </p> </Accordion.Header>
                                    <Accordion.Body className={styles.accordianCustomBody}> TIRZEE (Tirzepatide) injection, for subcutaneous use, contains Tirzepatide, a once weekly GIP receptor and GLP-1 receptor agonist. Tirzepatide is based on the GIP sequence and contains aminoisobutyric acid (Aib) in positions 2 and 13, a C-terminal amide, and Lys residue at position 20 that is attached to 1,20-eicosanedioic acid via a linker. Its molecular formula is C225H348N48O68.</Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="2">
                                    <Accordion.Header className={styles.accordianCustomHeader}> <p> QUALITATIVE AND QUANTITATIVE COMPOSITION </p> </Accordion.Header>
                                    <Accordion.Body className={styles.accordianCustomBody}>
                                        TIRZEE (Tirzepatide) Solution for Injection is available for subcutaneous administration as:
                                        <ul className={`d-flex boxListing gap-2 list-unstyled ${styles.stylingUl}`}>
                                            <li>TIRZEE Solution for Injection 2.5mg/0.5mL<br /> Each 0.5mL PFS contains:<br />Tirzepatide…2.5mg <br />(Pre-filled syringe with disposable autoinjector)  </li>
                                            <li>TIRZEE Solution for Injection 5mg/0.5mL <br /> Each 0.5mL PFS contains: <br />Tirzepatide…5mg<br />(Pre-filled syringe with disposable autoinjector)</li>
                                            <li>TIRZEE Solution for Injection 7.5mg/0.5mL<br />Each 0.5mL PFS contains:<br /><br />Tirzepatide…7.5mg<br />(Pre-filled syringe with disposable autoinjector)</li>
                                            <li>TIRZEE Solution for Injection 10mg/0.5mL<br />Each 0.5mL PFS contains: <br />Tirzepatide…10mg<br />(Pre-filled syringe with disposable autoinjector)</li>
                                        </ul>
                                        <p><b>Mechanism of Action</b>   Tirzepatide is a GIP receptor and GLP-1 receptor agonist. It is an amino-acid sequence including a C20 fatty diacid that enables albumin binding and prolongs the half-life. Tirzepatide selectively binds to and activates both the GIP and GLP-1 receptors, the targets for native GIP and GLP-1. Tirzepatide enhances first-and second-phase insulin secretion, and reduces glucagon levels, both in a glucose-dependent manner. In addition, both GIP and GLP-1 receptors are expressed in the areas of the brain important to appetite regulation. <b>Pharmacokinetics</b> <b>Absorption</b>Following subcutaneous administration, the time to maximum plasma concentration of Tirzepatide ranges from 8 to 72 hours. The mean absolute bioavailability of Tirzepatide following subcutaneous administration is 80%. Similar exposure was achieved with subcutaneous administration of Tirzepatide in the abdomen, thigh, or upper arm.<b>Distribution</b>The mean apparent steady-state volume of distribution of Tirzepatide following subcutaneous administration in patients with type 2 diabetes mellitus is approximately 10.3L and 9.7L in patients with obesity. Tirzepatide is highly bound to plasma albumin (99%).<b>Metabolism</b>Tirzepatide is metabolized by proteolytic cleavage of the peptide backbone, beta-oxidation of the C20 fatty diacid and amide hydrolysis.<b>Elimination</b>The apparent population mean clearance of Tirzepatide is 0.061L/h with an elimination half-life of approximately 5 days, enabling once-weekly dosing. The primary excretion routes of Tirzepatide metabolites are via urine and feces. Intact Tirzepatide is not observed in urine or feces.</p>
                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="3">
                                    <Accordion.Header className={styles.accordianCustomHeader}> <p> THERAPEUTIC INDICATIONS </p> </Accordion.Header>
                                    <Accordion.Body className={styles.accordianCustomBody}> <p><b>Type 2 diabetes mellitus</b>TIRZEE (Tirzepatide) is indicated for the treatment of adults with insufficiently controlled type 2 diabetes mellitus as an adjunct to diet and exercise: <ul><li>as monotherapy when metformin is considered inappropriate due to intolerance or contraindications.</li><li>in addition to other medicinal products for the treatment of diabetes.</li></ul><b>Weight management</b>TIRZEE (Tirzepatide) is indicated in combination with a reduced-calorie diet and increased physical activity to reduce excess body weight and maintain weight reduction long term in adults with obesity or adults with overweight in the presence of at least one weight-related comorbid condition<b>Obstructive Sleep Apnea (OSA)</b>TIRZEE (Tirzepatide) is indicated in combination with a reduced-calorie diet and increased physical activity to treat moderate to severe Obstructive Sleep Apnea (OSA) in adults with obesity.</p></Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="4">
                                    <Accordion.Header className={styles.accordianCustomHeader}> <p> DOSAGE & ADMINISTRATION </p> </Accordion.Header>
                                    <Accordion.Body className={styles.accordianCustomBody}> <ul>
                                        <li>The starting dose of TIRZEE (Tirzepatide) is 2.5mg once weekly. After 4 weeks, the dose should be increased to 5mg once weekly. If needed, dose increases can be made in 2.5mg increments after a minimum of 4 weeks on the current dose.</li>
                                        <li>Consider treatment response and tolerability when selecting the maintenance dosage. If patients do not tolerate a maintenance dosage, consider a lower maintenance dosage.</li>
                                        <li>The maximum dose is 15mg once weekly.</li>
                                    </ul>
                                        <p><b>Recommended Maintenance and Maximum Dosage</b> <b>Recommended Maintenance Dosage</b>Type 2 diabetes mellitus & Weight management<br></br>
                                            The recommended maintenance dosage of TIRZEE (Tirzepatide) is 5mg, 10mg, or 15mg injected subcutaneously once weekly.<b>Obstructive Sleep Apnea (OSA)</b>The recommended maintenance dosage of TIRZEE (Tirzepatide) is 10mg or 15mg injected subcutaneously once weekly.<b>Maximum Recommended Dosage</b>The maximum dosage of TIRZEE (Tirzepatide) for all indications is 15mg injected subcutaneously once weekly.<b>Important Administration Instructions</b>

                                            <ul>
                                                <li>Prior to initiation, train patients and caregivers on proper injection technique.</li>
                                                <li>When TIRZEE (Tirzepatide) is added to existing metformin and/or sodium-glucose co-transporter 2 inhibitor (SGLT2i) therapy, the current dose of metformin and/or SGLT2i can be continued.</li>
                                                <li>When TIRZEE (Tirzepatide) is added to existing therapy of a sulphonylurea and/or insulin, a reduction in the dose of sulphonylurea or insulin may be considered to reduce the risk of hypoglycaemia. Blood glucose self-monitoring is necessary to adjust the dose of sulphonylurea and insulin. A stepwise approach to insulin reduction is recommended.</li>
                                                <li>Administer TIRZEE (Tirzepatide) once weekly, any time of day, with or without meals.</li>
                                                <li>Inject TIRZEE (Tirzepatide) subcutaneously in the abdomen, thigh, or upper arm.</li>
                                                <li>Rotate injection sites with each dose. Inspect TIRZEE (Tirzepatide) visually before use. It should appear clear and colorless to slightly yellow. Do not use TIRZEE (Tirzepatide) if particulate matter or discoloration is seen.</li>
                                                <li>When using TIRZEE (Tirzepatide) with insulin, administer as separate injections and never mix. It is acceptable to inject TIRZEE (Tirzepatide) and nsulin in the same body region, but the injections should not be adjacent to each other.</li>

                                            </ul>
                                            <b>Missed doses</b>If a dose is missed, it should be administered as soon as possible within 4 days after the missed dose. If more than 4 days have passed, skip the missed dose and administer the next dose on the regularly scheduled day. In each case, patients can then resume their regular once weekly dosing schedule.<b>Changing the dosing schedule</b>The day of weekly administration can be changed, if necessary, as long as the time between two doses is at least 3 days.<b>Special Population </b><b>Patients with Renal Impairment</b>  No dose adjustment is required for patients with renal impairment including end stage renal disease (ESRD). Experience with the use of TIRZEE (Tirzepatide) in patients with severe renal impairment and ESRD is limited. Caution should be exercised when treating these patients with Tirzepatide. <b>Pediatric Population</b>The safety and efficacy of TIRZEE (Tirzepatide) in children aged less than 18 years have not yet been established.<b>Patients should be advised to carefully read the instructions for use included with the package leaflet before administering the medicinal <br></br>product.</b> </p>
                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="5">

                                    <Accordion.Header className={styles.accordianCustomHeader}> <p> ADVERSE REACTIONS </p> </Accordion.Header>
                                    <Accordion.Body className={styles.accordianCustomBody}> <p><b>Very common</b>Hypoglycemia when used with sulphonylurea or insulin, nausea, diarrhoea, vomiting, abdominal pain and constipation.<b>Common</b>Hypersensitivity reactions, hypoglycaemia when used with metformin and SGLT2i, decreased appetite, dizziness, hypotension, dyspepsia, abdominal distention, eructation, flatulence, gastroesophageal reflux disease, hair loss, fatigue, injection site reactions, heart rate increased, lipase increased, amylase increased and blood calcitonin increased.
                                        <b>Uncommon</b>Hypoglycaemia when used with metformin, weight decreased, dysgeusia, dysaesthesia, cholelithiasis, cholecystitis, acute pancreatitis, delayed gastric emptying and injection site pain.<b>Rare</b>Anaphylactic reaction and angioedema.<b>“To report SUSPECTED ADVERSE REACTIONS to Getz Pharma’s Pharmacovigilance Section, please contact at dsafety@getzpharma.com<br></br>
                                            or +92-21-38636363”</b> </p></Accordion.Body>
                                </Accordion.Item>

                                <Accordion.Item eventKey="6">

                                    <Accordion.Header className={styles.accordianCustomHeader}> <p> CONTRAINDICATIONS </p> </Accordion.Header>
                                    <Accordion.Body className={styles.accordianCustomBody}>
                                        Tirzepatide is contraindicated in patients with:
                                        <ul>
                                            <li>Known serious hypersensitivity to Tirzepatide to any of the excipients of product.</li>
                                            <li>A personal or family history of medullary thyroid carcinoma (MTC) or in patients with Multiple Endocrine Neoplasia syndrome type 2 (MEN 2).</li>
                                        </ul>
                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="7">

                                    <Accordion.Header className={styles.accordianCustomHeader}> <p> PRECAUTIONS </p> </Accordion.Header>
                                    <Accordion.Body className={styles.accordianCustomBody}>
                                        <b>WARNING: RISK OF THYROID C-CELL TUMORS</b>
                                        <ul>
                                            <li>In both male and female rats, Tirzepatide causes dose-dependent and treatment-duration-dependent thyroid C-cell tumors at clinically relevant exposures. It is unknown whether Tirzepatide causes thyroid C-cell tumors, including medullary thyroid carcinoma (MTC), in humans as human relevance of Tirzepatide-induced rodent thyroid C-cell tumors has not been determined.</li>
                                            <li>Tirzepatide is contraindicated in patients with a personal or family history of MTC or in patients with Multiple Endocrine Neoplasia syndrome type 2 (MEN 2). Counsel patients regarding the potential risk for MTC with the use of Tirzepatide and inform them of symptoms of thyroid tumors (e.g., a mass in the neck, dysphagia, dyspnea, persistent hoarseness). Routine monitoring of serum calcitonin or using thyroid ultrasound is of uncertain value for early detection of MTC in patients treated with Tirzepatide</li>
                                        </ul>
                                        <b>Risk of Thyroid C-Cell Tumors</b>
                                        <ul>
                                            <li>It is unknown whether Tirzepatide causes thyroid C-cell tumors, including medullary thyroid carcinoma (MTC), in humans as the human relevance of Tirzepatide-induced rodent thyroid C-cell tumors has not been determined. Tirzepatide is contraindicated in patients with a personal or family history of MTC or in patients with Multiple Endocrine Neoplasia syndrome type 2 (MEN 2). Counsel patients regarding the potential risk of MTC and symptoms of thyroid tumors.</li>
                                        </ul>
                                        <b>Pancreatitis</b>
                                        Acute pancreatitis, including fatal and non-fatal hemorrhagic or necrotizing pancreatitis, has been observed in patients treated with GLP-1 receptor agonists. After initiation of Tirzepatide, observe patients carefully for signs and symptoms of pancreatitis (including persistent severe abdominal pain, sometimes radiating to the back and which may or may not be accompanied by vomiting). If pancreatitis is suspected, discontinue Tirzepatide and initiate appropriate management.
                                        <b>Hypoglycemia with Concomitant Use of Insulin Secretagogues or Insulin Patients receiving Tirzepatide in combination with an insulin</b>
                                        secretagogue (e.g., sulfonylurea) or insulin may have an increased risk of hypoglycemia, including severe hypoglycemia. The risk of hypoglycemia may be lowered by a reduction in the dose of sulfonylurea (or other concomitantly administered insulin secretagogue) or
                                        insulin. Inform patients using these concomitant medications of the risk of hypoglycemia and educate them on the signs and symptoms of hypoglycemia.
                                        <b>Hypersensitivity Reactions</b>
                                        If hypersensitivity reactions occur, discontinue use of Tirzepatide; treat promptly per standard of care, and monitor until signs and symptoms resolve. Do not use in patients with a previous serious hypersensitivity reaction to Tirzepatide or to any of the excipients used in Tirzepatide Injection.
                                        <b>Acute Kidney Injury</b>
                                        Tirzepatide has been associated with gastrointestinal adverse reactions, which include nausea, vomiting, and diarrhea. These events may lead to dehydration, which if severe could cause acute kidney injury. Monitor renal function when initiating or escalating doses of Tirzepatide in
                                        <br></br>patients with renal impairment reporting severe gastrointestinal adverse reactions.
                                        <b>Severe Gastrointestinal Adverse Reactions</b>Use of Tirzepatide has been associated with gastrointestinal adverse reactions, sometimes severe. Tirzepatide is not recommended in patients with severe gastrointestinal disease.
                                        <b>Diabetic Retinopathy Complications in Patients with a History of Diabetic Retinopathy</b>
                                        Rapid improvement in glucose control has been associated with a temporary worsening of diabetic retinopathy. Patients with a history of diabetic retinopathy should be monitored for progression of diabetic retinopathy.
                                        <b>Acute Gallbladder Disease</b>
                                        Acute events of gallbladder disease such as cholelithiasis or cholecystitis have been reported in GLP-1 receptor agonist trials and postmarketing. If cholelithiasis is suspected, gallbladder diagnostic studies and appropriate clinical follow-up are indicated.
                                        <b>Pulmonary Aspiration During General Anesthesia or Deep Sedation</b>Cases of pulmonary aspiration have been reported in patients receiving GLP-1 receptor agonists undergoing general anaesthesia or deep sedation. Therefore, the increased risk of residual gastric content due to delayed gastric emptying should be considered prior to performing procedures with general anaesthesia or deep sedation.

                                        <b>Suicidal Behavior and Ideation</b>Suicidal behavior and ideation have been reported in clinical trials with other chronic weight management products. Monitor patients treated with Tirzepatide for the emergence or worsening of depression, suicidal thoughts or behaviors, and/or any unusual changes in mood or behavior. Discontinue Tirzepatide in patients who experience suicidal thoughts or behaviors. Avoid Tirzepatide in patients with a history of suicidal attempts or active suicidal ideation.

                                        <b>Effects on ability to drive and use machines</b>Tirzepatide has no or negligible influence on the ability to drive or use machines. When Tirzepatide is used in combination with a sulphonylurea or insulin, patients should be advised to take precautions to avoid hypoglycaemia while driving and using machines.
                                        <b>Pregnancy</b>There are no or a limited amount of data from the use of Tirzepatide in pregnant women. Tirzepatide is not recommended during pregnancy and in women of childbearing potential not using contraception. If a patient wishes to become pregnant, or pregnancy occurs, Tirzepatide should be discontinued. Tirzepatide should be discontinued at least 1 month before a planned pregnancy due to the long half-life.
                                        <b>Nursing Mothers</b>It is unknown whether Tirzepatide is excreted in human milk. A risk to the newborn/infant cannot be excluded. A decision must be made whether to discontinue breast-feeding or to discontinue/abstain from Tirzepatide therapy taking into account the benefit of breast-feeding for the child and the benefit of therapy for the woman.

                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="8">

                                    <Accordion.Header className={styles.accordianCustomHeader}> <p> DRUG INTERACTIONS </p> </Accordion.Header>
                                    <Accordion.Body className={styles.accordianCustomBody}>


                                        <b>Pancreatitis</b>Concomitant Use with an Insulin Secretagogue (e.g., Sulfonylurea) or with Insulin When initiating Tirzepatide, consider reducing the dose of concomitantly administered insulin secretagogues (e.g., sulfonylureas) or insulin to reduce the risk of hypoglycemia.

                                        <b>Oral Medications</b> Tirzepatide delays gastric emptying, and thereby has the potential to impact the absorption of concomitantly administered oral medications. Caution should be exercised when oral medications are concomitantly administered with Tirzepatide. <br></br>Monitor patients on oral medications dependent on threshold concentrations for efficacy and those with a narrow therapeutic index (e.g., warfarin, digoxin) when concomitantly administered with Tirzepatide. Advise patients using oral hormonal contraceptives to switch to a non-oral <br></br>contraceptive method, or add a barrier method of contraception for 4 weeks after initiation and for 4 weeks after each dose escalation with Tirzepatide. Hormonal contraceptives that are not administered orally should not be affected.
                                        <b>Overdosage</b>In the event of overdose, appropriate supportive treatment should be initiated according to the patient’s clinical signs and symptoms. Patients may experience gastrointestinal adverse reactions including nausea. There is no specific antidote for overdose of Tirzepatide. A prolonged period of observation and treatment of these symptoms may be necessary, taking into account the half-life of Tirzepatide (approximately 5 days).
                                        <b>STORAGE</b>Store in a refrigerator at 2°C - 8°C.<br></br>Protect from light.<br></br>If needed, each single-dose pen can be stored unrefrigerated at temperature not to exceed 30°C for up to 21 days.<br></br>Do not freeze.<br></br>Store TIRZEE (Tirzepatide) in the original carton to protect from light.<br></br>The expiration date refers to the product correctly stored at the required conditions.

                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="9">

                                    <Accordion.Header className={styles.accordianCustomHeader}> <p>  HOW SUPPLIED</p> </Accordion.Header>
                                    <Accordion.Body className={styles.accordianCustomBody}>
                                        <p>TIRZEE (Tirzepatide) Solution for Injection 2.5mg/0.5mL is available in pack of<br></br>
                                            1 Pre-filled pen autoinjector.

                                            <br></br>TIRZEE (Tirzepatide) Solution for Injection 5mg/0.5mL is available in pack of
                                            <br></br>1 Pre-filled pen autoinjector.
                                            <br></br>TIRZEE (Tirzepatide) Solution for Injection 7.5mg/0.5mL is available in pack of
                                            <br></br>1 Pre-filled pen autoinjector.
                                            <br></br>TIRZEE (Tirzepatide) Solution for Injection 10mg/0.5mL is available in pack of
                                            <br></br>1 Pre-filled pen autoinjector.
                                            <b>
                                                Keep out of reach of children. <br></br> <br></br>

                                                To be sold on prescription of a registered medical practitioner only.<br></br> <br></br>

                                                Please read the contents carefully before use.<br></br>
                                                This package insert is continually updated from time to time.
                                            </b>
                                        </p>
                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="10">

                                    <Accordion.Header className={styles.accordianCustomHeader}> <p>INSTRUCTION MANUAL  </p> </Accordion.Header>
                                    <Accordion.Body className={styles.accordianCustomBody}>
                                        <div className="d-flex justify-content-center align-items-center">
                                        <Image src={term1} className="img-fluid"></Image>
                                        </div>
                                        <div className={styles.boxHeading}>
                                            <h5> PRE-FILLED PEN AUTOINJECTOR</h5>
                                            <p>Wash your hands with soap and water.</p>
                                        </div>

                                        <Row>
                                            <Col lg={6} className={`${styles.box01} mb-4`} >
                                                <Image src={term2} className="img-fluid"></Image>
                                                <b>Step 1 Check the Pen</b>
                                                <ul>
                                                    <li>Check the pen label to make sure you have the right medicine and dose, and that it has not expired.</li>
                                                    <li>Make sure the pen is not damaged and is locked.</li>
                                                    <li>Make sure the medicine:
                                                        <ul>
                                                            <li>is not frozen</li>
                                                            <li>is colorless to slightly yellow</li>
                                                            <li>is not cloudy</li>
                                                            <li>does not have particles</li>
                                                        </ul>
                                                    </li>
                                                </ul>

                                            </Col>
                                            <Col lg={6} className={`${styles.box01} mb-4`}>
                                                <Image src={term3} className="img-fluid"></Image>
                                                <b>Step 2 Chose your injection site</b>
                                                <ul>
                                                    <li>TIRZEE can be injected under the skin (subcutaneously) of your stomach area (abdomen) or thighs, and with the help of someone else, in the back of the upper arm.</li>
                                                    <li>Change (rotate) your injection site each week.</li>
                                                    <li>You may use the same area of your body but be sure to choose a different injection site in that area.
                                                    </li>
                                                </ul>

                                            </Col>
                                            <Col lg={6} className={`${styles.box01} mb-4`}>
                                                <Image src={term4} className="img-fluid"></Image>
                                                <b>Step 3 Remove the pen cap</b>
                                                <ul>
                                                    <li>Pull the pen cap straight off your pen. </li>
                                                    <li>The needle is hidden, so you do not have to see or handle it.</li>
                                                    <li>Be careful not to push down on the needle cover to avoid needle stick injuries.
                                                    </li>
                                                </ul>

                                            </Col>
                                            <Col lg={6} className={`${styles.box01} mb-4`}>
                                                <Image src={term5} className="img-fluid"></Image>
                                                <b>Step 4 Inject your dose</b>
                                                <ul>
                                                    <li>Push the pen (needle cover sleeve) firmly against your skin and keep applying pressure.</li>
                                                    <li>Listen for click sound during the injection and hold for approximately 10-15 seconds</li>
                                                    <li>You will know your injection is complete when the plunger rod entirely covers the pen window.

                                                        <li>After using the injection, reattach the pen cap.</li>
                                                        <li>Dispose of the used pen.</li>

                                                    </li>
                                                </ul>

                                            </Col>
                                        </Row>
                                    </Accordion.Body>
                                </Accordion.Item>


                            </Accordion>
                            <div className={styles.botText}>
                                <b>
                                    Important Instructions for Use
                                </b>
                                <p>Change (rotate) your injection site within the area you choose for each dose to reduce your risk of getting lipodystrophy (pits in skin or thickened skin) and localized cutaneous amyloidosis (skin with lumps) at the injection sites.<br></br></p>
                                <ul>
                                    <li> Do not inject where the skin has pits, is thickened, or has lumps.</li>
                                    <li> Do not inject where the skin is tender, bruised, scaly or hard, or into scars or damaged skin.</li>
                                    <li> If you see blood after you take the needle out of your skin, press the injection site lightly. Do not rub the area.</li>
                                    <li> Do not freeze (if frozen, do not use the pen).</li>
                                </ul>

                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default FaqsTerms;
