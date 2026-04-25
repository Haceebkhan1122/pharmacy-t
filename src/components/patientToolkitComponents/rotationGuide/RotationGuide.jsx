import { Container } from "react-bootstrap";
import styles from "./rotationGuide.module.scss";

export default function RotationGuide({ widgetData }) {
  const steps = widgetData?.data || [];
  return (
    <section className={styles.wrapper}>
      <Container>
        <h3 className={styles.title}>{widgetData?.heading}</h3>
        <div className={styles.guideContainer}>
         {steps?.map((step, index) => (
            <div key={step.id || index} className={styles.guideCard}>
              <div className={styles.iconWrapper}>
                <img
                  src={step.image}
                  alt={step.heading}
                />
              </div>
              <p className={styles.text}>{step.heading}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}