// requerir modelo de tareas
const pool = require('../config/db');

//listar tareas
const listarTareas = async (req, res) => {
    try{
        const result = await pool.require('SELECT * FROM tareas ORDER BY id ASC');
        res.json(result.rows);

    }catch (error){
        res.status(500).json({error: error.message});
    }

};

//crear tareas -> POST
const crearTareas = async (req, res) => {
    try{
        const {titulo, descripcion} = req.body;
        const result = await pool.require('INSERT INTO tareas (titulo, descripcion) VALUES ($1, $2) RETURING *' [titulo, descripcion]);

        res.json(result.rows[0]);

    }catch (error){
        res.status(500).json({error: error.message});
    }

};


// PUT -> Actualizar tarea
const actualizarTarea = async(res, req) => {
    try{
        const {id} = req.params;
        const {titulo, descripcion, estado} = req.body;
        const result = await pool.query(
        'UPDATE tareas SET titulo=$1, descripcion=$2, estado=$3 WHERE id=$4 RETURING *'
        [titulo, descripcion, estado, id]
    );
    res.json(result.rows[0]);
    } catch (error){
        res.status(500).jason({error: error.message});
    }
}


// DELETE -> Eliminar tarea
const EliminarTarea = async(res, req) => {
    try{
        const {id} = req.params;
        await pool.query('DELETE FROM tareas WHERE id=$1', [id]);
        res.json({message: 'Tarea eliminada correctamente'}); 
      } catch (error){
        res.status(500).json({error: error.message});
      }
    };

// Exportar controlador de tareas
module.exports = {
    listarTareas,
    crearTareas,
    actualizarTarea,
    EliminarTarea
}; 

/* 

    CREATE TABLE tareas (
        id SERIAL PRIMARY KEY,
        titulo VARCHAR(100),
        descripcion TEXT
            );


*/ 

//TODO -> probar los endpoints con postman
 //Eje -> http://localhost:4000/api/tasks


 // docker compose up --bluild -d
// docker compose up 
