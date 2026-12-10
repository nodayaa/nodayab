# nodayab
Nodaya es una API que gestiona una tienda de ropa online.
Cuenta con una base de datos `sqlite` con la siguiente estructura: 

```
CREATE TABLE ropa (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre VARCHAR NOT NULL,
      talla VARCHAR,
      disponibilidad BOOLEAN,
      precio DECIMAL CHECK (precio > 0) NOT NULL,
      fecha_publicacion DATE,
      color VARCHAR
);
```

Tiene también un CRUD completo con las siguientes operaciones:
- `GET /ropa`: Lista todas las prendas de ropa que tengamos en la db
- `GET /ropa/:id`: Lista una prenda de ropa en concreto, de la que pongamos el id
- `POST /ropa`: Publica una nueva prenda de ropa con los datos que le introduzcamos
- `PUT /ropa/:id`: Edita los datos de una prenda que escojamos con el id dado 
- `DELETE /ropa/:id`: Elimina una prenda según el id que le indiquemos

Dispone de los siguientes scripts:
- `npm start`: Para iniciar el back-end
- `npm run lint`: Analiza estáticamente el código usando **eslint**
- `npm run lint:fix`: Analiza el código y corrige automáticamente los errores
