const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'data.json');

function load() {
  try {
    const raw = fs.readFileSync(FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    const init = { users: [], lost_items: [], events: [], feedback: [], clubs: [], _ids: { users: 0, lost_items: 0, events: 0, feedback: 0, clubs: 0 } };
    fs.writeFileSync(FILE, JSON.stringify(init, null, 2));
    return init;
  }
}

function save(db) {
  fs.writeFileSync(FILE, JSON.stringify(db, null, 2));
}

const db = load();

module.exports = {
  all(table) {
    return db[table] || [];
  },
  get(table, predicate) {
    return (db[table] || []).find(predicate);
  },
  getById(table, id) {
    return (db[table] || []).find(r => String(r.id) === String(id));
  },
  insert(table, record) {
    db._ids[table] = (db._ids[table] || 0) + 1;
    const id = db._ids[table];
    const now = new Date().toISOString();
    const row = Object.assign({ id, created_at: now }, record);
    db[table] = db[table] || [];
    db[table].push(row);
    save(db);
    return row;
  },
  update(table, id, changes) {
    const i = (db[table] || []).findIndex(r => String(r.id) === String(id));
    if (i === -1) return null;
    db[table][i] = Object.assign(db[table][i], changes);
    save(db);
    return db[table][i];
  },
  remove(table, id) {
    const before = db[table] || [];
    const after = before.filter(r => String(r.id) !== String(id));
    db[table] = after;
    save(db);
    return true;
  }
};
