"use client";
import Image from "next/image";
import styles from "./slides.module.scss";

const Slides = ({ widgetData }) => {
  const data = widgetData?.data || [];

  // Agar data kam hai, toh loop seamless nahi dikhega. 
  // Isliye hum array ko double kar rahe hain.
  const displayData = [...data, ...data];
  
  return (
    <div className={styles.sliderWrapper}>
      <div className={styles.sliderTrack}>
        {displayData.map((item, i) => (
          <div className={styles.slideBox} key={i}>
            {item?.image && (
              <Image
                src={item.image}
                alt=""
                width={24}
                height={24}
                quality={80}
              />
            )}
            <p className={styles.slideHeading}>{item?.heading}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Slides;