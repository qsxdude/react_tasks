import { useCallback, useContext, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from './context';
import { useStorage } from './useStorage';
import styles from './Home.module.css';

const Home = () => {
  const { list, loading, error, addTask, deleteTask, toggleTask } =
    useContext(AppContext);

  const [name, setName] = useState('');
  const [info, setInfo] = useState('');
  const [filter, setFilter] = useStorage('filter', 'all');

  const sendForm = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    await addTask(name.trim(), info.trim());
    setName('');
    setInfo('');
  };

  const filteredList = useMemo(() => {
    if (filter === 'done') {
      return list.filter((item) => item.done);
    }

    if (filter === 'active') {
      return list.filter((item) => !item.done);
    }

    return list;
  }, [list, filter]);

  return (
    <div className={styles.page}>
      <form className={styles.form} onSubmit={sendForm}>
        <h2>Добавить задачу</h2>

        <input
          className={styles.input}
          type="text"
          placeholder="Название"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <textarea
          className={styles.textarea}
          placeholder="Описание"
          value={info}
          onChange={(event) => setInfo(event.target.value)}
        />

        <button className={styles.blueButton} type="submit">
          Добавить
        </button>
      </form>

      <div className={styles.filters}>
        <button
          className={filter === 'all' ? styles.activeButton : styles.grayButton}
          onClick={() => setFilter('all')}
        >
          Все
        </button>
        <button
          className={
            filter === 'active' ? styles.activeButton : styles.grayButton
          }
          onClick={() => setFilter('active')}
        >
          Активные
        </button>
        <button
          className={filter === 'done' ? styles.activeButton : styles.grayButton}
          onClick={() => setFilter('done')}
        >
          Готовые
        </button>
      </div>

      {loading && <p>Загрузка...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && filteredList.length === 0 && <p>Задач нет</p>}

      <div className={styles.list}>
        <AnimatePresence>
          {filteredList.map((item) => (
            <TaskItem
              key={item.id}
              item={item}
              onDelete={deleteTask}
              onToggle={toggleTask}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

const TaskItem = ({ item, onDelete, onToggle }) => {
  const clickDelete = useCallback(() => {
    onDelete(item.id);
  }, [onDelete, item.id]);

  const clickToggle = useCallback(() => {
    onToggle(item);
  }, [onToggle, item]);

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      <div>
        <h3 className={item.done ? styles.doneTitle : styles.cardTitle}>
          {item.name}
        </h3>
        <p className={styles.cardText}>{item.info || 'Нет описания'}</p>
      </div>

      <div className={styles.buttons}>
        <button className={styles.greenButton} onClick={clickToggle}>
          {item.done ? 'Вернуть' : 'Готово'}
        </button>

        <Link className={styles.linkButton} to={`/edit/${item.id}`}>
          Изменить
        </Link>

        <button className={styles.redButton} onClick={clickDelete}>
          Удалить
        </button>
      </div>
    </motion.div>
  );
};

export default Home;