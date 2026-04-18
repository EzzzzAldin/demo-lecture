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
