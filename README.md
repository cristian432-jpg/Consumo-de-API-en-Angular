# Actividad grupal: Consumo de API en Angular

Proyecto Angular que consume la API publica de Pokemon usando `HttpClient`, un servicio y la directiva `*ngFor` para mostrar informacion en pantalla.

## Requisitos cumplidos

- Se crea un servicio Angular: `src/app/services/pokemon.service.ts`.
- Se consume la API con `HttpClient`.
- Se muestran datos con `*ngFor`.
- Se muestra nombre, imagen y tipo de cada Pokemon.

## API usada

- PokeAPI: `https://pokeapi.co/api/v2/pokemon`

## Como ejecutar el proyecto

1. Descomprimir el archivo ZIP.
2. Entrar a la carpeta del proyecto:

```bash
cd api-pokemon-angular
```

3. Instalar dependencias:

```bash
npm install
```

4. Ejecutar Angular:

```bash
npm start
```

5. Abrir el navegador en:

```bash
http://localhost:4200
```

## Donde cambiar los integrantes

Editar el archivo:

```text
src/app/app.component.ts
```

Cambiar esta linea por los nombres reales del grupo:

```ts
integrantes: Cristian aiquipa, Zair collao , Diego  arista 
```

## Explicacion breve para exponer

El componente principal llama al metodo `loadPokemons()`. Ese metodo usa el servicio `PokemonService`, que consume la API publica de Pokemon con `HttpClient`. Luego la respuesta se guarda en el arreglo `pokemons`. En el HTML se usa `*ngFor` para recorrer ese arreglo y mostrar tarjetas con el nombre, imagen y tipo de cada Pokemon.
