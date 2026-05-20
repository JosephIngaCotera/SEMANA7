export const initialTasks = [
  { id: 1, title: 'Configurar StrictMode y Profiler', done: true },
  { id: 2, title: 'Migrar fetch a async/await con cleanup', done: true },
  { id: 3, title: 'Separar ThemeContext y AuthContext', done: false },
  { id: 4, title: 'Medir renderizados visibles', done: false },
];

export function tasksReducer(state, action) {
  switch (action.type) {
    case 'add':
      return [
        ...state,
        {
          id: crypto.randomUUID(),
          title: action.payload.trim(),
          done: false,
        },
      ];
    case 'toggle':
      return state.map((task) =>
        task.id === action.payload ? { ...task, done: !task.done } : task,
      );
    case 'remove':
      return state.filter((task) => task.id !== action.payload);
    case 'clear_done':
      return state.filter((task) => !task.done);
    default:
      return state;
  }
}
