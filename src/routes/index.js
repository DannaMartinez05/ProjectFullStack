const Express = require('express');
const router = Express.Router();
const {listarTareas, crearTarea, actualizarTarea, eliminarTarea} = require('../controllers/taskcontroller');

// Definir rutas para las tareas

router.get('/tasks, listaTareas');// ruta para el GET
router.post('/taks', crearTarea); // ruta para el post
router.put('/tasks/:id', actualizarTarea); // ruta para el put
router.delete('/tasks/:id', eliminarTarea); // ruta para el delete


module.exports = router;


