let tasks = [
  { id: '1', title: 'Développement Front-end', description: 'Créer une UI avec React et Redux.', completed: false, duration: 5 },
  { id: '2', title: 'Authentification', description: 'Implémenter auth avec Passport.js', completed: false, duration: 3 },
  { id: '3', title: 'Tests QA', description: 'Développer des plans de test.', completed: false, duration: 2 },
];

const taskResolver = {
  Query: {
    task: (_, { id }) => tasks.find(t => t.id === id),
    tasks: () => tasks,
  },
  Mutation: {
    addTask: (_, { title, description, completed, duration }) => {
      const task = { id: String(tasks.length + 1), title, description, completed, duration };
      tasks.push(task);
      return task;
    },
    completeTask: (_, { id }) => {
      const i = tasks.findIndex(t => t.id === id);
      if (i !== -1) { tasks[i].completed = true; return tasks[i]; }
      return null;
    },
    changeDescription: (_, { id, description }) => {
      const i = tasks.findIndex(t => t.id === id);
      if (i !== -1) { tasks[i].description = description; return tasks[i]; }
      return null;
    },
    deleteTask: (_, { id }) => {
      const i = tasks.findIndex(t => t.id === id);
      if (i !== -1) {
        const deleted = tasks[i];
        tasks.splice(i, 1);
        return deleted;
      }
      return null;
    },
  },
};

module.exports = taskResolver;