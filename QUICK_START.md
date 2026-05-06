# ⚡ DESPLIEGUE RÁPIDO EN VERCEL - 5 MINUTOS

## Paso 1️⃣ - Instalar Git
Descarga: https://git-scm.com/download/win
(Si ya lo tienes, salta al Paso 2)

---

## Paso 2️⃣ - Configurar Git en tu Proyecto

Abre **PowerShell** y ve a tu carpeta del proyecto:
```bash
cd "C:\Users\EDUARDO\Downloads\stitch_t_ochamba_home_services_app"
```

Ejecuta estos comandos uno por uno:
```bash
git init
git add .
git commit -m "Despliegue inicial de TíoChamba"
```

---

## Paso 3️⃣ - Crear Repositorio en GitHub

1. Ve a https://github.com
2. Inicia sesión (o crea cuenta)
3. Click en **"+"** → **"New repository"**
4. Nombre: `tiochamba`
5. Selecciona **"Public"**
6. **NO** marques "Initialize with README"
7. Click **"Create repository"**

---

## Paso 4️⃣ - Conectar con GitHub

GitHub te mostrará comando. En PowerShell ejecuta:
```bash
git remote add origin https://github.com/TU_USERNAME/tiochamba.git
git branch -M main
git push -u origin main
```

**Reemplaza TU_USERNAME con tu usuario de GitHub**

Cuando pida autenticación:
- Usa Token en lugar de contraseña
- Crea token aquí: https://github.com/settings/tokens

---

## Paso 5️⃣ - Desplegar en Vercel

1. Ve a https://vercel.com
2. Click **"Sign Up"** → **"Continue with GitHub"**
3. Autoriza Vercel
4. Completa perfil
5. Click **"Add New"** → **"Project"**
6. Busca y selecciona tu repo `tiochamba`
7. Click **"Import"**
8. Verifica configuración (debe estar lista):
   - Framework: Vite ✓
   - Build: npm run build ✓
   - Output: dist ✓
9. Click **"Deploy"**

**Espera 2-3 minutos... ¡Listo! ✅**

---

## 🎉 Tu App Está Viva

Vercel te dará URL como:
```
https://tiochamba.vercel.app
```

¡Comparte este link con anyone! 

---

## 🔄 Actualizar App

Cada que hagas cambios:

```bash
git add .
git commit -m "Descripción del cambio"
git push origin main
```

Vercel automáticamente:
- Ve el push
- Compila
- Despliega en 1-2 minutos

---

## ⚠️ Antes de Desplegar

**Verifica que todo funciona localmente:**
```bash
npm run dev
```

Test en http://localhost:5173:
- [ ] Login funciona
- [ ] Puedo navegar
- [ ] Botones responden
- [ ] Formularios validan
- [ ] Perfil cambia de rol

Si algo está roto, **arréglalo primero**.

---

## 💡 Si Algo Va Mal

1. **Build falla en Vercel:**
   - Ve a Vercel Dashboard
   - Abre última "Deployment"
   - Mira los "Logs"
   - Busca el error rojo

2. **Push a GitHub falla:**
   - Verifica username es correcto
   - Token no ha expirado
   - Tienes permisos en repo

3. **El auth en GitHub pide algo:**
   - Crea Personal Access Token: https://github.com/settings/tokens
   - Copia el token
   - Usa como "password" en git

---

## 🆘 Ayuda Rápida

| Problema | Solución |
|----------|----------|
| "fatal: Not a valid git repo" | Ejecuta `git init` en carpeta correcta |
| "Failed to push" | Verifica token GitHub válido |
| "Build failed on Vercel" | Revisa logs en dashboard Vercel |
| "Port 5173 already in use" | Cierra otra ventana con `npm run dev` |

---

**¡Eso es todo! Tu app estará en vivo en Vercel en minutos.** 🚀

Para más detalles, ver: `DEPLOYMENT_GUIDE.md`
