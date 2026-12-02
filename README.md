# FisioAtlas

Atlas de patologías frecuentes en fisioterapia, organizado por regiones corporales y basado en evidencia.
Cada ficha incluye definición, epidemiología, etiología, patogenia, clínica, exploración,
diagnóstico diferencial, pruebas complementarias, abordaje por fases, pronóstico y referencias de PubMed.

- App web instalable en el móvil (PWA), funciona sin conexión.
- Coste de mantenimiento: **0 €** (web estática en GitHub Pages).

## Puesta en marcha (una sola vez)

1. Instala [Node.js 22 o superior](https://nodejs.org) y [Claude Code](https://claude.com/claude-code).
2. Descomprime el proyecto, abre una terminal dentro de la carpeta y ejecuta:
   ```bash
   npm install
   npm run dev
   ```
   Abre http://localhost:4321 en el navegador.
3. Abre Claude Code en la misma carpeta (`claude`). Leerá `CLAUDE.md` automáticamente.

## Publicar gratis en internet

1. Crea una cuenta gratuita en GitHub y un repositorio nuevo (por ejemplo `fisioatlas`).
2. Sube el proyecto (puedes pedírselo a Claude Code: «sube este proyecto a mi repositorio de GitHub»).
3. En GitHub: **Settings → Pages → Source: GitHub Actions**.
4. Cada vez que hagas push a `main`, la web se valida y se publica en
   `https://<tu-usuario>.github.io/fisioatlas/`.
5. En el móvil, abre esa dirección y elige «Añadir a pantalla de inicio».

## Añadir contenido con Claude Code

```
/nueva-patologia "Epicondilalgia lateral" codo
/nueva-patologia "Tendinopatía aquílea" tobillo-pie
/revisar-ficha src/content/patologias/lumbar/lumbalgia-inespecifica.md
```

Claude busca la evidencia en PubMed, escribe la ficha con la plantilla obligatoria y la valida.
Revisa siempre el resultado antes de publicarlo: tú eres responsable del contenido clínico.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor local con recarga automática |
| `npm run validar` | Comprueba secciones, citas y referencias de todas las fichas |
| `npm run build` | Valida y genera la web en `dist/` |
| `npm run preview` | Sirve la versión compilada |

## Aviso

Material de apoyo para estudiantes y profesionales de fisioterapia. No sustituye al juicio clínico.
