# Usamos nginx para servir los archivos estáticos
FROM nginx:alpine
COPY index.html /usr/share/nginx/html/index.html
# Nginx por defecto expone 80
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
