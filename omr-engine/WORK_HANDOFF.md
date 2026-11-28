# Palermo OMR — relevo operativo vigente

## Estado verificado al cierre del turno

- Repositorio: `tuaatest-lgtm/repertorios`.
- Rama de este turno: `work/annotation-worksheet-20261128`.
- PR: [#34 — hojas de anotación humana por fragmento](https://github.com/tuaatest-lgtm/repertorios/pull/34), abierto, draft, sin merge ni despliegue.
- Rama base del PR: `work/embedded-pdf-clef-candidates-20261128`.
- SHA base verificado: `30d73ed1c805f7ad780e8c432eb37956cb7d903f` (HEAD de PR #33).
- Commit de implementación validado antes de este relevo: `56f137d66433c61d8a73da890b76dd0fe2120254`.
- CI final de implementación: [run 46194133235](https://github.com/tuaatest-lgtm/repertorios/actions/runs/46194133235), `completed/success`: **723 pruebas Python aprobadas**; también pasaron browser API client, Web Audio, lookahead scheduler, score visual cursor, viewport transform, audio-driven playback session y browser playback factory.
- CI previo verde de la primera versión: [run 46193986130](https://github.com/tuaatest-lgtm/repertorios/actions/runs/46193986130), 722 pruebas. Una ejecución intermedia detectó una expectativa de error incorrecta; se corrigió y el run final quedó verde.
- La rama de desarrollo histórica `feature/omr-propio-palermo` se verificó en `9408a82b44608f1cbf2bfc08b62f7777ebd7d2f6`; no se modificó. El trabajo reciente sigue en PRs aislados y no se ha fusionado.
- `main`, `index.html` productivo y Sonoro no fueron modificados.

## Trabajo completado

1. Se añadió `omr-engine/src/palermo_omr/annotation_worksheet.py`:
   - Construye hojas `draft` desde `analysis.json` para página y pentagramas seleccionados explícitamente.
   - Conserva IDs de candidato, familia, página, pentagrama, cajas, coordenadas, confianza heurística y evidencia rítmica sin resolver.
   - Incluye símbolos candidatos de silencio por separado.
   - Acepta acordes como varios IDs de cabeza enlazados a un evento.
   - Solo exporta eventos aceptados si las cabezas o símbolos fuente también fueron aceptados explícitamente y comparten pentagrama.
   - Exige compás, onset y duración como fracciones exactas, tipo, voz y alturas cuando es nota. Un silencio aceptado debe llevar alturas vacías.
   - Nunca cambia automáticamente el estado global de la hoja a `reviewed`.
2. Se añadió el comando:
   `palermo-omr-dataset prepare-worksheet analysis.json --pdf score.pdf --score-id ID --page-number 1 --staff-indices 0,1 --system-label "Sistema 1" --output worksheet.draft.json`.
   Verifica la existencia del PDF, calcula SHA-256 y comprueba el número de páginas antes de escribir.
3. Se añadieron pruebas de IDs, round-trip JSON, geometría, fracciones exactas, referencias rotas, estados aceptados/rechazados, bloqueo de eventos incompletos, exportación de notas y silencios, hash PDF y alcance de páginas.
4. Se añadió `omr-engine/examples/annotation-drafts/clamare-p1-system-1.draft.json`, extracto pequeño de candidatos reales, marcado explícitamente como draft y no como ground truth.
5. Se documentó el flujo en `omr-engine/docs/annotation-worksheet.md` y el README.

## Evidencia del fragmento real

- PDF: `Clamaré a Dios - Coro.pdf`.
- SHA-256 verificado: `bbf62fa7b3be45585e3d77a7d0b3fe57ab4701ff17c8e821f14dbdc88f64f74c`.
- 3 páginas.
- Unidad elegida: página 1, primer sistema, pentagramas seleccionados explícitamente 0 y 1.
- En el `analysis.json` existente: 34 cabezas rellenas candidatas en el pentagrama 0 y 1 en el pentagrama 1. Los candidatos de silencio suman 2 en el pentagrama 0 y 5 en el pentagrama 1.
- La asimetría de detección se conserva; no se inventan cabezas ausentes. Estos conteos describen candidatos, no aciertos ni recall.
- El fixture incluido conserva tres filas representativas (IDs 1, 2 y 35); el comando genera la hoja completa desde el análisis real. El CLI fue probado con análisis/PDF sintéticos en CI; no se afirma que el comando completo haya sido ejecutado sobre el PDF real en este turno.
- Ningún evento musical de este fragmento ha sido aprobado por una persona. No hay ground truth ni métrica real de altura, ritmo o voz derivada de esta hoja.

## Porcentaje de avance

- **Avance funcional global antes del turno: 36 %.**
- **Avance funcional global después del turno: 36 %.**
- Se mantiene la línea base corregida de `omr-engine/docs/project-progress.md`. Este turno añadió infraestructura de anotación, pero todavía no produjo anotaciones humanas aprobadas ni midió precisión musical real; por tanto no justifica aumentar el porcentaje global.
- El 36 % es madurez funcional estimada, no exactitud de transcripción. El 90 % reportado anteriormente no está sustentado por la rúbrica vigente.

## Riesgos y límites pendientes

- La hoja es un intercambio JSON/CLI, no una interfaz visual interactiva.
- El fixture es un extracto compacto; no contiene las 35 cabezas ni los 7 símbolos de silencio detectados para ambos pentagramas.
- La asociación de claves, armadura, altura, alteraciones, compás, onset, duración y voz requiere anotación humana.
- Los candidatos rítmicos y de silencio son hipótesis geométricas.
- No se ha probado todavía una transcripción musical real completa ni la precisión del OMR en un corpus anotado.
- El PR #34 está apilado sobre PR #33. No fusionar ni desplegar sin autorización expresa.

## Siguiente tarea única y acotada

**Completar la primera anotación humana de referencia del sistema 1 de la página 1 de «Clamaré a Dios - Coro».**

Instrucciones:
1. Generar la hoja completa usando el comando `prepare-worksheet` con el PDF original, `analysis.json`, `--page-number 1` y `--staff-indices 0,1`.
2. Contrastar cada cabeza y símbolo de silencio con el PDF original y sus overlays. Registrar las decisiones de candidatos; no asumir que un candidato es correcto por su confianza.
3. Crear eventos de nota, acordes y silencios con compás, onset, duración exacta y voz solo cuando puedan verificarse. Dejar el resto pendiente.
4. Revisar la hoja completa y generar el archivo de eventos aceptados. Importarlo al manifiesto del corpus como `draft`; no marcarlo `reviewed` hasta confirmación explícita del anotador humano.
5. Cuando la unidad esté completamente revisada, medir la predicción del motor contra esa referencia y reportar detección, alturas, duración y voz por separado.

Criterios de aceptación: IDs y referencias íntegros; acordes y silencios conservados; fracciones exactas; cero valores musicales inferidos; ninguna aprobación automática; PDF identificado por su SHA-256.

## Áreas protegidas

No modificar `main`, `index.html` productivo ni Sonoro. No fusionar PRs, desplegar ni integrar el reproductor. Continuar desde el HEAD verificado de PR #34 y actualizar este relevo al finalizar el siguiente turno.
