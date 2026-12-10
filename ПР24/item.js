let items = [];
let nextId = 1;

const Item = {
  getAll: () => items,

  getById: (id) => items.find(i => i.id === Number(id)),

  create: ({ title, description = '', completed = false }) => {
    const item = {
      id: nextId++,
      title,
      description,
      completed,
      createdAt: new Date().toISOString(),
    };
    items.push(item);
    return item;
  },

  update: (id, data) => {
    const item = Item.getById(id);
    if (!item) return null;
    Object.assign(item, data);
    return item;
  },

  remove: (id) => {
    const idx = items.findIndex(i => i.id === Number(id));
    if (idx === -1) return false;
    items.splice(idx, 1);
    return true;
  },
};

module.exports = Item;