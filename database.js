const Database = require('better-sqlite3')
const path = require('path')

const db = new Database(path.join(__dirname, 'data', 'wishlist.db'))
db.pragma('journal_mode = WAL')

db.exec(`
    CREATE TABLE IF NOT EXISTS items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category TEXT,
        priority TEXT,
        price REAL,
        retailer TEXT,
        status TEXT DEFAULT 'Wishlist',
        url TEXT,
        camel TEXT,
        notes TEXT
      )
    `)

const getAll = () => db.prepare('SELECT * FROM items').all()

const addItem = (item) => {
    const stmt = db.prepare(`
        INSERT INTO items (name, category, priority, price, retailer, status, url, camel, notes)
        VALUES (@name, @category, @priority, @price, @retailer, @status, @url, @camel, @notes)
    `)
    return stmt.run(item)
  }

const updateItem = (id, item) => {
    const stmt = db.prepare(`
        UPDATE items SET
            name=@name, category=@category, priority=@priority,
            price=@price, retailer=@retailer, status=@status,
            url=@url, camel=@camel, notes=@notes
        WHERE id=@id
    `)
    return stmt.run({...item, id})
}

const deleteItem = (id) => db.prepare('DELETE FROM items WHERE id=?').run(id)

module.exports = { getAll, addItem, updateItem, deleteItem }
