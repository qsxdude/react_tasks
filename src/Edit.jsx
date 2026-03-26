import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AppContext } from './context';
import styles from './Home.module.css';

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { list, editTask } = useContext(AppContext);

  const oneTask = list.find((item) => item.id === Number(id));

  const [name, setName] = useState('');
  const [info, setInfo] = useState('');

  useEffect(() => {
    if (oneTask) {
      setName(oneTask.name);
      setInfo(oneTask.info);
    }
  }, [oneTask]);

  const saveData = async (event) => {
    event.preventDefault();

    if (!oneTask || !name.trim()) {
      return;
    }

    await editTask(oneTask.id, {
      name: name.trim(),
      info: info.trim()
    });

    navigate('/');
  };

  if (!oneTask) {
    return (
      <div className={styles.page}>
        <h2>Задача не найдена</h2>
        <Link to="/">Назад</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <form className={styles.form} onSubmit={saveData}>
        <h2>Редактировать</h2>

        <input
          className={styles.input}
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <textarea
          className={styles.textarea}
          value={info}
          onChange={(event) => setInfo(event.target.value)}
        />

        <button className={styles.blueButton} type="submit">
          Сохранить
        </button>

        <div style={{ marginTop: '12px' }}>
          <Link to="/">Назад</Link>
        </div>
      </form>
    </div>
  );
};

export default Edit;