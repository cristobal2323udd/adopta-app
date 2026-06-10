# 🐶 Adopta — app completa

App de **adopción de mascotas** que junta todo lo de la clase 2: galería con
tarjetas, navegación con parámetro, un servicio compartido y un formulario.
Esta es la **versión completa** (referencia). La versión para armar en clase está
en `../adopta-starter`.

## Pantallas

1. **Galería** (`pages/galeria`) — `ion-segment` para filtrar **con contador por
   categoría** (Todos / Disponibles / Adoptados), grilla **responsiva** de
   tarjetas con `@for` (2 / 3 / 4 columnas según el ancho) y un `ion-fab` `+`
   para agregar.
2. **Detalle** (`pages/detalle`) — lee el `:id` de la ruta, pide el perro al
   servicio y muestra foto, chips, stats y el botón **Adoptar**.
3. **Nuevo perrito** (`pages/nuevo`) — formulario **reactivo** (`ReactiveFormsModule`
   + `Validators`) que captura **todos** los campos del modelo (nombre, raza, edad,
   tipo, sexo, tamaño, vacunada, descripción); la **foto se pega como URL** y se ve
   en vivo. Campos requeridos con mensajes de error y botón deshabilitado mientras
   el formulario sea inválido. Al guardar, vuelve a la galería con el perrito agregado.

## Estructura

```
src/app/
├── app.routes.ts                 '' · 'detalle/:id' · 'nuevo'
├── pages/
│   ├── galeria/                  lista + segment (con contador) + grid responsivo + fab
│   ├── detalle/                  ficha + adoptar
│   └── nuevo/                    formulario reactivo (Reactive Forms + Validators)
├── components/
│   └── tarjeta-perro/            tarjeta reutilizable (@Input() perro)
└── services/
    └── perros.service.ts         PerrosService: todas() · obtener(id) · agregar() (id con Math.max)
```

El servicio es `providedIn: 'root'`, así la galería, el detalle y el formulario
comparten **los mismos datos**. Las fotos usan `placedog.net` (imágenes por URL).

---

Proyecto **Ionic Angular standalone** (Angular 20 + Ionic 8) de la **clase 2** de
IIP323W · Tecnologías y Aplicaciones Web y Móviles. Al abrirlo en StackBlitz,
espera el `npm install` y se levanta solo (`npm start` → `ng serve`).
