-- BBDD SQLITE3 NODAYA
-- autoincrement es para que no haya que insertal el id a mano cuando ponas los valores.
-- si es mayor hay una unidad positiva si no NO HAY
CREATE TABLE ropa (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre VARCHAR NOT NULL,
      talla VARCHAR NOT NULL,
      disponibilidad INTEGER CHECK(disponibilidad > 0) NOT NULL,
      precio DECIMAL CHECK (precio > 0) NOT NULL,
      fecha_publicacion DATE NOT NULL,
      color VARCHAR NOT NULL
);

-- Crear:
-- 1.sqlite3 nodaya.db
-- 2.pegar el codigo de arriba
-- 3. para salir ctr c

-- Meter datos de prueba:
-- 1.INSERT INTO ropa (campos separados por comas) VALUES ('texto', boolean, 'fechas', numeros);

-- Ver los datos de la tabla:
-- SELECT * FROM ropa;