"use client";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import styles from "./slides.module.scss";
import ibm1 from "../../../assets/images/svg/peerReviewed.svg";
import ibm2 from "../../../assets/images/svg/evidenceBased.svg";
import ibm3 from "../../../assets/images/svg/realworldData.svg";
import ibm4 from "../../../assets/images/svg/clinicalyReviwed.svg";
import Image from "next/image";

const Slides = ({data}) => {
  return (
    <div className={styles.sliderWrapper}>
      <div className={styles.sliderTrack}>
        {[...Array(7)]?.map((_, i) => (
          <div className={styles.slidesBoxWrapper} key={i}>
            <div className={styles.slideBox}>
              <Image
                priority
                quality={70 - 85}
                src={ibm1}
                alt=""
                className="img-fluid"
              />
              <p className={styles.slideHeading}>Peer Reviewed</p>
            </div>
            <div className={styles.slideBox}>
              <Image
                priority
                quality={70 - 85}
                src={ibm2}
                alt=""
                className="img-fluid"
              />
              <p className={styles.slideHeading}>Evidence Based</p>
            </div>
            <div className={styles.slideBox}>
              <Image
                priority
                quality={70 - 85}
                src={ibm3}
                alt=""
                className="img-fluid"
              />
              <p className={styles.slideHeading}>Real World Data</p>
            </div>
            <div className={styles.slideBox}>
              <Image
                priority
                quality={70 - 85}
                src={ibm4}
                alt=""
                className="img-fluid"
              />
              <p className={styles.slideHeading}>Clinically Reviewed</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Slides;
