# 🚀 GUÍA DE DESPLIEGUE - VERCEL

## Paso 1: Preparar el Proyecto

### 1.1 - Crear y configurar el archivo `.gitignore`
El proyecto ya debe tener `.gitignore`, pero verifica que contenga:
```
node_modules/
dist/
.env.local
.DS_Store
```

### 1.2 - Instalar Git (si no lo tienes)
Descarga desde: https://git-scm.com/download/win

Verifica la instalación:
```bash
git --version
```

---

## Paso 2: Inicializar Git en tu Proyecto

Ve a tu carpeta del proyecto en PowerShell:
```bash
cd "C:\Users\EDUARDO\Downloads\stitch_t_ochamba_home_services_app"
```

Inicializa el repositorio Git:
```bash
git init
git add .
git commit -m "Initial commit - TíoChamba home services app"
```

---

## Paso 3: Crear Repositorio en GitHub

### 3.1 - Ve a GitHub
https://github.com - Inicia sesión o crea cuenta

### 3.2 - Crear nuevo repositorio
- Click en **"+" (arriba a la derecha)**
- Selecciona **"New repository"**
- Nombre: `tiochamba-home-services` (o el que prefieras)
- Descripción: "Home services marketplace app"
- Selecciona **"Public"**
- **NO** inicialices con README (ya tienes uno)
- Click en **"Create repository"**

### 3.3 - Conectar tu repositorio local con GitHub

Después de crear el repo, GitHub te muestra comandos. Ejecuta en PowerShell:

```bash
git remote add origin https://github.com/TU_USERNAME/tiochamba-home-services.git
git branch -M main
git push -u origin main
```

**Nota:** Reemplaza `TU_USERNAME` con tu nombre de usuario de GitHub

---

## Paso 4: Crear Cuenta en Vercel

### 4.1 - Ve a Vercel
https://vercel.com

### 4.2 - Regístrate
- Click en **"Sign Up"**
- Selecciona **"Continue with GitHub"**
- Autoriza Vercel para acceder a tus repos
- Completa tu perfil

---

## Paso 5: Desplegar en Vercel

### 5.1 - Crear nuevo proyecto
- Después de registrarte, click en **"Add New..."**
- Selecciona **"Project"**
- Busca tu repositorio `tiochamba-home-services`
- Click en **"Import"**

### 5.2 - Configurar el proyecto

**La mayoría de opciones ya están preconfiguradas, pero verifica:**

- **Framework Preset:** Vite ✓
- **Build Command:** `npm run build` ✓
- **Output Directory:** `dist` ✓
- **Install Command:** `npm install` ✓

**Haz scroll y verifica la sección "Environment Variables":**
- No necesitas variables de entorno especiales por ahora
- Click en **"Deploy"**

### 5.3 - Esperar despliegue
Vercel automáticamente:
1. Clonará tu código
2. Instalará dependencias
3. Ejecutará `npm run build`
4. Subirá los archivos compilados

**Esto toma ~2-3 minutos**

---

## Paso 6: Tu App Está Viva 🎉

Una vez que termina:
- Verás un mensaje **"Deployment successful"** ✅
- Tu URL será algo como: `https://tiochamba-home-services.vercel.app`
- Click en el botón **"Visit"** para ver tu app en vivo

---

## Paso 7: Hacer Cambios Futuros

Para actualizar tu app después de hacer cambios:

### En tu computadora:
```bash
git add .
git commit -m "Descripción del cambio"
git push origin main
```

### Vercel
- Automáticamente detectará el push
- Iniciará un nuevo despliegue
- Tu app se actualizará sin hacer nada más 🚀

---

## ⚠️ IMPORTANTE: Antes de Desplegar

Verifica que todo funcione localmente:

```bash
# En PowerShell, en la carpeta del proyecto
npm run dev
```

Abre http://localhost:5173 y prueba:
- ✅ Login funciona
- ✅ Navegación entre páginas
- ✅ Formulario de solicitud
- ✅ Perfil y cambio de rol
- ✅ Botones funcionan correctamente

**Si algo está roto localmente, arréglalo antes de desplegar.**

---

## 🔗 Links Útiles

- **GitHub:** https://github.com
- **Vercel:** https://vercel.com
- **Documentación Vercel:** https://vercel.com/docs
- **Mi Dashboard Vercel:** https://vercel.com/dashboard

---

## 💡 Alternativas de Despliegue

Si prefieres otras plataformas:

### Netlify
1. Ve a https://netlify.com
2. Click "Sign up"
3. Connect GitHub repo
4. Deploy automáticamente

### Railway
1. Ve a https://railway.app
2. Conecta GitHub
3. Selecciona proyecto y deploy

### Render
1. Ve a https://render.com
2. Similar a Vercel y Railway

---

## ❓ Preguntas Frecuentes

**P: ¿Mi app tendrá un dominio personalizado?**
A: Vercel te da uno gratis (tuproject.vercel.app). Para uno personalizado necesitas comprar dominio.

**P: ¿Dónde se guardan los datos?**
A: En esta versión, todo está en memoria (localStorage del navegador). Para persistencia real, necesitas backend/BD.

**P: ¿Puedo ver logs de errores?**
A: Sí, en el dashboard de Vercel → "Deployments" → selecciona deploy → "Logs"

**P: ¿Qué pasa si hay error en el build?**
A: Vercel lo muestra en el dashboard. Revisa los logs y arregla el error localmente.

---

## ✅ Checklist Antes de Desplegar

- [ ] Git instalado y configurado
- [ ] Repositorio creado en GitHub
- [ ] Código pusheado a GitHub
- [ ] Cuenta en Vercel creada
- [ ] App funciona al 100% localmente
- [ ] npm install corre sin errores
- [ ] npm run build corre sin errores
- [ ] Test de login funciona
- [ ] Test de navegación funciona

---

**¡Listo! Tu app estará en vivo en Vercel en pocos minutos.** 🚀
