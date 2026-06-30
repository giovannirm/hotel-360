# Hotel 360 — Prototipo web estática

Página estática profesional con arquitectura modular, recorridos 360° por inmueble y catálogo de espacios.

## Arquitectura

```
js/
├── main.js                    # Facade — composición e inicio de la app
├── config/app.config.js       # Configuración global
├── data/spaces.data.js        # Modelo de datos (espacios + tours)
├── core/
│   ├── EventBus.js            # Observer / Pub-Sub
│   └── Store.js               # Estado centralizado
├── services/
│   ├── SpaceRepository.js   # Repository pattern
│   ├── WhatsappService.js     # Strategy (plantillas de mensaje)
│   └── Tour360Service.js      # Facade (Matterport + Pannellum)
├── components/
│   ├── SpaceCard.js           # Factory de tarjetas
│   ├── SpaceGrid.js
│   ├── FilterBar.js
│   ├── GalleryModal.js
│   ├── Tour360Modal.js
│   ├── Tour360Section.js
│   └── Navigation.js
└── utils/dom.js
```

### Patrones aplicados

| Patrón | Uso |
|--------|-----|
| **Facade** | `App`, `Tour360Service` — interfaz simple sobre subsistemas |
| **Repository** | `SpaceRepository` — acceso a datos desacoplado |
| **Observer / Pub-Sub** | `EventBus` — comunicación entre componentes |
| **Strategy** | `WhatsappService` — mensajes según intención (info, reservar, tour) |
| **Factory** | `SpaceCardFactory` — construcción de tarjetas HTML |
| **DI manual** | `App.init()` — inyección de dependencias en constructores |

## Recorridos 360° por inmueble

Cada espacio tiene su propio tour en `spaces.data.js`:

```js
tour360: {
  provider: "matterport",   // Tour Matterport completo
  modelId: "SX1WhWQita6",
}

// o

tour360: {
  provider: "pannellum",    // Multi-escena por ambiente
  scenes: [
    { id: "dormitorio", title: "Dormitorio", panorama: "url.jpg", pitch: 0, yaw: 0 },
    { id: "cocina", title: "Cocina", panorama: "url.jpg" },
  ],
}
```

- **Matterport**: recorrido libre de alta fidelidad (usa el `modelId` de cada escaneo).
- **Pannellum**: múltiples ambientes 360° por inmueble (dormitorio, cocina, sala…).

Reemplaza las URLs de panorama con fotos 360° reales (equirectangulares) de cada espacio.

## Configuración

Edita `js/config/app.config.js`:

```js
contact: {
  whatsapp: "51987654321",
  advisorName: "Carlos",
}
```

## Ver en local

```bash
cd hotel-360
npx serve .
```

Abre http://localhost:3000 (o el puerto que indique `serve`).

> **Nota:** Los módulos ES (`type="module"`) requieren un servidor HTTP. No abras `index.html` directamente como archivo.

## CSS — Design system

```
css/
├── tokens.css      # Variables (colores, tipografía, espaciado)
├── base.css        # Reset y utilidades
├── components.css  # Botones, cards, modales, tour viewer
└── layout.css      # Hero, secciones, grid, responsive
```
