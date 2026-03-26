import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const NotFound = () => {
  return (
    <div className={styles.page}>
      <h2>404</h2>
      <p>Страница не найдена</p>
      <Link to="/">На главную</Link>
    </div>
  );
};

export default NotFound;