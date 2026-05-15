## instrucciones de ejecución

## 1. Descripción 

La aplicación permite al usuario navegar por diferentes secciones, como lo es, personajes, episodios y filtrar, donde se visualizar información de los personajes y explorar contenido del universo de Rick and Morty mediante una interfaz moderna, interactiva, responsiva y hermosa ;).

## 2. Objetivo de la aplicación

El objetivo principal de este proyecto es poder consultar los personajes mediante la aplicación web que consuma una API externa.

La aplicación permite:

- Consultar personajes de Rick and Morty.
- Visualizar detalles de cada personaje.
- Explorar episodios.
- Filtrar personajes por especie.
- Navegar entre diferentes páginas usando rutas.
- Mostrar una interfaz animada y personalizada.

## 3. Tecnologías utilizadas

Para el desarrollo del proyecto se utilizaron las siguientes tecnologías:


1. React: que se instala desde la terminal para construir interfaces de usuario 
2. Vite: desde aqui se ejecuta los proyectos
3. react-router-dom  esta Librería ayudo a manejar las rutas de navegación 
4. API Rick and Morty  API externa utilizada para obtener los datos
5. endpoint de personajes sirve para pedirle información a la API sobre los personajes de Rick and Morty. https://rickandmortyapi.com/api/character 
6. fetch sirve para pedir datos a una API permite conectarse a internet y muestre los personajes en pantalla fetch("https://rickandmortyapi.com/api/character")
  .then(response => response.json())
  .then(data => {
    console.log(data);
  });
  7. CSS personalizado los estilos fueron creados manualmente con archivos App.css
Nav.css
Footer.css
Characters.css
Details.css
Episodes.css
Species.css
Home.css
Error.css.
6. GitHub  se subio el repositorio del proyecto https://github.com/stefannyrivera2021-wq/rick-and-morty-react-api 
6. Vercel se desplego la aplicación web  https://rick-and-morty-react-api-one.vercel.app/

## 4. Requisitos previos de ejecución 

Antes de ejecutar el proyecto en un computador local, es necesario tener instaladas las siguientes herramientas:
 ### 4.1. Node.js

Node.js permite ejecutar JavaScript fuera del navegador y es necesario para instalar las dependencias del proyecto.

Para verificar si está instalado, se puede ejecutar en la terminal:

```bash
node -v
```
Si aparece una versión, por ejemplo:

```bash
v20.11.0
```
significa que Node.js está instalado correctamente.

### 4.2. npm

npm es el gestor de paquetes que permite instalar las librerías necesarias del proyecto.

Para verificar si está instalado, se ejecuta:

```bash
npm -v
```

Si aparece una versión, significa que npm está instalado correctamente.

## intalación react
 1. npm create vite@latest
 2. nombre del proyecto
 3. Seleccionar React
 4. Seleccionar  javascript
 5. npm install
 6. npm run dev y se obtiene la direccion de react donde se creara el proyecto http://localhost:5173/ 

### 4.3. Git

Git permite clonar el repositorio desde GitHub y manejar las versiones del proyecto.

Para verificar si está instalado, se ejecuta desde la terminal en visual:

1. git init
2. git add .
3. git commit -m "Subida inicial del proyecto"
4. https://github.com/TU-USUARIO/NOMBRE-REPOSITORIO.git
5. git branch -M main
6. git remote add origin https://github.com/TU-USUARIO/NOMBRE-REPOSITORIO.git
7. git push -u origin main
8. git status verifica que este cargado
9. Enlace del repositorio https://github.com/stefannyrivera2021-wq/rick-and-morty-react-api

## 5. Enlace de la aplicación desplegada

1. Verificar que el proyecto esté subido a GitHub.
   En el repositorio deben aparecer archivos como:
   - src
   - public
   - package.json
   - vite.config.js
   - index.html
   - README.md
2. Entrar a Vercel.
3. Crear un nuevo proyecto.
4. Importar el repositorio.
5. Revisar la configuración del proyecto.
   Para un proyecto React con Vite, la configuración debe quedar así:
   Framework Preset: Vite
   Root Directory: ./
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
6. Verificar el Root Directory.
Si el archivo package.json está directamente en el repositorio, se deja:
Root Directory: ./
Si el proyecto está dentro de una carpeta, se debe seleccionar esa carpeta.
7. Hacer clic en Deploy, Vercel empezará a instalar las dependencias, construir el proyecto y publicarlo.
8. Esperar a que finalice el despliegue.
9. Entrar al dashboard del proyecto. Continue to Dashboard
10. Abrir la aplicación desplegada. Visit
11. Copiar el enlace de Vercel. https://rick-and-morty-react-api-one.vercel.app/
12. Actualizar el proyecto después de hacer cambios.
   Si se hacen cambios en Visual Studio Code, se deben subir nuevamente a GitHub con:
   git add .
   git commit -m "Actualizar proyecto"
   git push

13. Esperar el redespliegue automático. Después del git push, Vercel detecta los cambios automáticamente y vuelve a desplegar la aplicación.


## 6. Uso de la web Api

Al ingresar a la aplicación, el usuario encontrará una interfaz principal relacionada con el universo de Rick and Morty. Desde esta pantalla inicial podrá navegar por las diferentes secciones del sitio mediante el menú principal, el cual permite acceder a la información de personajes, especies y episodios.


### 7 Página de inicio

En la página principal se presenta el título de la aplicación y accesos a las secciones principales.

Desde esta pantalla el usuario puede ingresar a:

- Personajes.
- Episodios.
- Filtro por especie.
- Buscador

### 7.2. Sección de personajes

En la sección de personajes, la aplicación muestra una lista de personajes obtenidos desde la API.

Cada personaje puede mostrar información como:

- Nombre.
- Imagen.
- Estado.
- Especie.
- Género.
- Origen o ubicación.

### 7.4. Sección de episodios

En la sección de episodios, la aplicación muestra información relacionada con los episodios disponibles en la API.
El usuario puede consultar datos como:

- Nombre del episodio.
- Código del episodio.
- Fecha de emisión.
- personaje nuevo que sale en el episodio se visualiza mediante la imagen

### 7.5. Filtro por especie

La aplicación también permite filtrar personajes según su especie.

Esta funcionalidad facilita la búsqueda de personajes de acuerdo con una categoría específica:
- Human.
- Alien.
- Humanoid.
- Robot.
- Animal.
- Unknown.

### 7.6. Navegación

La aplicación utiliza rutas mediante **React Router DOM**, lo que permite cambiar entre páginas sin recargar completamente el sitio.

Las principales rutas del proyecto son:

| Ruta | Descripción | Página de inicio| Buscador | Lista de personajes | Detalle de un personaje |
Filtro por especie | Resultado del filtro por especie | Lista de episodios | Página de error si hay muchas peticiones |

## 8. Actualización del proyecto

Si se realizan cambios en el código, se deben subir nuevamente a GitHub para que Vercel actualice la aplicación.

Los comandos son:

```bash
git add .
git commit -m "Actualizar proyecto"
git push
```

## 9. Posibles errores y soluciones

###  Error: no se reconocen los comandos de npm

Este error puede ocurrir si Node.js no está instalado correctamente.

Solución:

- Instalar Node.js.
- Cerrar y volver a abrir Visual Studio Code.
- Ejecutar nuevamente:

```bash
node -v
npm -v
```

###  Error: no aparece la página en el navegador

Posibles causas:

- El servidor de desarrollo no está activo.
- No se abrió la URL correcta.
- El proyecto tiene errores de compilación.

Solución:

Ejecutar nuevamente:

```bash
npm run dev
```

Y abrir la URL que muestra la terminal.

---

### 17.3. Error al instalar dependencias

Si ocurre un error con las dependencias, se puede intentar eliminar la carpeta `node_modules` y volver a instalar.

```bash
npm install
```
