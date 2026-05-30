# Pelican Town Gift Guide

¡Hola! Bienvenidos a **Pelican Town Gift Guide**, una aplicación móvil súper *cute* y optimizada desarrollada con **React Native** y **Expo**. Esta app sirve como una guía rápida para conocer los regalos más amados de los *bachelors* y *bachelorettes* de **Stardew Valley** y así ganarte sus corazones rápidamente.

---

## Características (Features)

* **Diseño Modular:** Arquitectura limpia separando la lógica (JSX), los estilos (`.styles.js`), los datos estáticos y las vistas de los componentes.
* **Filtro por Pestañas:** Cambia de forma fluida entre *Bachelors* y *Bachelorettes*.
* **Interfaz Aesthetic:** Paleta de colores pastel suave, tipografía clara y tarjetas (*cards*) estilizadas con sombras.
* **Imágenes Oficiales:** Avatares sincronizados en tiempo real directamente desde la Wiki oficial del juego.

---

## Estructura del Proyecto

El proyecto sigue una arquitectura desacoplada y organizada de la siguiente manera:

```text
StardewGiftGuide/
├── src/
│   ├── components/           # Componentes visuales reutilizables
│   │   ├── TabSelector/      # Selector de pestañas (Bachelors/Bachelorettes)
│   │   └── VillagerCard/     # Tarjetas individuales de cada aldeano
│   ├── data/                 # Modelos de datos estáticos (villagers.js)
│   ├── screens/              # Pantallas principales (HomeScreen)
│   └── theme/                # Paleta de colores globales y estilos base
├── app/                      # Directorio raíz para Expo Router
├── App.js                    # Punto de entrada limpio de la aplicación
└── package.json# stardewvalley-guide
