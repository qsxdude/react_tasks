const URL = 'http://localhost:3001/tasks';

export const getTasks = async () => {
  try {
    const response = await fetch(URL);

    if (!response.ok) {
      throw new Error('Ошибка загрузки');
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Ошибка');
  }
};

export const addTaskApi = async (task) => {
  try {
    const response = await fetch(URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(task)
    });

    if (!response.ok) {
      throw new Error('Ошибка добавления');
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Ошибка');
  }
};

export const updateTaskApi = async (id, task) => {
  try {
    const response = await fetch(`${URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(task)
    });

    if (!response.ok) {
      throw new Error('Ошибка изменения');
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Ошибка');
  }
};

export const deleteTaskApi = async (id) => {
  try {
    const response = await fetch(`${URL}/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Error('Ошибка удаления');
    }

    return true;
  } catch (error) {
    throw new Error(error.message || 'Ошибка');
  }
};