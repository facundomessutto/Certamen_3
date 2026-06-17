

// Modificacion para mostrar mas datos
const express = require('express');
const router = express.Router();

// Base de datos temporal en memoria
let videojuegos = [
    {id: 1, Titulo: 'Resident Evil', genero: 'Terror', anio: '2003', clasificacion:'+16'},
    {id: 2, Titulo: 'Minecraft', genero: 'Sandbox', anio: '2011', clasificacion:'+10'},
    {id: 3, Titulo: 'Doom', genero: 'Shooter', anio: '1994', clasificacion:'+12'},
    {id: 4, Titulo: 'Kirby 64', genero: 'Plataformero', anio: '1997', clasificacion:'+10'},
    {id: 5, Titulo: 'Resident Evil: Village', genero: 'Terror', anio: '2020', clasificacion:'+16'},

];

// GET /usuario -- obtener datos - GetAll
router.get('/', (req, res) => {
    res.json(videojuegos);
});

router.post(
    '/', (req, res) => {

        const {Titulo, genero, anio, clasificacion} = req.body;
        const nuevoId = videojuegos.length > 0 ? videojuegos [videojuegos.length -1].id + 1 : 1;
        const nuevoVideojuego = {id: nuevoId, Titulo, genero, anio, clasificacion};
        //hacemos uso del empujar
        users.push(nuevoVideojuego);

        res.status(201).json(nuevoVideojuego);
        //{"nombre": "Maria", "edad":25}
    }
);


// GET /usuario/:id - obtener uno por id / select * from users where id = 1

router.get('/:id', (req, res) =>{
    const videojuego = videojuegos.find(
        u => u.id === parseInt(req.params.id)
    );
    if(!videojuego){
        return res.status(404).json(
            {error: 'Videojuego no encontrado'}
        );
    }
    res.json(videojuego);
});

// PUT /:id con esta ruta podemos actualizar
router.put('/:id', (req, res) => {
    const videojuego = videojuegos.find(u => u.id === parseInt(req.params.id));
    if (!videojuego){
        return res.status(404).json({error: 'Videojuego no encontrado'});
    }

    const {Titulo, genero, anio, clasificacion} = req.body;
    //actualizamos solo los campos que llegaron
    if (Titulo !== undefined) Titulo.nombre = Titulo;
    if (genero !== undefined) genero.edad = genero;
    if (anio !== undefined) anio.edad = anio;
    if (clasificacion !== undefined) clasificacion.edad = clasificacion;
    res.json(videojuego);
});

router.delete('/:id', (req, res) => {
    const index = videojuegos.findIndex(u => u.id === parseInt(req.params.id));
    if (index === -1){
        return res.status(404).json({error: 'Videojuego no encontrado'});
    }
    const eliminado = videojuegos.splice(index, 1)[0];
    res.json({mensaje: 'Videojuego eliminado', Videojuego: eliminado});
});


module.exports = router;
