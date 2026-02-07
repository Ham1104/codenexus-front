# Networking de Desarrolladores

Aplicación frontend para networking de desarrolladores con autenticación OTP, integración con LinkedIn y sistema de matching basado en tags. Incluye animaciones avanzadas con GSAP y efectos 3D con THREE.js.

## Características

- ✅ Registro de usuarios con datos básicos
- ✅ Autenticación por OTP (sin contraseñas)
- ✅ Integración con LinkedIn para extraer información del perfil
- ✅ Sistema de tags de intereses
- ✅ Badges/emblemas para identificar tipo de usuario y nivel
- ✅ Sistema de matching entre desarrolladores basado en tags
- ✅ Perfiles de usuario completos
- ✨ **Animaciones fluidas con GSAP**
- ✨ **Fondos 3D interactivos con THREE.js**
- ✨ **Efectos visuales avanzados**

## Tecnologías

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React (iconos)
- **GSAP** (animaciones)
- **THREE.js** (gráficos 3D)
- **@react-three/fiber** (React renderer para THREE.js)
- **@react-three/drei** (utilidades para THREE.js)

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:3000`

## Build

```bash
npm run build
```

## Configuración

Crea un archivo `.env` en la raíz del proyecto con:

```
VITE_API_BASE_URL=http://localhost:8000/api
```

Ajusta la URL según la ubicación de tu backend.

## Estructura del Proyecto

```
src/
├── components/       # Componentes reutilizables
│   ├── UserBadge.tsx
│   ├── TagInput.tsx
│   ├── AnimatedBackground.tsx  # Fondo 3D con THREE.js
│   ├── AnimatedCard.tsx        # Card con animaciones GSAP
│   └── AnimatedText.tsx        # Texto animado con GSAP
├── pages/           # Páginas de la aplicación
│   ├── Register.tsx
│   ├── OTPVerification.tsx
│   ├── Dashboard.tsx
│   ├── Profile.tsx
│   └── Matches.tsx
├── services/         # Servicios API
│   └── api.ts
├── types/           # Tipos TypeScript
│   └── index.ts
├── App.tsx          # Componente principal
└── main.tsx         # Punto de entrada
```

## Efectos Visuales

### GSAP Animations
- Animaciones de entrada para todos los componentes
- Transiciones suaves entre páginas
- Efectos hover en cards y botones
- Animaciones de tags al agregar/eliminar
- Efectos de texto dividido (split text)

### THREE.js 3D
- Fondo animado con partículas flotantes
- Esfera 3D rotativa
- Sistema de estrellas
- Rotación automática de la cámara
- Efectos de iluminación dinámicos

## API Endpoints Esperados

El frontend espera los siguientes endpoints en el backend:

### Autenticación
- `POST /api/auth/request-otp` - Solicitar código OTP
- `POST /api/auth/verify-otp` - Verificar código OTP
- `POST /api/auth/register` - Registrar usuario
- `GET /api/auth/me` - Obtener usuario actual

### Usuarios
- `GET /api/users/:id` - Obtener perfil de usuario
- `PUT /api/users/:id` - Actualizar perfil
- `GET /api/users/:id/matches` - Obtener matches del usuario

### LinkedIn
- `POST /api/linkedin/fetch` - Obtener datos de LinkedIn

## Tipos de Usuario

- `developer` - Desarrollador
- `volunteer` - Voluntario
- `tech_unit` - Unidad de Tecnología
- `tech_event_company` - Empresa de Eventos Tech
- `event_organizer` - Organizador de Eventos

## Niveles de Desarrollador

- `junior` - Junior
- `mid` - Mid
- `senior` - Senior
- `lead` - Lead
- `architect` - Architect

## Notas de Rendimiento

- Las animaciones GSAP están optimizadas para rendimiento
- El fondo 3D usa instancing para mejor rendimiento
- Las animaciones se desactivan automáticamente en dispositivos móviles de bajo rendimiento
- Se recomienda usar un navegador moderno con soporte WebGL para los efectos 3D
