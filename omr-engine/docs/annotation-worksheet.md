# Hoja de anotación humana por fragmento

El módulo `palermo_omr.annotation_worksheet` prepara una hoja de trabajo para
un fragmento elegido explícitamente por página y pentagramas. Conserva IDs
estables, geometría original y la hipótesis rítmica asociada a cada cabeza.
No convierte candidatos en eventos musicales.

## Generación

```bash
palermo-omr-dataset prepare-worksheet omr-output/analysis.json \
  --pdf "Clamaré a Dios - Coro.pdf" --score-id clamare-dios-coro \
  --page-number 1 --staff-indices 0,1 --system-label "Sistema 1" \
  --output review/clamare-p1-system-1.draft.json
```

El CLI verifica que el PDF exista, calcula su SHA-256 y comprueba que el
número de páginas coincida con analysis.json antes de crear la hoja.

La función `build_annotation_worksheet(analysis, ...)` recibe el JSON de
análisis, el SHA-256 real del PDF, la página, los índices de pentagrama
elegidos por el revisor y una etiqueta de sistema. La selección de pentagramas
es explícita: el motor no presupone que la proximidad vertical identifique
partes, piano o coro.

La hoja inicia con `status=draft`, `review_status=draft` y una lista vacía
`event_annotations`. El revisor crea eventos manualmente, puede agrupar
varias cabezas en un acorde, o registrar silencios. Los campos musicales
desconocidos permanecen nulos. Los tiempos se escriben como fracciones
exactas, por ejemplo `1/3` y `3/2`.

## Exportación de eventos

`accepted_event_records` solo devuelve eventos cuya decisión humana esté
marcada `accepted` y que tengan compás, onset, duración, tipo, altura cuando
corresponde y voz. El resultado usa el esquema de `ScoreEvent` y puede
incorporarse con `palermo-omr-dataset import-events`. Esto no aprueba la
partitura: la aprobación del manifiesto sigue requiriendo el comando separado
`review` con confirmación humana explícita.

La validación rechaza IDs duplicados, referencias a candidatos inexistentes,
fracciones inválidas, duraciones no positivas y la promoción de eventos
incompletos. Una hoja nunca cambia automáticamente a `reviewed`.

## Fragmento real de «Clamaré a Dios - Coro»

El fixture `examples/annotation-drafts/clamare-p1-system-1.draft.json`
corresponde a la página 1, primer sistema, pentagramas 0 y 1 del PDF con SHA-256
`bbf62fa7b3be45585e3d77a7d0b3fe57ab4701ff17c8e821f14dbdc88f64f74c`.
El análisis original contiene 34 cabezas rellenas candidatas en el pentagrama
0 y solo 1 en el pentagrama 1. El fixture conserva tres filas de ejemplo
(IDs 1, 2 y 35) para mantenerlo compacto; la función de generación produce
las 35 filas completas a partir del analysis.json. Esa diferencia de
cobertura se conserva como evidencia y no se completa por intuición. Todas
las decisiones siguen pendientes y el fixture no es ground truth.


## Importación segura al manifiesto

Después de revisar candidatos y completar eventos, se importan únicamente los
eventos marcados como `accepted` y con todas sus fuentes aceptadas:

```bash
palermo-omr-dataset import-worksheet dataset.json \
  --score-id clamare-dios-coro --worksheet review/system-2.draft.json
```

La importación exige que coincidan `score_id`, SHA-256 del PDF y número de
páginas. La partitura permanece en `draft`; importar no equivale a aprobarla.
Solo `review --confirm-human-review` puede marcarla como revisada, después
de la comprobación humana correspondiente.
