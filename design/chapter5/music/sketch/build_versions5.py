#!/usr/bin/env python3
"""
Builds out5/versions5.json for Chapter 5 (Ebb — Sunniva Krall's dance, Round One),
defining Versions U, V, and W across all five forms:
  - certain : stage (45 pulses, 5 nines of 5+4, open breath-in ending)
  - loop    : learning rounds (45 pulses looping 45->1 cleanly; Nine 1 loops 9->1)
  - hum     : corridor hum (2 nines = 18 pulses, WRONG WAY ROUND: 4 tone / 5 breath,
              stopping abruptly in the middle of the second phrase)
  - held    : lying down (1 nine = 9 pulses looping, voice alone, very low)
  - remade  : stage variation (45 pulses, NEW tune of its own as full as restored,
              two voices one pulse apart, nines 2 and 5 at 2/3 speed = 21.6 s)

Run from inside out5/:
    python3 build_versions5.py
"""

import json
import os
import sys

sys.dont_write_bytecode = True

HERE = os.path.dirname(os.path.abspath(__file__))

CHORDS_DEF = {
    "Am9": ["A", "B", "C", "E", "G"],
    "Fmaj7": ["F", "A", "C", "E"],
    "D6/9": ["D", "E", "F#", "A", "B"],
    "G6/9": ["G", "A", "B", "D", "E"],
}

PC = {
    "C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3, "E": 4, "F": 5,
    "F#": 6, "Gb": 6, "G": 7, "G#": 8, "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11,
}


def note_pc(n):
    return PC[n[:-1]]


def make_note(inst, pulse, length, note, loudness, keep, **extra):
    d = {
        "instrument": inst,
        "pulse": pulse,
        "length": length,
        "note": note,
        "loudness": round(loudness, 3),
        "keep": round(keep, 3),
    }
    d.update(extra)
    return d


def std_breath_cycles(who="berit"):
    return [
        {"way": "out", "pulse": 1 + 9 * k, "length": 5, "who": who}
        for k in range(5)
    ] + [
        {"way": "in", "pulse": 6 + 9 * k, "length": 4, "who": who}
        for k in range(5)
    ]


def sorted_breaths(who="berit"):
    out = []
    for k in range(5):
        out.append({"way": "out", "pulse": 1 + 9 * k, "length": 5, "who": who})
        out.append({"way": "in", "pulse": 6 + 9 * k, "length": 4, "who": who})
    return out


# =============================================================================
# VERSION U — "Three Against Nine" (Voice A3-E4 + Pit Lever Harp + Plucked Cello)
# =============================================================================
def build_U():
    chords = (
        ["Am9"] * 9
        + ["Fmaj7"] * 9
        + ["D6/9"] * 9
        + ["G6/9"] * 9
        + ["Am9"] * 5
        + ["G6/9"] * 4
    )

    # Voice (3+2 repeating cell, mid-low A3-E4)
    def voice_certain():
        return [
            make_note("voice", 1, 3, "E4", 0.96, 1.15),
            make_note("voice", 4, 2, "C4", 0.88, 1.05),
            make_note("voice", 10, 3, "C4", 0.94, 1.15),
            make_note("voice", 13, 2, "A3", 0.88, 1.05),
            make_note("voice", 19, 3, "D4", 0.95, 1.15),
            make_note("voice", 22, 2, "A3", 0.88, 1.05),
            make_note("voice", 28, 3, "B3", 0.94, 1.15),
            make_note("voice", 31, 2, "D4", 0.90, 1.05),
        ]

    # Harp (strict 3-pulse cell across all 45 pulses: 3 against 9)
    def harp_notes(inversion=0, stage=True):
        cells = {
            "Am9_1": ["A3", "E4", "C4"] if inversion == 0 else ["C4", "A3", "E4"],
            "Fmaj7": ["F3", "C4", "A3"] if inversion == 0 else ["A3", "F3", "C4"],
            "D6/9": ["D3", "A3", "F#3"] if inversion == 0 else ["A3", "D3", "F#3"],
            "G6/9": ["G3", "D4", "B3"] if inversion == 0 else ["D4", "G3", "B3"],
            "Am9_5": ["A3", "E4", "A4"],
            "G6/9_5": ["G3", "D4", "B3"],
        }
        out = []
        for p in range(1, 46):
            idx = (p - 1) % 3
            if p <= 9:
                nt = cells["Am9_1"][idx]
            elif p <= 18:
                nt = cells["Fmaj7"][idx]
            elif p <= 27:
                nt = cells["D6/9"][idx]
            elif p <= 36:
                nt = cells["G6/9"][idx]
            elif p <= 41:
                nt = cells["Am9_5"][idx]
            else:
                nt = cells["G6/9_5"][idx]
            # Subtle pulse-1 weight inside each 3-pulse harp cell; gentler in fifth nine
            vel = (0.86 if idx == 0 else (0.76 if idx == 1 else 0.72))
            if 37 <= p <= 41:
                vel *= 0.84
            keep = 0.88 if idx == 0 else (0.56 if idx == 1 else 0.34)
            damped = not (stage and p == 45)
            out.append(make_note("harp", p, 1, nt, vel, keep, damped=damped))
        return out

    # Plucked Cello (from Chapter 4 T): 4-pulse rising breath-in figure on 6-9, 15-18, 24-27, 33-36, 42-45
    # Ends each breath-in on the chord's upper colour (G, E, B, E) with ZERO clash against harp!
    def cello_in(stage=True):
        groups = [
            (6, ["A2", "C3", "E3", "G3"]),
            (15, ["F2", "A2", "C3", "E3"]),
            (24, ["D2", "F#2", "A2", "B2"]),
            (33, ["G2", "B2", "D3", "E3"]),
            (42, ["G2", "B2", "D3", "E3"]),
        ]
        out = []
        for start_p, seq in groups:
            for k, nt in enumerate(seq):
                p = start_p + k
                vel = 0.74 + 0.05 * k
                keep = 0.72 if k == 0 else (0.50 if k < 3 else 0.64)
                damped = not (stage and p == 45)
                out.append(make_note("pizz_cello", p, 1, nt, vel, keep, damped=damped))
        return out

    # Remade: brand-new rising two-voice canon one pulse apart (Sunniva + Berit)
    def remade_voices():
        return [
            # Voice 1 (Sunniva: 2+3 rising inside each 5-pulse exhale)
            make_note("voice1", 1, 2, "A3", 0.94, 1.15),
            make_note("voice1", 3, 3, "C4", 0.92, 1.10),
            make_note("voice1", 10, 2, "A3", 0.94, 1.15),
            make_note("voice1", 12, 3, "C4", 0.92, 1.10),
            make_note("voice1", 19, 2, "F#3", 0.94, 1.15),
            make_note("voice1", 21, 3, "A3", 0.92, 1.10),
            make_note("voice1", 28, 2, "G3", 0.94, 1.15),
            make_note("voice1", 30, 3, "B3", 0.92, 1.10),
            # Voice 2 (Berit: 1 pulse behind on 2, 11, 20, 29; 2+2 finishing together by 6, 15, 24, 33)
            make_note("voice2", 2, 2, "C4", 0.88, 1.00),
            make_note("voice2", 4, 2, "E4", 0.86, 0.95),
            make_note("voice2", 11, 2, "F3", 0.88, 1.00),
            make_note("voice2", 13, 2, "A3", 0.86, 0.95),
            make_note("voice2", 20, 2, "A3", 0.88, 1.00),
            make_note("voice2", 22, 2, "D4", 0.86, 0.95),
            make_note("voice2", 29, 2, "B3", 0.88, 1.00),
            make_note("voice2", 31, 2, "D4", 0.86, 0.95),
        ]

    return {
        "name": "Three Against Nine",
        "lead_instrument": "voice",
        "companion_instruments": ["harp", "pizz_cello"],
        "voice_range": "A3-E4",
        "pattern_summary": "3-pulse lever harp continuously against 9-pulse breath (15 cells = 45 pulses); 3+2 voice cell; 4-pulse rising plucked cello on every breath in.",
        "chords_by_pulse": chords,
        "forms": {
            "certain": {
                "description": "Stage restored: 45 pulses (5 nines), breath in the room, fifth nine thinned to bare harp fifths (37-41) then open G6/9 breath-in lift (42-45, ringing open on pulse 45).",
                "pulses": 45,
                "stage_ending": True,
                "breath_cycles": sorted_breaths("berit"),
                "notes": voice_certain() + harp_notes(0, stage=True) + cello_in(stage=True),
            },
            "loop": {
                "description": "Learning rounds: 45 pulses looping seamlessly 45->1 (G6/9 -> Am9); Nine 1 (1-9) also loops cleanly 9->1 (cello G3 + harp C4 -> voice E4 + harp A3).",
                "pulses": 45,
                "single_nine_pulses": 9,
                "stage_ending": False,
                "breath_cycles": sorted_breaths("berit"),
                "notes": voice_certain() + harp_notes(0, stage=False) + cello_in(stage=False),
            },
            "hum": {
                "description": "Corridor hum (wrong way round): tone lasts 4 pulses (1-4, 10-12), breath lasts 5 pulses (5-9), stopping abruptly in the middle of the second phrase after pulse 12.",
                "pulses": 18,
                "stage_ending": False,
                "stop_after_pulse": 12,
                "breath_cycles": [
                    {"way": "in", "pulse": 5, "length": 5, "who": "sunniva"},
                ],
                "notes": [
                    make_note("voice", 1, 2, "E4", 0.74, 1.15),
                    make_note("voice", 3, 2, "C4", 0.68, 1.05),
                    make_note("voice", 10, 2, "C4", 0.72, 1.15),
                    make_note("voice", 12, 1, "A3", 0.66, 1.05),
                ],
            },
            "held": {
                "description": "Lying down (ebb-held): voice alone, very low (A3->E3), one nine looping calmly.",
                "pulses": 9,
                "stage_ending": False,
                "breath_cycles": [
                    {"way": "out", "pulse": 1, "length": 5, "who": "sunniva"},
                    {"way": "in", "pulse": 6, "length": 4, "who": "sunniva"},
                ],
                "notes": [
                    make_note("voice", 1, 3, "A3", 0.80, 1.15, low_held=True),
                    make_note("voice", 4, 2, "E3", 0.74, 1.05, low_held=True),
                ],
            },
            "remade": {
                "description": "Stage remade (21.6 s): new ascending two-voice canon one pulse apart (Sunniva on 1,10,19,28; Berit on 2,11,20,29), re-inverted 3-pulse harp, plucked cello on breaths in, nines 2 and 5 at 2/3 speed.",
                "pulses": 45,
                "stage_ending": True,
                "tempo_map": [[1, 1.0], [10, 2.0 / 3.0], [19, 1.0], [37, 2.0 / 3.0]],
                "breath_cycles": sorted_breaths("berit"),
                "notes": remade_voices() + harp_notes(1, stage=True) + cello_in(stage=True),
            },
        },
    }


# =============================================================================
# VERSION V — "Five Against Nine" (Voice G3-C4 + Soft Low Marimba + Alto Flute)
# =============================================================================
def build_V():
    # All five nines follow Am9 | Fmaj7 | D6/9 | G6/9 | Am9 (open on 5th E4 at pulse 45)
    chords = (
        ["Am9"] * 9
        + ["Fmaj7"] * 9
        + ["D6/9"] * 9
        + ["G6/9"] * 9
        + ["Am9"] * 9
    )

    # Voice (unbroken 5-pulse flat breath tones, warm low contralto G3-C4)
    def voice_certain():
        return [
            make_note("voice", 1, 5, "C4", 0.96, 1.15),
            make_note("voice", 10, 5, "A3", 0.95, 1.15),
            make_note("voice", 19, 5, "A3", 0.95, 1.15),
            make_note("voice", 28, 5, "G3", 0.94, 1.15),
        ]

    # Soft Low Marimba: strict 5-pulse cell [low, high, mid, low, mid] across ALL 45 pulses
    # LCM(5, 9) = 45 -> beat 1 walks forward +1 pulse per nine and locks back at pulse 1!
    def marimba_notes(variant=0):
        # variant 0: [low, high, mid, low, mid]; variant 1 (remade): [low, mid, high, low, high]
        maps = {
            "Am9_1": ("A2", "E3", "C3"),
            "Fmaj7": ("C3", "A3", "F3"),
            "D6/9": ("D3", "A3", "F#3"),
            "G6/9": ("G2", "D3", "B2"),
            "Am9_5": ("A2", "A3", "E3"),
        }
        out = []
        for p in range(1, 46):
            pos = (p - 1) % 5  # 0,1,2,3,4
            if p <= 9:
                lo, hi, md = maps["Am9_1"]
            elif p <= 18:
                lo, hi, md = maps["Fmaj7"]
            elif p <= 27:
                lo, hi, md = maps["D6/9"]
            elif p <= 36:
                lo, hi, md = maps["G6/9"]
            else:
                lo, hi, md = maps["Am9_5"]
            if variant == 0:
                seq = [lo, hi, md, lo, md]
            else:
                seq = [lo, md, hi, lo, hi]
            nt = seq[pos]
            vel = 0.86 if pos == 0 else (0.74 if pos == 3 else 0.78)
            if p >= 37:
                vel *= 0.86
            keep = 0.92 if pos == 0 else (0.68 if pos in (2, 3) else 0.36)
            out.append(make_note("marimba", p, 1, nt, vel, keep))
        return out

    # Wooden Pit Alto Flute: breathy rising 1+1+2 inhalation figure on 6-9, 15-18, 24-27, 33-36, 42-45
    def flute_in(variant=0):
        if variant == 0:
            phrases = [
                (6, [(0, 1, "A3"), (1, 1, "C4"), (2, 2, "E4")]),
                (15, [(0, 1, "A3"), (1, 1, "C4"), (2, 2, "F4")]),
                (24, [(0, 1, "A3"), (1, 1, "D4"), (2, 2, "F#4")]),
                (33, [(0, 1, "G3"), (1, 1, "B3"), (2, 2, "D4")]),
                (42, [(0, 1, "A3"), (1, 1, "C4"), (2, 2, "E4")]),
            ]
        else:
            phrases = [
                (6, [(0, 1, "C4"), (1, 1, "E4"), (2, 2, "A4")]),
                (15, [(0, 1, "C4"), (1, 1, "F4"), (2, 2, "A4")]),
                (24, [(0, 1, "D4"), (1, 1, "F#4"), (2, 2, "A4")]),
                (33, [(0, 1, "B3"), (1, 1, "D4"), (2, 2, "G4")]),
                (42, [(0, 1, "C4"), (1, 1, "A3"), (2, 2, "E4")]),
            ]
        out = []
        for base_p, items in phrases:
            for off, lp, nt in items:
                p = base_p + off
                vel = 0.78 if off == 0 else (0.84 if off == 1 else 0.88)
                keep = 0.76 if off == 2 else 0.48
                out.append(make_note("alto_flute", p, lp, nt, vel, keep))
        return out

    # Remade: brand-new two-voice moving counterpoint (Sunniva 2+3 upper arch over Berit 4-pulse pedal 1 pulse behind)
    def remade_voices():
        return [
            make_note("voice1", 1, 2, "E4", 0.94, 1.15),
            make_note("voice1", 3, 3, "C4", 0.90, 1.10),
            make_note("voice1", 10, 2, "C4", 0.94, 1.15),
            make_note("voice1", 12, 3, "A3", 0.90, 1.10),
            make_note("voice1", 19, 2, "D4", 0.94, 1.15),
            make_note("voice1", 21, 3, "F#3", 0.90, 1.10),
            make_note("voice1", 28, 2, "B3", 0.94, 1.15),
            make_note("voice1", 30, 3, "D4", 0.92, 1.10),
            make_note("voice2", 2, 4, "A3", 0.86, 1.00),
            make_note("voice2", 11, 4, "F3", 0.86, 1.00),
            make_note("voice2", 20, 4, "A3", 0.86, 1.00),
            make_note("voice2", 29, 4, "G3", 0.86, 1.00),
        ]

    return {
        "name": "Five Against Nine",
        "lead_instrument": "voice",
        "companion_instruments": ["marimba", "alto_flute"],
        "voice_range": "G3-C4",
        "pattern_summary": "5-pulse low rosewood marimba continuously against 9-pulse breath (LCM(5,9)=45: beat 1 walks +1 pulse per nine across all 45 pulses); unbroken 5-pulse voice tones; breathy 1+1+2 alto flute on every breath in.",
        "chords_by_pulse": chords,
        "forms": {
            "certain": {
                "description": "Stage restored: 45 pulses (5 nines), 5-pulse marimba completes its full 45-pulse rotation across Nine 5 on bare A-E fifths while alto flute rises open onto E4 on pulses 42-45.",
                "pulses": 45,
                "stage_ending": True,
                "breath_cycles": sorted_breaths("berit"),
                "notes": voice_certain() + marimba_notes(0) + flute_in(0),
            },
            "loop": {
                "description": "Learning rounds: 45 pulses locking marimba beat 1 cleanly back onto pulse 1 (E3->A2); Nine 1 (1-9) loops its 9-pulse slice smoothly on its own.",
                "pulses": 45,
                "single_nine_pulses": 9,
                "stage_ending": False,
                "breath_cycles": sorted_breaths("berit"),
                "notes": voice_certain() + marimba_notes(0) + flute_in(0),
            },
            "hum": {
                "description": "Corridor hum (wrong way round): unbroken 4-pulse tone (1-4), 5-pulse breath (5-9), then 3 pulses of the second tone (10-12) cut off before its fourth pulse.",
                "pulses": 18,
                "stage_ending": False,
                "stop_after_pulse": 12,
                "breath_cycles": [
                    {"way": "in", "pulse": 5, "length": 5, "who": "sunniva"},
                ],
                "notes": [
                    make_note("voice", 1, 4, "C4", 0.74, 1.15),
                    make_note("voice", 10, 3, "A3", 0.70, 1.15),
                ],
            },
            "held": {
                "description": "Lying down (ebb-held): voice alone, very low unbroken G3 (5 pulses out, 4 pulses in), looping calmly.",
                "pulses": 9,
                "stage_ending": False,
                "breath_cycles": [
                    {"way": "out", "pulse": 1, "length": 5, "who": "sunniva"},
                    {"way": "in", "pulse": 6, "length": 4, "who": "sunniva"},
                ],
                "notes": [
                    make_note("voice", 1, 5, "G3", 0.80, 1.15, low_held=True),
                ],
            },
            "remade": {
                "description": "Stage remade (21.6 s): new moving upper voice (Sunniva, 2+3) over sustained lower echo one pulse behind (Berit, 4 pulses), inverted 5-pulse marimba, upper-register alto flute on breaths in, nines 2 and 5 at 2/3 speed.",
                "pulses": 45,
                "stage_ending": True,
                "tempo_map": [[1, 1.0], [10, 2.0 / 3.0], [19, 1.0], [37, 2.0 / 3.0]],
                "breath_cycles": sorted_breaths("berit"),
                "notes": remade_voices() + marimba_notes(1) + flute_in(1),
            },
        },
    }


# =============================================================================
# VERSION W — "Four Against Nine" (Deepest Voice E3-B3 + Bowed Cello + Clarinet)
# =============================================================================
def build_W():
    # Echoes Chapter 4 T's Am9 -> D6/9 move first, then Fmaj7 -> G6/9, bare Am9 (37-41), open G6/9 (42-45)
    chords = (
        ["Am9"] * 9
        + ["D6/9"] * 9
        + ["Fmaj7"] * 9
        + ["G6/9"] * 9
        + ["Am9"] * 5
        + ["G6/9"] * 4
    )

    # Voice (deepest chest hum E3-B3, 2+3 breath-weight cell)
    def voice_certain():
        return [
            make_note("voice", 1, 2, "A3", 0.94, 1.15),
            make_note("voice", 3, 3, "E3", 0.92, 1.15),
            make_note("voice", 10, 2, "F#3", 0.93, 1.15),
            make_note("voice", 12, 3, "A3", 0.92, 1.15),
            make_note("voice", 19, 2, "A3", 0.94, 1.15),
            make_note("voice", 21, 3, "F3", 0.92, 1.15),
            make_note("voice", 28, 2, "G3", 0.93, 1.15),
            make_note("voice", 30, 3, "B3", 0.92, 1.15),
        ]

    # Single Bowed Pit Cello: strict 4-pulse cell [low, high, mid, high] across pulses 1-36
    # LCM(4, 9) = 36 -> completes 9 full cycles right at pulse 36, then rests on bare fading A2 (37-41)!
    def bcello_notes(variant=0):
        maps = {
            "Am9": ("A2", "E3", "C3"),
            "D6/9": ("D2", "D3", "F#2"),
            "Fmaj7": ("F2", "C3", "A2"),
            "G6/9": ("G2", "D3", "B2"),
        }
        out = []
        for p in range(1, 37):
            pos = (p - 1) % 4
            if p <= 9:
                lo, hi, md = maps["Am9"]
            elif p <= 18:
                lo, hi, md = maps["D6/9"]
            elif p <= 27:
                lo, hi, md = maps["Fmaj7"]
            else:
                lo, hi, md = maps["G6/9"]
            seq = [lo, hi, md, hi] if variant == 0 else [lo, md, hi, md]
            nt = seq[pos]
            vel = 0.84 if pos == 0 else (0.76 if pos == 2 else 0.72)
            # Soften pulse 9 slightly so single-nine loop 9->1 feels like a gentle pickup
            if p == 9:
                vel = 0.72
            keep = 0.90 if pos == 0 else (0.66 if pos == 2 else 0.34)
            out.append(make_note("bowed_cello", p, 1, nt, vel, keep))
        # Pulse 37-41: 4x9=36 cycle is complete -> single bare open A2 fading softly across 5 pulses
        out.append(make_note("bowed_cello", 37, 5, "A2", 0.76, 1.00, fade_out=True))
        return out

    # Quiet Low Clarinet (low-register return from Herring): 2+2 warm rising sighs on breaths in
    def clarinet_in(variant=0):
        if variant == 0:
            pairs = [
                (6, "C4", "E4"),
                (15, "A3", "D4"),
                (24, "A3", "C4"),
                (33, "B3", "D4"),
                (42, "G3", "D4"),
            ]
        else:
            pairs = [
                (6, "E3", "C4"),
                (15, "F#3", "D4"),
                (24, "F3", "C4"),
                (33, "G3", "D4"),
                (42, "G3", "D4"),
            ]
        out = []
        for base_p, n1, n2 in pairs:
            out.append(make_note("clarinet", base_p, 2, n1, 0.74, 0.62))
            out.append(make_note("clarinet", base_p + 2, 2, n2, 0.80, 0.74))
        return out

    # Remade: brand-new glowing upper-voice melody (Sunniva, 3+2) over deep second voice 1 pulse behind (Berit, 4 pulses)
    def remade_voices():
        return [
            make_note("voice1", 1, 3, "C4", 0.94, 1.15),
            make_note("voice1", 4, 2, "A3", 0.88, 1.05),
            make_note("voice1", 10, 3, "D4", 0.94, 1.15),
            make_note("voice1", 13, 2, "A3", 0.88, 1.05),
            make_note("voice1", 19, 3, "C4", 0.94, 1.15),
            make_note("voice1", 22, 2, "A3", 0.88, 1.05),
            make_note("voice1", 28, 3, "D4", 0.94, 1.15),
            make_note("voice1", 31, 2, "B3", 0.90, 1.05),
            make_note("voice2", 2, 4, "E3", 0.86, 1.00),
            make_note("voice2", 11, 4, "F#3", 0.86, 1.00),
            make_note("voice2", 20, 4, "F3", 0.86, 1.00),
            make_note("voice2", 29, 4, "G3", 0.86, 1.00),
        ]

    return {
        "name": "Four Against Nine",
        "lead_instrument": "voice",
        "companion_instruments": ["bowed_cello", "clarinet"],
        "voice_range": "E3-B3",
        "pattern_summary": "4-pulse single bowed pit cello against 9-pulse breath (LCM(4,9)=36: completes 9 full cycles at pulse 36, emptying naturally onto one bare fading A2 on 37-41); deepest 2+3 chest voice; quiet 2+2 low-register clarinet on every breath in.",
        "chords_by_pulse": chords,
        "forms": {
            "certain": {
                "description": "Stage restored: 45 pulses (5 nines), bowed cello finishes its 4x9=36 cycle at pulse 36 and rests on one bare fading A2 (37-41), leaving low clarinet (G3->D4) and breath open across 42-45.",
                "pulses": 45,
                "stage_ending": True,
                "breath_cycles": sorted_breaths("berit"),
                "notes": voice_certain() + bcello_notes(0) + clarinet_in(0),
            },
            "loop": {
                "description": "Learning rounds: 45 pulses looping 45->1 (clarinet D4 over G6/9 -> bowed cello A2 + voice A3 over Am9); Nine 1 (1-9) loops cleanly with soft cello A2 pickup on 9.",
                "pulses": 45,
                "single_nine_pulses": 9,
                "stage_ending": False,
                "breath_cycles": sorted_breaths("berit"),
                "notes": voice_certain() + bcello_notes(0) + clarinet_in(0),
            },
            "hum": {
                "description": "Corridor hum (wrong way round): 4-pulse tone (1-4: A3->E3), 5-pulse breath (5-9), then 3 pulses of Nine 2 (10-12: F#3->A3) cut off mid-phrase.",
                "pulses": 18,
                "stage_ending": False,
                "stop_after_pulse": 12,
                "breath_cycles": [
                    {"way": "in", "pulse": 5, "length": 5, "who": "sunniva"},
                ],
                "notes": [
                    make_note("voice", 1, 2, "A3", 0.74, 1.15),
                    make_note("voice", 3, 2, "E3", 0.70, 1.15),
                    make_note("voice", 10, 2, "F#3", 0.72, 1.15),
                    make_note("voice", 12, 1, "A3", 0.68, 1.15),
                ],
            },
            "held": {
                "description": "Lying down (ebb-held): voice alone, very low E3 (5 pulses out, 4 pulses in), looping calmly.",
                "pulses": 9,
                "stage_ending": False,
                "breath_cycles": [
                    {"way": "out", "pulse": 1, "length": 5, "who": "sunniva"},
                    {"way": "in", "pulse": 6, "length": 4, "who": "sunniva"},
                ],
                "notes": [
                    make_note("voice", 1, 5, "E3", 0.80, 1.15, low_held=True),
                ],
            },
            "remade": {
                "description": "Stage remade (21.6 s): new upper 3+2 melody (Sunniva) over deep 4-pulse second voice one pulse behind (Berit), re-shaped 4-pulse bowed cello completing at 36, low clarinet on breaths in, nines 2 and 5 at 2/3 speed.",
                "pulses": 45,
                "stage_ending": True,
                "tempo_map": [[1, 1.0], [10, 2.0 / 3.0], [19, 1.0], [37, 2.0 / 3.0]],
                "breath_cycles": sorted_breaths("berit"),
                "notes": remade_voices() + bcello_notes(1) + clarinet_in(1),
            },
        },
    }


def self_check(doc):
    errors = []
    bad_intervals = {1, 2, 6, 10, 11}
    for vkey, vdata in doc["versions"].items():
        chords = vdata["chords_by_pulse"]
        assert len(chords) == 45, f"{vkey}: chords len != 45"
        for fname, fdata in vdata["forms"].items():
            max_p = fdata["pulses"]
            notes = fdata["notes"]
            # Check chord membership and pulse bounds
            by_inst = {}
            for ev in notes:
                by_inst.setdefault(ev["instrument"], []).append(ev)
                p0, lp, nt = ev["pulse"], ev["length"], ev["note"]
                if p0 < 1 or p0 + lp - 1 > max_p:
                    errors.append(f"{vkey}.{fname}: out-of-bounds {ev}")
                for q in range(p0, p0 + lp):
                    ch = chords[q - 1]
                    allowed = {PC[x] for x in CHORDS_DEF[ch]}
                    if note_pc(nt) not in allowed:
                        errors.append(f"{vkey}.{fname}: p={q} {nt} not in {ch}")
            # Check overlaps per instrument
            for inst, evs in by_inst.items():
                evs_s = sorted(evs, key=lambda x: x["pulse"])
                for a, b in zip(evs_s, evs_s[1:]):
                    if a["pulse"] + a["length"] > b["pulse"]:
                        errors.append(f"{vkey}.{fname}.{inst}: overlap {a} vs {b}")
            # Check voice timing in certain/loop/remade
            if fname in ("certain", "loop"):
                vevs = by_inst.get("voice", [])
                starts = sorted(ev["pulse"] for ev in vevs)
                for req_p in (1, 10, 19, 28):
                    if req_p not in starts:
                        errors.append(f"{vkey}.{fname}: voice missing onset on pulse {req_p}")
                for ev in vevs:
                    for q in range(ev["pulse"], ev["pulse"] + ev["length"]):
                        nine_pos = ((q - 1) % 9) + 1
                        if nine_pos >= 6 or q >= 37:
                            errors.append(f"{vkey}.{fname}: voice sounding on forbidden pulse {q}")
            if fname == "remade":
                for vname, req_starts in [("voice1", (1, 10, 19, 28)), ("voice2", (2, 11, 20, 29))]:
                    vevs = by_inst.get(vname, [])
                    starts = sorted(ev["pulse"] for ev in vevs)
                    for req_p in req_starts:
                        if req_p not in starts:
                            errors.append(f"{vkey}.{fname}: {vname} missing onset on pulse {req_p}")
                    for ev in vevs:
                        for q in range(ev["pulse"], ev["pulse"] + ev["length"]):
                            nine_pos = ((q - 1) % 9) + 1
                            if nine_pos >= 6 or q >= 37:
                                errors.append(f"{vkey}.{fname}: {vname} sounding on forbidden pulse {q}")
            # Check vertical intervals across ALL simultaneous note pairs at every pulse
            for q in range(1, max_p + 1):
                active = [
                    (ev["instrument"], ev["note"])
                    for ev in notes
                    if ev["pulse"] <= q < ev["pulse"] + ev["length"]
                ]
                for i in range(len(active)):
                    for j in range(i + 1, len(active)):
                        ic = (note_pc(active[i][1]) - note_pc(active[j][1])) % 12
                        if ic in bad_intervals:
                            errors.append(
                                f"{vkey}.{fname} p={q}: clash {active[i]} vs {active[j]} (ic={ic})"
                            )
            # Count new-note pulses
            new_pulses = sorted({ev["pulse"] for ev in notes})
            print(f"  {vkey}.{fname:7s} | pulses={max_p:2d} | events={len(notes):3d} | new-note pulses={len(new_pulses):2d}/{max_p:2d}")
    if errors:
        print("ERRORS FOUND:")
        for e in errors:
            print("  !", e)
        sys.exit(1)
    print("ALL STRUCTURAL, HARMONIC, VOICE-WINDOW, AND VERTICAL-INTERVAL CHECKS PASSED (0 errors).")


def main():
    doc = {
        "piece": "Ebb — Sunniva Krall's dance (Chapter 5, Round One)",
        "clock_ppm": 150,
        "pulse_sec": 0.4,
        "pulses": 45,
        "nines": 5,
        "indexing": "1-based pulses (1 to 45); five nines of 9 pulses each (5 out + 4 in); voice out on 1,10,19,28 and gone by 6,15,24,33; fifth nine (37-45) has no tune phrase and ends open on breath in (42-45).",
        "learn_rate": 0.75,
        "remade_tempo_map_pulses": [[1, 1.0], [10, 2.0 / 3.0], [19, 1.0], [37, 2.0 / 3.0]],
        "remade_duration_sec": 21.6,
        "join_from_mooring_sec": 81.295604,
        "chords_definition": CHORDS_DEF,
        "versions": {
            "U": build_U(),
            "V": build_V(),
            "W": build_W(),
        },
    }
    self_check(doc)
    out_path = os.path.join(HERE, "versions5.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(doc, f, indent=2)
    print(f"Wrote {out_path}")


if __name__ == "__main__":
    main()
