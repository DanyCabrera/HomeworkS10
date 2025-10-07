# Nginx como Proxy para Aplicación Web
## Frontend + Backend + Nginx + Fastify
* Montar una aplicación web completa usando Docker Compose, con Nginx como proxy inverso, conectando el frontend y el backend.

* Clonar el proyecto
```
git clone <url>
cd HomeworkS10
```

* Navegar a `backend`
* ejecutar
```
npm install
```

### Levantar el programa
* Sitúate en la rama principal `HomeworkS10` 
* ejecuta
```
    docker-compose up --build
```
* Link: http://localhost/

* Estructura de la carpeta
```
HomeworkS10/
├─ backend/
│  ├─ package.json
│  ├─ Dockerfile
│  └─ src/
│     └─ index.js
├─ frontend/
│  ├─ index.html
│  └─ Dockerfile
├─ nginx/
│  └─ nginx.conf
└─ docker-compose.yml
```

## Tecnologías
* Node.js + Fastify → para el servidor backend.
* HTML + JS + Bootstrap → para el frontend.
* Nginx → como proxy inverso.
* Docker Compose → para orquestar todos los servicios.

