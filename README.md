# TíoChamba - Home Services Marketplace App 🏠

Una aplicación moderna de marketplace para servicios del hogar (gasfitería, electricidad, carpintería, etc.) con soporte para clientes y trabajadores profesionales.

## 🎯 Características

- ✅ **Autenticación & Roles** - Clientes y Trabajadores con perfiles separados
- ✅ **Sistema de Solicitudes** - Crear solicitudes de servicio con fotos y ubicación
- ✅ **Dashboard de Trabajador** - Ver solicitudes disponibles en tiempo real
- ✅ **Chat Integrado** - Comunicación directa entre cliente y trabajador
- ✅ **Sistema de Pagos** - Procesamiento de pagos in-app
- ✅ **Diseño Mobile-First** - Optimizado para teléfonos móviles
- ✅ **Locación Basada** - Servicios cercanos y mapas

## 🛠️ Stack Tecnológico

```
Frontend:
- React 18.2.0
- Vite 5.0.0 (Bundler)
- React Router 6.20.0 (Routing)
- Tailwind CSS 3.3.6 (Styling)
- Context API (State Management)

Herramientas:
- PostCSS
- Autoprefixer
- Material Symbols Icons
- Google Fonts (Inter)
```

## 📋 Requisitos Previos

- Node.js 16+ instalado
- npm o yarn
- Git
- Navegador web moderno

## 🚀 Instalación Local

### 1. Clonar/Descargar el proyecto
```bash
git clone https://github.com/tu-usuario/tiochamba-home-services.git
cd stitch_t_ochamba_home_services_app
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Iniciar servidor de desarrollo
```bash
npm run dev
```

El servidor estará disponible en: **http://localhost:5173**

### 4. Compilar para producción
```bash
npm run build
```

La carpeta `dist/` contendrá los archivos compilados.

## 📱 Credenciales Demo

Para probar la aplicación:

```
Email: usuario@ejemplo.com (o cualquier email válido)
Contraseña: contraseña123 (o cualquier contraseña)
```

## 📁 Estructura del Proyecto

```
src/
├── main.jsx                    # Entry point
├── App.jsx                     # Routing & App wrapper
├── index.css                   # Global styles
├── components/
│   └── Navigation.jsx          # Bottom navbar
├── context/
│   └── UserContext.jsx         # State management
└── pages/
    ├── LoginPage.jsx           # Autenticación
    ├── HomeClientePage.jsx     # Dashboard cliente
    ├── NuevaSolicitudPage.jsx  # Crear solicitud
    ├── PerfilPage.jsx          # Perfil de usuario
    ├── DashboardTrabajadorPage.jsx  # Dashboard técnico
    └── ChatPagoPage.jsx        # Chat y pagos
```

## 🎨 Paleta de Colores

| Color | Hex | Uso |
|-------|-----|-----|
| Primary | #1e3a8a | Headers, buttons, active states |
| Surface | #f9fafb | Background |
| Accent | #ff6b35 | CTAs, alerts |
| White | #ffffff | Cards, surfaces |
| Gray | Various | Text, borders |

## 🔄 Flujo de Usuario

### Cliente
1. Login → Home (Dashboard)
2. Solicitar Ayuda (Formulario)
3. Ubicación & Fotos
4. Esperar trabajador
5. Chat & Pago

### Trabajador
1. Login → Cambiar a Técnico
2. Ver Solicitudes Disponibles
3. Aceptar Solicitud
4. Chat con Cliente
5. Confirmar Pago

## 🌐 Despliegue

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

Ver `DEPLOYMENT_GUIDE.md` para instrucciones detalladas.

### Otras plataformas
- Netlify (https://netlify.com)
- Railway (https://railway.app)
- Render (https://render.com)

## 📝 Variables de Entorno

Actualmente no hay variables de entorno requeridas. Para futuros cambios:

```
# .env.local
VITE_API_URL=https://api.example.com
VITE_APP_NAME=TíoChamba
```

## 🧪 Testing

El proyecto incluye validación de:
- ✅ Formularios (descripción, fotos, ubicación)
- ✅ Autenticación (login/logout)
- ✅ Navegación (routing funcional)
- ✅ Cambio de roles (cliente ↔ técnico)

## 🐛 Solución de Problemas

### "Port 5173 is already in use"
```bash
# Cambiar puerto
npx vite --port 3000
```

### "npm install falla"
```bash
# Limpiar cache
npm cache clean --force
npm install
```

### "Compilación falla"
```bash
# Verificar errores de sintaxis
npm run build
```

## 📞 Contacto & Soporte

- GitHub Issues: [Reportar bug](https://github.com/tu-usuario/tiochamba-home-services/issues)
- Email: soporte@tiochamba.app

## 📄 Licencia

MIT License - Ver LICENSE.md

## 🙏 Agradecimientos

- React team por el framework
- Tailwind CSS por el sistema de estilos
- Vite por el bundler rápido
- Material Symbols por los iconos

---

**Última actualización:** Mayo 2026
**Versión:** 0.1.0
