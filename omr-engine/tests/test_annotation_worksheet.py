from copy import deepcopy
from fractions import Fraction

import pytest

from palermo_omr.annotation_worksheet import (
    accepted_event_records,
    build_annotation_worksheet,
    validate_annotation_worksheet,
)


def sample_analysis():
    return {"pages": [{
        "page_number": 1,
        "staves": [{"lines_y": [10, 20, 30, 40, 50]}],
        "notehead_candidates": [
            {"bbox": [11, 21, 8, 5], "center_x": 15, "center_y": 23.5,
             "staff_index": 0, "diatonic_step_from_bottom": 2, "confidence": 0.9},
            {"bbox": [31, 21, 8, 5], "center_x": 35, "center_y": 23.5,
             "staff_index": 0, "diatonic_step_from_bottom": 2, "confidence": 0.8},
        ],
        "rhythm_candidates": [
            {"base_duration": "unknown", "confidence": 0.2},
            {"base_duration": "quarter", "confidence": 0.7},
        ],
        "hollow_notehead_candidates": [],
        "hollow_rhythm_candidates": [],
        "rest_shape_candidates": [
            {"bbox": [51, 22, 7, 12], "staff_index": 0,
             "rest_type_candidate": "vertical_rest_shape_candidate", "confidence": 0.4,
             "warning": "Unclassified rest candidate"},
        ],
    }]}


def build():
    return build_annotation_worksheet(
        sample_analysis(), score_id="sample-score",
        source_pdf_sha256="a" * 64, page_number=1,
        staff_indices=[0], system_label="system-1",
    )


def test_builds_stable_candidate_ids_and_preserves_unknowns():
    worksheet = build()
    assert worksheet["status"] == "draft"
    assert [item["candidate_id"] for item in worksheet["candidate_noteheads"]] == [
        "p1-filled_notehead-1", "p1-filled_notehead-2"
    ]
    assert worksheet["candidate_noteheads"][0]["rhythm_hypothesis"]["base_duration"] == "unknown"
    assert worksheet["event_annotations"] == []
    assert worksheet["candidate_symbols"][0]["candidate_id"] == "p1-rest_shape-1"


def test_json_round_trip_preserves_candidate_geometry_and_exact_fractions():
    import json
    worksheet = build()
    worksheet["candidate_noteheads"][0]["review_status"] = "accepted"
    worksheet["candidate_noteheads"][0]["decision"] = "accept"
    worksheet["event_annotations"] = [{
        "event_id": "event-1", "candidate_notehead_ids": ["p1-filled_notehead-1"],
        "staff_index": 0, "measure_index": 0, "event_type": "note",
        "onset_quarters": "1/3", "duration_quarters": "3/2",
        "pitches_midi": [68], "voice_id": "soprano",
        "review_status": "accepted",
    }]
    restored = json.loads(json.dumps(worksheet))
    validate_annotation_worksheet(restored)
    assert restored["candidate_noteheads"][0]["bbox"] == [11, 21, 8, 5]
    assert Fraction(restored["event_annotations"][0]["onset_quarters"]) == Fraction(1, 3)
    assert Fraction(restored["event_annotations"][0]["duration_quarters"]) == Fraction(3, 2)


def test_accepted_records_require_explicit_complete_human_decision():
    worksheet = build()
    assert accepted_event_records(worksheet) == []
    worksheet["candidate_noteheads"][0]["review_status"] = "accepted"
    worksheet["candidate_noteheads"][0]["decision"] = "accept"
    worksheet["event_annotations"] = [{
        "event_id": "event-1", "candidate_notehead_ids": ["p1-filled_notehead-1"],
        "staff_index": 0, "measure_index": 0, "event_type": "note",
        "onset_quarters": "1/3", "duration_quarters": "3/2",
        "pitches_midi": [68], "voice_id": "soprano",
        "review_status": "accepted",
    }]
    records = accepted_event_records(worksheet)
    assert records[0]["onset_quarters"] == "1/3"
    assert records[0]["duration_quarters"] == "3/2"


def test_rejects_missing_candidate_reference_and_duplicate_ids():
    worksheet = build()
    invalid = deepcopy(worksheet)
    invalid["event_annotations"] = [{
        "event_id": "event-1", "candidate_notehead_ids": ["does-not-exist"],
        "review_status": "pending",
    }]
    with pytest.raises(ValueError, match="cabezas candidatas inexistentes"):
        validate_annotation_worksheet(invalid)
    invalid = deepcopy(worksheet)
    invalid["candidate_noteheads"].append(deepcopy(invalid["candidate_noteheads"][0]))
    with pytest.raises(ValueError, match="candidate_id"):
        validate_annotation_worksheet(invalid)


def test_rejects_promotion_of_incomplete_event():
    worksheet = build()
    worksheet["candidate_noteheads"][0]["review_status"] = "accepted"
    worksheet["candidate_noteheads"][0]["decision"] = "accept"
    worksheet["event_annotations"] = [{
        "event_id": "event-1", "candidate_notehead_ids": ["p1-filled_notehead-1"],
        "staff_index": 0, "measure_index": None, "event_type": "note",
        "onset_quarters": None, "duration_quarters": None,
        "pitches_midi": None, "voice_id": None, "review_status": "accepted",
    }]
    with pytest.raises(ValueError):
        validate_annotation_worksheet(worksheet)


def test_rejects_draft_promotion_and_unknown_staff():
    worksheet = build()
    invalid = deepcopy(worksheet)
    invalid["review_status"] = "reviewed"
    with pytest.raises(ValueError, match="draft"):
        validate_annotation_worksheet(invalid)
    invalid = deepcopy(worksheet)
    invalid["candidate_noteheads"][0]["staff_index"] = 3
    with pytest.raises(ValueError, match="pentagramas"):
        validate_annotation_worksheet(invalid)


def test_rejects_invalid_fraction_and_zero_duration():
    worksheet = build()
    worksheet["candidate_noteheads"][0]["review_status"] = "accepted"
    worksheet["candidate_noteheads"][0]["decision"] = "accept"
    worksheet["event_annotations"] = [{
        "event_id": "event-1", "candidate_notehead_ids": ["p1-filled_notehead-1"],
        "staff_index": 0, "measure_index": 0, "event_type": "note",
        "onset_quarters": "1/0", "duration_quarters": "0",
        "pitches_midi": [68], "voice_id": "soprano", "review_status": "accepted",
    }]
    with pytest.raises(ValueError):
        validate_annotation_worksheet(worksheet)



def test_rejects_accepted_event_with_unreviewed_candidate():
    worksheet = build()
    worksheet["event_annotations"] = [{
        "event_id": "event-1", "candidate_notehead_ids": ["p1-filled_notehead-1"],
        "staff_index": 0, "measure_index": 0, "event_type": "note",
        "onset_quarters": "0", "duration_quarters": "1",
        "pitches_midi": [68], "voice_id": "soprano", "review_status": "accepted",
    }]
    with pytest.raises(ValueError, match="cabezas aceptadas"):
        validate_annotation_worksheet(worksheet)



def test_accepted_rest_uses_reviewed_rest_symbol_without_noteheads():
    worksheet = build()
    symbol = worksheet["candidate_symbols"][0]
    symbol["review_status"] = "accepted"
    symbol["decision"] = "accept"
    worksheet["event_annotations"] = [{
        "event_id": "rest-1", "candidate_notehead_ids": [],
        "candidate_symbol_ids": [symbol["candidate_id"]],
        "staff_index": 0, "measure_index": 0, "event_type": "rest",
        "onset_quarters": "1/2", "duration_quarters": "1",
        "pitches_midi": [], "voice_id": "soprano", "review_status": "accepted",
    }]
    records = accepted_event_records(worksheet)
    assert records[0]["event_type"] == "rest"
    assert records[0]["pitches_midi"] == []
