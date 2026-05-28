const express = require('express');
const jwt = require('jsonwebtoken');

const { sequelize } = require('./modules/Pelicula');
const { logger, validarApiKey } = require('./middlewares/auth');
const peliculasRoutes = require('./routes/peliculas');

const app = express();

const SECRET_KEY = 'secreto123';
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);


// Página principal
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>API de Películas</title>
      <meta name="description" content="API REST de películas desplegada en Render">
    </head>
    <body>
      <h1>API de Películas 🎬</h1>
      <p>Servidor funcionando correctamente.</p>
    </body>
    </html>
  `);
});


// Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === 'admin' && password === '1234') {
    const token = jwt.sign(
      { username },
      SECRET_KEY,
      { expiresIn: '1h' }
    );

    return res.json({ token });
  }

  res.status(401).json({
    mensaje: 'Credenciales incorrectas'
  });
});


// Rutas de películas protegidas con API KEY
app.use('/peliculas', validarApiKey, peliculasRoutes);


// Levantar servidor
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
  });
});