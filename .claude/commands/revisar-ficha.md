---
description: Actualiza una ficha existente con la evidencia publicada desde su última revisión
argument-hint: <ruta de la ficha .md>
---

Revisa y actualiza la ficha **$ARGUMENTS**.

1. Lee la ficha y anota su fecha `revisado` y sus referencias.
2. Busca en PubMed (conector o E-utilities, ver CLAUDE.md) guías de práctica clínica, consensos,
   revisiones sistemáticas y metaanálisis sobre esta patología publicados **después** de esa fecha
   (usa el filtro de fecha).
3. Lee los resúmenes. Para cada fuente nueva relevante, indica si confirma, matiza o contradice
   lo que dice la ficha.
4. Actualiza solo lo que haya cambiado, añade las referencias nuevas al final de `referencias`
   (no cambies la numeración de las existentes) y pon `revisado` con la fecha de hoy.
5. Ejecuta `npm run validar` y `npm run build`.
6. Resume los cambios en una lista corta.
