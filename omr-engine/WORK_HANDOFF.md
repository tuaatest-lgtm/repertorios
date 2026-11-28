# Palermo OMR — relevo operativo vigente

## Estado verificado

- PR #34: hojas de anotación draft por fragmento, abierto y sin merge.
- Nueva rama: `work/worksheet-manifest-bridge-20261128`, PR #35 https://github.com/tuaatest-lgtm/repertorios/pull/35, abierta draft, no mergeada, mergeable. Apilada sobre HEAD de PR #34 `39fc7988c272ff2108d6c56f7e1729340a9d858d`. HEAD final `a12e7e0d7122b55fe55ae9625acd95e3aa6ad358`.
- CI final: run 46194698449 completed/success; 725 pruebas Python aprobadas y comprobaciones de navegador/audio aprobadas: https://github.com/tuaatest-lgtm/repertorios/actions/runs/46194698449.
- Objetivo de esta rama: importar eventos aceptados desde una hoja a un manifiesto del corpus, validando identidad del PDF y manteniendo el estado draft.
- No tocar `main`, `index.html` productivo ni Sonoro. No fusionar ni desplegar.

## Cambio de esta rama

- Nueva función `import_annotation_worksheet` en `annotation_cli.py`.
- Nuevo comando:
  `palermo-omr-dataset import-worksheet dataset.json --score-id SCORE --worksheet worksheet.json`.
- Solo importa eventos completos aceptados, cuyas cabezas o símbolos fuente también estén aceptados.
- Verifica `score_id`, SHA-256 del PDF y cantidad de páginas.
- Rechaza importaciones a partituras revisadas o que ya contienen eventos.
- Mantiene el manifiesto en `draft`; la importación no es una aprobación humana.
- Pruebas añadidas para importación correcta, fracciones, seguridad draft y discrepancia de SHA-256.

## Evidencia de «Clamaré a Dios»

- PDF original: SHA-256 `bbf62fa7b3be45585e3d77a7d0b3fe57ab4701ff17c8e821f14dbdc88f64f74c`, 3 páginas.
- La inspección visual del primer sistema de página 1 confirma que es una introducción; la primera frase vocal empieza en el segundo sistema, staff indices 2 y 3.
- Segundo sistema: 25 cabezas rellenas candidatas por pentagrama; 4 símbolos de silencio en staff 2 y 14 en staff 3. Candidatos, no verdad de referencia.
- La anotación musical humana sigue pendiente.

## Porcentaje

- Antes: 36% global funcional.
- Después de este puente de importación: 36%. No se suma progreso por infraestructura sin referencia musical revisada.

## Siguiente tarea

Preparar la hoja completa del segundo sistema de página 1, pentagramas 2 y 3, y revisar las cabezas, silencios, claves, armadura, compases, alturas, duraciones y voces contra el PDF. Solo tras revisión humana se debe importar y aprobar el fragmento para evaluación cuantitativa.

No inventar ground truth ni aumentar el porcentaje por pruebas sintéticas.
