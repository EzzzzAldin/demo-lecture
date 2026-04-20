import Logo from "../../../assets/Button container.png";
import styles from "./Navbar.module.css";

function Navbar() {
  console.log(styles);
  return (
    <nav>
      <div className="container">
        <div className={styles["nav-parent"]}>
          <div className="navLogo">
            <img src={Logo} />
          </div>
          <div className="nav-info d-flex">
            <ul className={`${styles.links} d-flex`}>
              <li>Home</li>
              <li>Find Job</li>
              <li>About Us</li>
              <li>Contact</li>
            </ul>
            <div className="group-btns">
              <button>Register</button>
              <button>Login</button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
