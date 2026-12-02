---
description: Investiga en PubMed y crea una ficha de patología nueva con la plantilla obligatoria
argument-hint: <nombre de la patología> <region>
---

Crea una ficha nueva para: **$ARGUMENTS**

Sigue estos pasos en orden y no te saltes ninguno:

1. Lee `CLAUDE.md` y `plantillas/ficha.md`. Comprueba que la región es una de las válidas
   y que no existe ya una ficha de la misma patología en `src/content/patologias/`.
2. **Busca evidencia** (conector PubMed o E-utilities del NCBI, ver CLAUDE.md):
   - 1–3 guías de práctica clínica o consensos recientes.
   - 1–3 revisiones sistemáticas o metaanálisis sobre el tratamiento de fisioterapia (preferiblemente de los últimos 8 años).
   - 1–2 revisiones sobre la **precisión diagnóstica** de los tests clínicos (sensibilidad, especificidad, LR).
   - 1–2 fuentes sobre epidemiología o patogenia.
   Lee los resúmenes de todas antes de escribir. Apunta PMID, DOI y la cita completa de cada una.
3. Escribe la ficha en `src/content/patologias/<region>/<slug>.md` (slug en minúsculas, sin tildes, con guiones),
   con las 12 secciones obligatorias, citas `[n]` y todas las referencias verificadas.
4. Ejecuta `npm run validar` y corrige errores y avisos.
5. Ejecuta `npm run build` para comprobar que compila.
6. Resume en 5 líneas: qué fuentes principales usaste, nivel de evidencia asignado y qué
   afirmaciones dejaste sin cita (si las hay) para que la persona las revise.

Nunca inventes referencias ni cifras. Si la evidencia es escasa, dilo en la ficha y pon `nivelEvidencia: bajo`.
