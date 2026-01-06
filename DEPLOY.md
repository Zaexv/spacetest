# 🚀 Guía para subir a GitHub Pages

## Pasos para publicar tu proyecto

### 1. Crear el repositorio en GitHub

1. Ve a [GitHub](https://github.com) e inicia sesión
2. Haz clic en el botón **"+"** (arriba a la derecha) → **"New repository"**
3. Nombre del repositorio: `spacetest` (o el que prefieras)
4. Marca como **Public** (necesario para GitHub Pages gratuito)
5. **NO** marques "Initialize with README" (ya tenemos archivos)
6. Haz clic en **"Create repository"**

### 2. Subir los archivos desde tu terminal

Abre la terminal en la carpeta del proyecto y ejecuta:

```bash
# Inicializar git (si no lo has hecho)
git init

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "Initial commit: Space Odyssey & Party Time"

# Cambiar a la rama main (si es necesario)
git branch -M main

# Agregar el repositorio remoto (reemplaza TU-USUARIO y TU-REPO)
git remote add origin https://github.com/TU-USUARIO/TU-REPO.git

# Subir los archivos
git push -u origin main
```

**Nota:** Reemplaza `TU-USUARIO` con tu nombre de usuario de GitHub y `TU-REPO` con el nombre de tu repositorio.

### 3. Activar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Haz clic en **Settings** (Configuración)
3. En el menú lateral, busca **Pages**
4. En **Source**, selecciona:
   - Branch: **main**
   - Folder: **/ (root)**
5. Haz clic en **Save**

### 4. Acceder a tu sitio

- GitHub tomará 1-2 minutos en publicar tu sitio
- Tu sitio estará disponible en: `https://TU-USUARIO.github.io/TU-REPO/`
- Puedes ver el progreso en la pestaña **Actions** de tu repositorio

## ✅ Archivos que se subirán

- `index.html` - Página principal
- `app.js` - Lógica de la aplicación
- `styles.css` - Estilos
- `README.md` - Documentación
- `.gitignore` - Archivos a ignorar

## 🔧 Solución de problemas

### Si GitHub Pages no carga:
1. Verifica que el repositorio sea **Public**
2. Espera 2-3 minutos después de activar Pages
3. Verifica que `index.html` esté en la raíz del repositorio
4. Revisa la pestaña **Actions** para ver si hay errores

### Si los módulos ES6 no funcionan:
- Asegúrate de usar un navegador moderno (Chrome, Firefox, Safari, Edge)
- El proyecto usa import maps que requieren navegadores actualizados

## 📝 Notas importantes

- ✅ **No necesitas compilar nada** - El proyecto funciona directamente
- ✅ **No necesitas Node.js** - Todo es HTML/CSS/JS puro
- ✅ **Three.js se carga desde CDN** - Necesitas internet para que funcione
- ✅ **Funciona en todos los navegadores modernos**

¡Listo! Tu proyecto estará en línea en unos minutos. 🎉

