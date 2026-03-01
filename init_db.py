import sqlite3

def init_db():
    conn = sqlite3.connect('contabilidad.db')
    c = conn.cursor()

    # Tabla de usuarios
    c.execute('''
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
    )
    ''')

    # Tabla de categorías (por usuario)
    c.execute('''
    CREATE TABLE IF NOT EXISTS categorias (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        usuario_id INTEGER,
        FOREIGN KEY(usuario_id) REFERENCES users(id)
    )
    ''')

    # Tabla de ingresos
    c.execute('''
    CREATE TABLE IF NOT EXISTS ingresos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        descripcion TEXT NOT NULL,
        monto REAL NOT NULL,
        fecha TEXT NOT NULL,
        usuario_id INTEGER,
        categoria_id INTEGER,
        FOREIGN KEY(usuario_id) REFERENCES users(id),
        FOREIGN KEY(categoria_id) REFERENCES categorias(id)
    )
    ''')

    # Tabla de gastos
    c.execute('''
    CREATE TABLE IF NOT EXISTS gastos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        descripcion TEXT NOT NULL,
        monto REAL NOT NULL,
        fecha TEXT NOT NULL,
        usuario_id INTEGER,
        categoria_id INTEGER,
        FOREIGN KEY(usuario_id) REFERENCES users(id),
        FOREIGN KEY(categoria_id) REFERENCES categorias(id)
    )
    ''')

    conn.commit()
    conn.close()
    print("✅ Base de datos inicializada correctamente (o ya existía y se verificó).")

if __name__ == "__main__":
    init_db()