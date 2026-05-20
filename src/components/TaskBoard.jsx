import { useReducer, useState } from 'react';
import { initialTasks, tasksReducer } from '../reducers/tasksReducer.js';
import { useRenderCount } from '../hooks/useRenderCount.js';

export function TaskBoard() {
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);
  const [newTask, setNewTask] = useState('');
  const renderCount = useRenderCount();

  const doneCount = tasks.filter((task) => task.done).length;

  function handleSubmit(event) {
    event.preventDefault();

    if (!newTask.trim()) {
      return;
    }

    dispatch({ type: 'add', payload: newTask });
    setNewTask('');
  }

  return (
    <section className="section-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">useReducer y reglas de Hooks</p>
          <h2>Checklist de la practica</h2>
        </div>
        <span className="render-badge">renders: {renderCount}</span>
      </div>

      <form className="task-form" onSubmit={handleSubmit}>
        <input
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
          placeholder="Agregar tarea"
        />
        <button type="submit" className="primary-button">
          Agregar
        </button>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => dispatch({ type: 'toggle', payload: task.id })}
              />
              <span>{task.title}</span>
            </label>
            <button
              type="button"
              className="icon-button"
              aria-label={`Eliminar ${task.title}`}
              onClick={() => dispatch({ type: 'remove', payload: task.id })}
            >
              x
            </button>
          </li>
        ))}
      </ul>

      <div className="summary-row">
        <span>
          {doneCount} de {tasks.length} tareas completadas
        </span>
        <button
          type="button"
          className="ghost-button"
          onClick={() => dispatch({ type: 'clear_done' })}
        >
          Limpiar completadas
        </button>
      </div>
    </section>
  );
}
