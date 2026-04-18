// Phase 1 => Css Main Style In index.css
/* index.css */
:root {
  /* Colors from Figma */
  --primary-color: #275C45;    /* Dark Green for headings */
  --secondary-color: #01A84D;  /* Main Green for buttons */
  --bg-light: #F2F9F6;         /* Light green gradient end */
  --text-gray: #727272;        /* For paragraphs */
  --text-dark: #262626;        /* For strong text */
  
  /* Shared values */
  --border-radius-md: 8px;
  --box-shadow-main: 0px 10px 20px -5px rgba(6, 36, 92, 0.06);
}

body {
  font-family: 'Roboto', 'Plus Jakarta Sans', sans-serif;
  background-color: #FFFFFF;
}

npm install bootstrap

main.jsx
import 'bootstrap/dist/css/bootstrap.min.css';

src/
├── pages/
│   └── Home/
│       └── Home.jsx
├── components/
│   ├── UI/                   # (هنا بنحط المكونات اللي بتتكرر في كذا صفحة)
│   │   └── StatCard/
│   │       ├── StatCard.jsx
│   │       └── StatCard.module.css
│   └── Home/                 # (المكونات الخاصة بصفحة الهوم بس)
│       └── StatsSection/
│           ├── StatsSection.jsx
│           └── StatsSection.module.css



import styles from "./NavBar.module.css";
import logo from "../../../assets/logo.png";

export default function NavBar() {
  console.log(styles);
  return (
    <nav>
      <div className="container">
        <div className={styles.navbar}>
          <div className={styles.logo}>
            <img src={logo} alt="Logo" />
          </div>

          <div className={styles.gr}>
            <ul className={styles.links}>
              <li>Home</li>
              <li>About</li>
              <li>Services</li>
              <li>Contact</li>
            </ul>
            <div className={styles.actions}>
              <button className={styles.login}>Login</button>
              <button className={styles.signup}>Sign Up</button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}


.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
}

.logo img {
  width: 150px;
}

.gr {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
/* Links */
.links {
  display: flex;
  list-style: none;
  gap: 30px;
  margin-left: 80px;
  margin-bottom: 0 !important;
}

.links li {
  cursor: pointer;
  font-weight: 500;
  color: var(--text-dark);
  transition: 0.3s;
}

.links li:hover {
  color: var(--primary-color);
}

/* Buttons */
.actions {
  display: flex;
  gap: 15px;
  margin-left: 2rem;
}

.login {
  padding: 8px 16px;
  border: 1px solid var(--primary-color);
  background: transparent;
  color: var(--primary-color);
  border-radius: var(--border-radius-md);
  cursor: pointer;
}

.signup {
  padding: 8px 16px;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: var(--border-radius-md);
  cursor: pointer;
}

.signup:hover {
  background-color: var(--secondary-color);
}


// phase 3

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
            <img src={hero}/>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;


.hero-section {
  padding-top: var(--main-padding-top);
  padding-bottom: var(--main-padding-bottom);
}

h2 {
  font-size: 42px;
  font-weight: 700;
  color: var(--primary-color);
}

h2 span {
  color: var(--secondary-color);
}
p {
  font-size: 16px;
  font-weight: 400;
  color: var(--text-gray);
  font-family: "Roboto", sans-serif;
  line-height: 24px;
}

// phase 4
import StatCard from "../../UI/StatCard/StatCard";
import styles from "./StatsSection.module.css";

function StatsSection() {
  return (
    <section className={`${styles.section} pb-5`}>
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-4">
            <StatCard
              value={30}
              title="Test1"
              description="We always provide people a complete solution upon focused of any
            business"
            />
          </div>
          <div className="col-12 col-md-4">
            <StatCard
              value={80}
              title="Test2"
              description="We always provide people a complete solution upon focused of any
            business"
            />
          </div>
          <div className="col-12 col-md-4">
            <StatCard
              value={5}
              title="Test3"
              description="We always provide people a complete solution upon focused of any
            business"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsSection;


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


.card {
  border: 0;
  padding: 2rem;
  box-shadow: var(--box-shadow-main);
  border-radius: var(--border-radius-md);
  cursor: pointer;
}

.card-body {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.card-title {
  font-size: 40px;
  font-weight: 700;
  font-family: "Roboto", sans-serif;
  color: var(--secondary-color);
}

.card-subtitle {
  font-size: 20px;
  font-weight: 500;
  font-family: "Roboto", sans-serif;
  color: var(--text-dark);
}

.card-text {
  font-size: 14px;
  font-weight: 400;
  text-align: center;
  font-family: "Roboto", sans-serif;
  color: var(--text-gray);
}
