'use client'
import React from "react";
import styles from "./videoSection.module.scss";
import { Container, Row, Col } from "react-bootstrap";
import YouTubeEmbed from "../YouTubeEmbed";

const VideoSection = ({ widgetData }) => {
  // Check if widgetData exists to prevent errors
  if (!widgetData) return null;

  // Heading API se le rahe hain (Default "How to use" rakha hai agar API empty ho)
  const heading = widgetData.heading || "How to use";

  // Video URL ya toh main object se le sakte hain ya data array ke pehle element se
  const videoUrl = widgetData.redirect_url || (widgetData.data?.[0]?.redirect_url);

  return (
    <div className={`${styles.VideoSection}`}>
      <Container>
        <Row>
          <Col lg={12}>
            {/* Dynamic Heading */}
            <h2 className={styles.howToUseHeading}>{heading}</h2>

            <div className={styles.topImageWrap}>
              <div className={styles.topImageInner}>
                {/* Dynamic YouTube URL */}
                {videoUrl && (
                  <YouTubeEmbed url={videoUrl} autoplay={false} />
                )}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default VideoSection;