// src/utils/swagger.ts
const swaggerSpec = {
  openapi: '3.0.0',
  info: { title: 'CRM API', version: '1.0.0', description: 'Documentação mínima' },
  servers: [{ url: '/' }],
  paths: {
    '/users/register': {
      post: {
        summary: 'Registrar usuário',
        responses: { '201': { description: 'Criado' } }
      }
    },
    '/users/login': {
      post: {
        summary: 'Login',
        responses: { '200': { description: 'OK' } }
      }
    }
  }
};

export default swaggerSpec;
