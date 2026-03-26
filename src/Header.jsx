import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';

const Header = () => {
  return (
    <div className={styles.box}>
      <div className={styles.inner}>
        <h1 className={styles.title}>Tasks</h1>

        <div className={styles.links}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            Главная
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            О сайте
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Header;