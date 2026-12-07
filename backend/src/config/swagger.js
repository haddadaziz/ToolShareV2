const swaggerDocument = {
    openapi: '3.0.0',
    info: {
        title: 'ToolShare API',
        version: '1.0.0',
        description: 'Documentation de l\'API ToolShare'
    },
    servers: [
        {
            url: `http://localhost:${process.env.PORT || 5000}`,
            description: 'Serveur local'
        }
    ],
    paths: {}
};

module.exports = swaggerDocument;