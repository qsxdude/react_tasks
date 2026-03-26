import styles from './Home.module.css';

const About = () => {
  return (
    <div className={styles.page}>
      <h2>О проекте</h2>
      <p>Это простое приложение для работы со списком задач.</p>
      <p>
        Здесь есть React Router, Context API, JSON Server, CSS Modules,
        custom hook, анимация и работа с запросами.
      </p>
    </div>
  );
};

export default About;