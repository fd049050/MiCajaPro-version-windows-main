from init_db import init_db
import webbrowser

init_db() # Inicializa base de datos automáticamente

if __name__ == "__main__":
    webbrowser.open_new('http://127.0.0.1:5000')
    app.run(debug=False)