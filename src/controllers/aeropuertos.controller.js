const { z } = require('zod');
const { Aeropuerto } = require('../models');
const { toAeropuertoDTO } = require('../serializers');

const crearSchema = z.object({
  codigo: z.string().trim().toUpperCase().length(4),
  nombre: z.string().trim().min(1).max(120),
  elevacion: z.string().trim().max(30).nullable().optional(),
  twr: z.string().trim().max(20).nullable().optional(),
  pista: z.string().trim().max(10).nullable().optional(),
});

async function listar(req, res) {
  const aeropuertos = await Aeropuerto.findAll({ order: [['codigo', 'ASC']] });
  res.json(aeropuertos.map(toAeropuertoDTO));
}

async function crear(req, res) {
  const datos = crearSchema.parse(req.body);
  // Si el código ya existe se devuelve el registrado (no se duplica).
  const [aeropuerto, creado] = await Aeropuerto.findOrCreate({ where: { codigo: datos.codigo }, defaults: datos });
  res.status(creado ? 201 : 200).json(toAeropuertoDTO(aeropuerto));
}

module.exports = { listar, crear };
