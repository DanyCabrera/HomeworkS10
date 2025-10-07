const fastify = require('fastify')({ logger: true });

fastify.get('/api/hello', async (request, reply) => {
    return {
        message: 'Hola desde el backend (Fastify)!',
        time: new Date().toISOString(),
    };
});

// un ejemplo adicional de ruta
fastify.get('/api/echo/:text', async (req, reply) => {
    return { echo: req.params.text };
});

const start = async () => {
    try {
        await fastify.listen({ port: 3000, host: '0.0.0.0' });
        fastify.log.info(`Servidor escuchando en ${fastify.server.address().port}`);
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};
start();
