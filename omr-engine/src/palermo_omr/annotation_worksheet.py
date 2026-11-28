"""Hojas de anotación humana trazables para fragmentos de partituras.

Este módulo prepara candidatos geométricos para revisión. No interpreta
automáticamente alturas, compases, tiempos, duraciones ni voces.
"""
from __future__ import annotations

from fractions import Fraction
import re
from typing import Any, Mapping, Sequence

_SHA256 = re.compile(r"^[0-9a-f]{64}$")
_SCHEMA = "palermo.annotation-worksheet.v1"


def _positive_int(value: Any, field: str, *, allow_zero: bool = False) -> int:
    minimum = 0 if allow_zero else 1
    if not isinstance(value, int) or isinstance(value, bool) or value < minimum:
        raise ValueError(f"{field} debe ser un entero {'no negativo' if allow_zero else 'positivo'}")
    return value


def _fraction_string(value: Any, field: str, *, positive: bool = False) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{field} debe ser una fracción exacta en texto")
    try:
        parsed = Fraction(value)
    except (ValueError, ZeroDivisionError) as exc:
        raise ValueError(f"{field} debe ser una fracción válida") from exc
    if positive and parsed <= 0:
        raise ValueError(f"{field} debe ser mayor que cero")
    if not positive and parsed < 0:
        raise ValueError(f"{field} no puede ser negativo")
    return str(parsed)


def build_annotation_worksheet(
    analysis: Mapping[str, Any],
    *,
    score_id: str,
    source_pdf_sha256: str,
    page_number: int,
    staff_indices: Sequence[int],
    system_label: str,
) -> dict[str, Any]:
    """Crea una hoja draft para pentagramas elegidos explícitamente."""
    if not isinstance(analysis, Mapping) or not isinstance(analysis.get("pages"), list):
        raise ValueError("analysis debe contener pages")
    if not isinstance(score_id, str) or not score_id.strip():
        raise ValueError("score_id debe ser texto no vacío")
    if not isinstance(source_pdf_sha256, str) or not _SHA256.fullmatch(source_pdf_sha256):
        raise ValueError("source_pdf_sha256 debe ser SHA-256 hexadecimal")
    _positive_int(page_number, "page_number")
    if not isinstance(system_label, str) or not system_label.strip():
        raise ValueError("system_label debe ser texto no vacío")
    if not isinstance(staff_indices, Sequence) or isinstance(staff_indices, (str, bytes)) or not staff_indices:
        raise ValueError("staff_indices debe ser una lista no vacía")
    selected = list(staff_indices)
    if any(not isinstance(i, int) or isinstance(i, bool) or i < 0 for i in selected):
        raise ValueError("staff_indices debe contener índices no negativos")
    if len(set(selected)) != len(selected):
        raise ValueError("staff_indices no puede repetir índices")

    matches = [p for p in analysis["pages"] if isinstance(p, Mapping) and p.get("page_number") == page_number]
    if len(matches) != 1:
        raise ValueError("page_number debe identificar una única página del análisis")
    page = matches[0]
    staves = page.get("staves")
    if not isinstance(staves, list) or any(i >= len(staves) for i in selected):
        raise ValueError("Un staff_index no existe en la página seleccionada")

    candidates: list[dict[str, Any]] = []
    for family, head_key, rhythm_key in (
        ("filled_notehead", "notehead_candidates", "rhythm_candidates"),
        ("hollow_notehead", "hollow_notehead_candidates", "hollow_rhythm_candidates"),
    ):
        heads = page.get(head_key, [])
        rhythms = page.get(rhythm_key, [])
        if not isinstance(heads, list) or not isinstance(rhythms, list):
            raise ValueError(f"{head_key} y {rhythm_key} deben ser listas")
        if rhythms and len(rhythms) != len(heads):
            raise ValueError(f"{rhythm_key} debe alinearse con {head_key}")
        for index, head in enumerate(heads):
            if not isinstance(head, Mapping):
                raise ValueError("Cada cabeza candidata debe ser un objeto")
            staff_index = head.get("staff_index")
            if staff_index not in selected:
                continue
            bbox = head.get("bbox")
            if not isinstance(bbox, (list, tuple)) or len(bbox) != 4:
                raise ValueError("Cada candidato debe conservar bbox de cuatro valores")
            if any(not isinstance(v, (int, float)) or isinstance(v, bool) for v in bbox):
                raise ValueError("bbox debe contener coordenadas numéricas")
            candidates.append({
                "candidate_id": f"p{page_number}-{family}-{index + 1}",
                "family": family,
                "candidate_index": index,
                "staff_index": staff_index,
                "bbox": list(bbox),
                "center_x": head.get("center_x"),
                "center_y": head.get("center_y"),
                "diatonic_step_from_bottom": head.get("diatonic_step_from_bottom"),
                "visual_confidence_heuristic": head.get("confidence"),
                "rhythm_hypothesis": rhythms[index] if rhythms else None,
                "review_status": "pending",
                "decision": None,
                "reviewer_note": "",
            })
    candidates.sort(key=lambda item: (
        item["staff_index"], item["center_x"] if isinstance(item["center_x"], (int, float)) else 0,
        item["candidate_id"],
    ))
    symbols: list[dict[str, Any]] = []
    raw_rest_shapes = page.get("rest_shape_candidates", [])
    if not isinstance(raw_rest_shapes, list):
        raise ValueError("rest_shape_candidates debe ser una lista")
    for index, symbol in enumerate(raw_rest_shapes):
        if not isinstance(symbol, Mapping):
            raise ValueError("Cada símbolo candidato debe ser un objeto")
        staff_index = symbol.get("staff_index")
        if staff_index not in selected:
            continue
        bbox = symbol.get("bbox")
        if not isinstance(bbox, (list, tuple)) or len(bbox) != 4:
            raise ValueError("Cada símbolo debe conservar bbox de cuatro valores")
        symbols.append({
            "candidate_id": f"p{page_number}-rest_shape-{index + 1}",
            "family": "rest_shape",
            "candidate_index": index,
            "staff_index": staff_index,
            "bbox": list(bbox),
            "symbol_type_hypothesis": symbol.get("rest_type_candidate", "unclassified"),
            "visual_confidence_heuristic": symbol.get("confidence"),
            "warning": symbol.get("warning", "Símbolo sin confirmar"),
            "review_status": "pending",
            "decision": None,
        })
    worksheet = {
        "schema": _SCHEMA,
        "status": "draft",
        "review_status": "draft",
        "score_id": score_id,
        "source_pdf_sha256": source_pdf_sha256,
        "page_count": len(analysis["pages"]),
        "scope": {
            "page_number": page_number,
            "system_label": system_label,
            "staff_indices": selected,
        },
        "candidate_noteheads": candidates,
        "candidate_symbols": symbols,
        "event_annotations": [],
        "warning": (
            "Candidatos geométricos únicamente. No son eventos musicales ni "
            "ground truth. Altura, compás, onset, duración y voz requieren "
            "revisión humana explícita."
        ),
    }
    validate_annotation_worksheet(worksheet)
    return worksheet


def validate_annotation_worksheet(worksheet: Mapping[str, Any]) -> None:
    """Valida referencias e incertidumbre sin promover el borrador."""
    if not isinstance(worksheet, Mapping) or worksheet.get("schema") != _SCHEMA:
        raise ValueError("schema de hoja de anotación no reconocido")
    if worksheet.get("status") != "draft" or worksheet.get("review_status") != "draft":
        raise ValueError("La hoja debe permanecer en estado draft")
    if not isinstance(worksheet.get("score_id"), str) or not worksheet["score_id"].strip():
        raise ValueError("score_id inválido")
    if not isinstance(worksheet.get("source_pdf_sha256"), str) or not _SHA256.fullmatch(worksheet["source_pdf_sha256"]):
        raise ValueError("source_pdf_sha256 inválido")
    page_count = _positive_int(worksheet.get("page_count"), "page_count")
    scope = worksheet.get("scope")
    if not isinstance(scope, Mapping):
        raise ValueError("scope debe ser un objeto")
    page_number = _positive_int(scope.get("page_number"), "scope.page_number")
    if page_number > page_count:
        raise ValueError("scope.page_number fuera del PDF")
    staff_indices = scope.get("staff_indices")
    if not isinstance(staff_indices, list) or not staff_indices:
        raise ValueError("scope.staff_indices debe ser una lista no vacía")
    if any(not isinstance(i, int) or isinstance(i, bool) or i < 0 for i in staff_indices):
        raise ValueError("scope.staff_indices inválido")
    if len(set(staff_indices)) != len(staff_indices):
        raise ValueError("scope.staff_indices duplicado")

    candidates = worksheet.get("candidate_noteheads")
    if not isinstance(candidates, list):
        raise ValueError("candidate_noteheads debe ser una lista")
    candidate_ids: set[str] = set()
    candidate_by_id: dict[str, Mapping[str, Any]] = {}
    for item in candidates:
        if not isinstance(item, Mapping):
            raise ValueError("Cada candidato debe ser un objeto")
        candidate_id = item.get("candidate_id")
        if not isinstance(candidate_id, str) or not candidate_id.strip() or candidate_id in candidate_ids:
            raise ValueError("candidate_id debe ser único y no vacío")
        candidate_ids.add(candidate_id)
        candidate_by_id[candidate_id] = item
        candidate_staff = item.get("staff_index")
        if not isinstance(candidate_staff, int) or isinstance(candidate_staff, bool) or candidate_staff not in staff_indices:
            raise ValueError("Candidato fuera de los pentagramas seleccionados")
        candidate_status = item.get("review_status")
        candidate_decision = item.get("decision")
        if candidate_status not in {"pending", "accepted", "rejected", "needs_revision"}:
            raise ValueError("review_status de candidato inválido")
        expected_decision = {
            "pending": None, "accepted": "accept",
            "rejected": "reject", "needs_revision": "revise",
        }[candidate_status]
        if candidate_decision != expected_decision:
            raise ValueError("decision y review_status de candidato no coinciden")

    symbols = worksheet.get("candidate_symbols", [])
    if not isinstance(symbols, list):
        raise ValueError("candidate_symbols debe ser una lista")
    symbol_ids: set[str] = set()
    symbol_by_id: dict[str, Mapping[str, Any]] = {}
    for symbol in symbols:
        if not isinstance(symbol, Mapping):
            raise ValueError("Cada símbolo candidato debe ser un objeto")
        symbol_id = symbol.get("candidate_id")
        if not isinstance(symbol_id, str) or not symbol_id.strip() or symbol_id in symbol_ids:
            raise ValueError("candidate_id de símbolo debe ser único y no vacío")
        symbol_ids.add(symbol_id)
        symbol_by_id[symbol_id] = symbol
        symbol_staff = symbol.get("staff_index")
        if not isinstance(symbol_staff, int) or isinstance(symbol_staff, bool) or symbol_staff not in staff_indices:
            raise ValueError("Símbolo fuera de los pentagramas seleccionados")
        symbol_status = symbol.get("review_status")
        symbol_decision = symbol.get("decision")
        expected = {"pending": None, "accepted": "accept", "rejected": "reject", "needs_revision": "revise"}
        if symbol_status not in expected or symbol_decision != expected[symbol_status]:
            raise ValueError("decision y review_status de símbolo no coinciden")

    events = worksheet.get("event_annotations")
    if not isinstance(events, list):
        raise ValueError("event_annotations debe ser una lista")
    event_ids: set[str] = set()
    for event in events:
        if not isinstance(event, Mapping):
            raise ValueError("Cada anotación de evento debe ser un objeto")
        event_id = event.get("event_id")
        if not isinstance(event_id, str) or not event_id.strip() or event_id in event_ids:
            raise ValueError("event_id debe ser único y no vacío")
        event_ids.add(event_id)
        refs = event.get("candidate_notehead_ids", [])
        symbol_refs = event.get("candidate_symbol_ids", [])
        if not isinstance(refs, list) or any(ref not in candidate_ids for ref in refs):
            raise ValueError("Un evento referencia cabezas candidatas inexistentes")
        if not isinstance(symbol_refs, list) or any(ref not in symbol_ids for ref in symbol_refs):
            raise ValueError("Un evento referencia símbolos candidatos inexistentes")
        if event.get("review_status", "pending") not in {"pending", "accepted", "rejected", "needs_revision"}:
            raise ValueError("review_status de evento inválido")
        if event.get("review_status") == "accepted":
            staff_index = event.get("staff_index")
            if not isinstance(staff_index, int) or isinstance(staff_index, bool) or staff_index not in staff_indices:
                raise ValueError("Un evento aceptado requiere staff_index seleccionado")
            event_type = event.get("event_type")
            if event_type == "note":
                if not refs or symbol_refs:
                    raise ValueError("Una nota aceptada requiere cabezas y no símbolos de silencio")
                if any(candidate_by_id[ref].get("staff_index") != staff_index
                       or candidate_by_id[ref].get("review_status") != "accepted"
                       or candidate_by_id[ref].get("decision") != "accept" for ref in refs):
                    raise ValueError("Una nota aceptada requiere cabezas aceptadas del mismo pentagrama")
            elif event_type == "rest":
                if refs or not symbol_refs:
                    raise ValueError("Un silencio aceptado requiere símbolos y no cabezas de nota")
                if any(symbol_by_id[ref].get("staff_index") != staff_index
                       or symbol_by_id[ref].get("review_status") != "accepted"
                       or symbol_by_id[ref].get("decision") != "accept" for ref in symbol_refs):
                    raise ValueError("Un silencio aceptado requiere símbolos aceptados del mismo pentagrama")
            else:
                raise ValueError("Un evento aceptado requiere event_type note o rest")
            _positive_int(event.get("measure_index"), "measure_index", allow_zero=True)
            _fraction_string(event.get("onset_quarters"), "onset_quarters")
            _fraction_string(event.get("duration_quarters"), "duration_quarters", positive=True)
            voice = event.get("voice_id")
            if not isinstance(voice, str) or not voice.strip():
                raise ValueError("Un evento aceptado requiere voice_id")
            pitches = event.get("pitches_midi")
            if event["event_type"] == "note":
                if not isinstance(pitches, list) or not pitches:
                    raise ValueError("Una nota aceptada requiere pitches_midi")
                if any(not isinstance(p, int) or isinstance(p, bool) or p < 0 for p in pitches):
                    raise ValueError("pitches_midi contiene una altura inválida")
            elif pitches != []:
                raise ValueError("Un silencio aceptado debe tener pitches_midi vacío")


def accepted_event_records(worksheet: Mapping[str, Any]) -> list[dict[str, Any]]:
    """Devuelve registros ScoreEvent solo para decisiones humanas completas."""
    validate_annotation_worksheet(worksheet)
    records = []
    for event in worksheet["event_annotations"]:
        if event.get("review_status") != "accepted":
            continue
        records.append({
            "event_id": event["event_id"],
            "page_number": worksheet["scope"]["page_number"],
            "staff_index": event["staff_index"],
            "measure_index": event["measure_index"],
            "onset_quarters": _fraction_string(event["onset_quarters"], "onset_quarters"),
            "event_type": event["event_type"],
            "pitches_midi": list(event["pitches_midi"]),
            "duration_quarters": _fraction_string(event["duration_quarters"], "duration_quarters", positive=True),
            "voice_id": event["voice_id"],
        })
    return records
