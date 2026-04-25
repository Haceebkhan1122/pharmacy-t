"use client";

import React, { useState, useEffect } from "react";
import styles from "./tirzeePenBannerSection.module.scss";
import { Container, Row, Col } from "react-bootstrap";
import Image from "next/image";
import { usePathname } from "next/navigation";
import OrangePen from "../../assets/images/png/2.5mg.png";
import BluePen from "../../assets/images/png/5mg.png";
import YellowPen from "../../assets/images/png/7.5mg.png";
import PurplePen from "../../assets/images/png/10mg.png";

const TirzeePenBannerSection = ({ data }) => {
  const pathname = usePathname();
  const locale = pathname?.startsWith?.("/ur") ? "ur" : "en";

  const [selectedDosage, setSelectedDosage] = useState("5 mg");
  const [imageLoaded, setImageLoaded] = useState(false);

  const dosages = [
    { value: "2.5 mg", label: locale === "ur" ? "۲.۵ ملی گرام" : "2.5 mg" },
    { value: "5 mg", label: locale === "ur" ? "۵ ملی گرام" : "5 mg" },
    { value: "7.5 mg", label: locale === "ur" ? "۷.۵ ملی گرام" : "7.5 mg" },
    { value: "10 mg", label: locale === "ur" ? "۱۰ ملی گرام" : "10 mg" },
  ];

  const descriptionText =
    locale === "ur"
      ? "ٹرزی آٹو انجیکٹر قلم متعدد طاقتوں میں آتا ہے"
      : "Tirzee auto-injector pen comes in multiple strengths";

  const additionalInfoText =
    locale === "ur"
      ? "اپنے ڈاکٹر سے مشورہ کریں کہ آپ کے لیے کون سی خوراک صحیح ہے"
      : "Consult your doctor to determine which dosage is right for you";

  // Map dosage to image path in /public/images/
  const penImages = {
    "2.5 mg": OrangePen,
    "5 mg": BluePen,
    "7.5 mg": YellowPen,
    "10 mg": PurplePen,
  };

  const currentSrc = penImages[selectedDosage] || penImages["5 mg"];

  // reset imageLoaded when dosage changes to trigger fade animation
  useEffect(() => {
    setImageLoaded(false);
  }, [selectedDosage]);

  return (
    <div
      className={`${styles.tirzeePenBanner} ${locale === "ur" ? "urdu" : ""}`}
    >
      <Container>
        <Row>
          <Col lg={12}>
            {/* Pen Image Container */}
            <div className={styles.penImageWrapper}>
              {/* key forces Next/Image to remount on src change */}
              <Image
                key={selectedDosage}
                src={currentSrc}
                alt="Tirzee Pen"
                className={`${styles.penImage} ${
                  imageLoaded ? styles.loaded : ""
                }`}
                priority
                onLoadingComplete={() => setImageLoaded(true)}
              />
            </div>

            {/* Description */}
            <p className={styles.descriptionText}>{descriptionText}</p>

            {/* Dosage Buttons */}
            <div
              className={styles.dosageButtonsWrapper}
              role="tablist"
              aria-label="Dosage options"
            >
              {dosages.map((dosage) => {
                const isSelected = selectedDosage === dosage.value;
                return (
                  <button
                    key={dosage.value}
                    onClick={() => setSelectedDosage(dosage.value)}
                    className={`${styles.dosageButton} ${
                      isSelected ? styles.selected : ""
                    }`}
                    aria-pressed={isSelected}
                    role="tab"
                    aria-selected={isSelected}
                  >
                    {dosage.label}
                  </button>
                );
              })}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default TirzeePenBannerSection;
