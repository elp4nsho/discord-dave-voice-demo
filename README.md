# 🎤 Discord Voice DAVE (E2EE) & MP3 Radio Demo 🎧

![Node.js](https://img.shields.io/badge/Node.js-v22.12.0+-green?style=flat-square&logo=node.js)
![Discord.js](https://img.shields.io/badge/Discord.js-v14.25+-blue?style=flat-square&logo=discord)
![License](https://img.shields.io/badge/License-MIT-orange?style=flat-square)

Este proyecto es una guía práctica y una demo minimalista para solucionar los problemas de sonido en bots de Discord tras la implementación obligatoria de **DAVE** (Discord Audio Video Encryption / E2EE).

---

### 🏷️ Tags / Búsqueda para ayudar a la comunidad:
`discord.js voice` `bot no suena` `bot mp3` `bot radio` `reproducir mp3 discord` `no se escucha el bot` `dave support` `discord encryption e2ee` `bot voice link` `nextcloud radio bot` `terminal error: operation aborted` `discord bot audio fix` `node 22 voice bot`

---

## 🔥 ¿Por qué mi bot de Discord ya no suena? (El problema)

Desde **febrero de 2024**, Discord activó de forma obligatoria el cifrado de extremo a extremo (**DAVE/E2EE**) para las conexiones de voz. Si estás recibiendo el error **"The operation was aborted"** o el bot se une al canal pero **no se escucha nada**, lo más probable es que tu entorno no cumpla con los nuevos requisitos de cifrado.

## 🚀 Requisitos Críticos (Sin estos, el bot NO funcionará)

1.  **Node.js**: Debes usar la versión **v22.12.0** o superior. (Las versiones anteriores no soportan las librerías necesarias para DAVE).
2.  **Plugin DAVE**: Se debe instalar la librería `@snazzah/davey`. Es el motor que permite al bot realizar el "handshake" de cifrado.
3.  **Librería de Voz**: `@discordjs/voice` en su versión **v0.20.0** (o v0.19.0+).
4.  **Criptografía**: `libsodium-wrappers` para el proceso de encriptación de paquetes.

---

## 🛠️ Instalación Rápida

1.  **Clona este repo** (o descarga la carpeta `dave-voice-demo`).
2.  **Configura tus credenciales**:
    *   Copia `.env.example` a `.env`.
    *   Introduce tu `DISCORD_TOKEN`.
    *   Opcional: Cambia `AUDIO_URL` por tu radio streaming o link directo de Nextcloud/S3.
3.  **Instala las dependencias**:
    ```bash
    npm install
    ```
4.  **Enciende el bot**:
    ```bash
    npm start
    ```

---

## 🎮 Comandos Disponibles

*   `!join`: El bot busca el canal de voz donde estás, se conecta usando **DAVE Handshake** y empieza a sonar la radio/MP3 configurado.
*   `!leave`: Desconecta al bot del canal con seguridad.

---

## ⚙️ Configuración del Bot (Discord Developer Portal)

Para que el bot funcione correctamente, debes configurar los siguientes **Ámbitos (Scopes)** y **Permisos** en la sección OAuth2 de tu aplicación:

### Ámbitos (Scopes)
*   `bot`
*   `applications.commands`

### Permisos del Bot (Permissions)
Es fundamental marcar estos permisos para que el bot pueda entrar y sonar:
1.  **Ver canales** (View Channels)
2.  **Conectar** (Connect)
3.  **Hablar** (Speak)
4.  **Enviar mensajes** (Send Messages)
5.  **Enviar mensajes de voz** (Send Voice Messages)
6.  **Usar actividad de voz** (Use Voice Activity)
7.  **Establecer estado de canal de voz** (Set Voice Channel Status)

![Configuración de Permisos](./permissions.png)
*Foto: Configuración necesaria de ámbitos y permisos.*

---

## ❓ Solución de Problemas (FAQ)

### ❌ El bot tira error "The operation was aborted"
*   **Causa:** No tienes instalado `@snazzah/davey` o estás usando una versión de Node.js antigua (Node 18 o 20).
*   **Solución:** Actualiza Node.js a la **v22.12.0+** y reinstala `node_modules`.

### 🔇 El bot entra al canal pero no hay sonido
*   **Causa:** Falta un motor de audio (Opus).
*   **Solución:** Asegúrate de tener `@discordjs/opus` o `opusscript` instalado (esta demo ya lo incluye en el `package.json`).

### 📻 ¿Puedo reproducir enlaces de Nextcloud o Radio MP3?
*   **¡Sí!** Este bot utiliza `StreamType.Arbitrary`, lo que significa que puede intentar reproducir casi cualquier link directo de audio MP3, WAV u OGG (ideales para radios 24/7 o almacenamiento privado).

---

## 🔍 Detalles Técnicos (Para Desarrolladores)

El bot utiliza el sistema de **Voice Adapters** de `discord.js v14`. A diferencia de tutoriales antiguos de 2022 o 2023, aquí no necesitas crear un adaptador custom manual complejo para la mayoría de los casos; `guild.voiceAdapterCreator` gestiona la mayoría de las señales.

El plugin `davey` se inyecta automáticamente en la lógica de conexión de `@discordjs/voice` cuando detecta que está disponible en tu proyecto, resolviendo el cifrado E2EE sin código adicional.

---
⭐ **Si este repositorio te ayudó a arreglar tu bot, ¡dale una estrella en GitHub!** Ayudará a que otros desarrolladores encuentren la solución a este cambio migratorio de Discord.

