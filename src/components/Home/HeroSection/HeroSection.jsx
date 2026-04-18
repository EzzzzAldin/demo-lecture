import styles from "./HeroSection.module.css";
import hero from "../../../assets/Card.png";

function HeroSection() {
  return (
    <section className={styles["hero-section"]}>
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-5 d-flex flex-column justify-content-center">
            <h2 className={styles.h2}>
              The <span>#1</span> Job Board for Hiring or Find your next job in
              <span> Egypt</span>
            </h2>
            <p className={`${styles.p} mt-3`}>
              Each month, more than 3 million job seekers turn to website in
              their search for work, making over 140,000 applications every
              single day
            </p>
          </div>
          <div className="col-12 col-md-2"></div>
          <div className="col-12 col-md-5">
            <img src={hero} className="w-75" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
