import { createContext, useEffect, useState } from 'react';
import { addTaskApi, deleteTaskApi, getTasks, updateTaskApi } from './api';

export const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await getTasks();
        setList(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const addTask = async (name, info) => {
    try {
      setError('');

      const newTask = {
        name,
        info,
        done: false
      };

      const saved = await addTaskApi(newTask);
      setList((prev) => [...prev, saved]);
    } catch (error) {
      setError(error.message);
    }
  };

  const deleteTask = async (id) => {
    try {
      setError('');
      await deleteTaskApi(id);
      setList((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      setError(error.message);
    }
  };

  const toggleTask = async (task) => {
    try {
      setError('');

      const changed = {
        ...task,
        done: !task.done
      };

      const updated = await updateTaskApi(task.id, changed);

      setList((prev) =>
        prev.map((item) => (item.id === task.id ? updated : item))
      );
    } catch (error) {
      setError(error.message);
    }
  };

  const editTask = async (id, values) => {
    try {
      setError('');

      const oldTask = list.find((item) => item.id === id);

      if (!oldTask) {
        throw new Error('Задача не найдена');
      }

      const newTask = {
        ...oldTask,
        ...values
      };

      const updated = await updateTaskApi(id, newTask);

      setList((prev) =>
        prev.map((item) => (item.id === id ? updated : item))
      );
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <AppContext.Provider
      value={{
        list,
        loading,
        error,
        addTask,
        deleteTask,
        toggleTask,
        editTask
      }}
    >
      {children}
    </AppContext.Provider>
  );
};