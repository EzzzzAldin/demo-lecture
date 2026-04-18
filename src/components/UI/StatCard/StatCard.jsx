import { useState } from "react";
import styles from "./StatCard.module.css";

function StatCard({ value, title, description }) {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    if (count < value) {
      setCount(count + 1);
    }
  };

  return (
    <>
      <div className={`${styles.card} card`} onClick={handleClick}>
        <div className={styles["card-body"]}>
          <h5 className={styles["card-title"]}>{count}k+</h5>
          <h6 className={`${styles["card-subtitle"]} mt-2 mb-2 text-muted`}>
            {title}
          </h6>
          <p className={styles["card-text"]}>{description}</p>
        </div>
      </div>
    </>
  );
}

export default StatCard;
