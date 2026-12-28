// MARKING: every variable that crosses a chapter boundary. The ledger in outline.md explains each one.
// Only chapter1.ink includes this file. "" always means "has not happened yet".
// Do not add a variable here without adding it to the ledger. Chapter-local variables start with cNN_.

// How often the player has followed each voice
VAR heed_knee = 0
VAR heed_spine = 0
VAR heed_breath = 0
VAR heed_hands = 0
VAR heed_ear = 0

// The eight decisions: "restore", "leave", "remake"
VAR laying_out = ""
VAR herring = ""
VAR mooring_noor = ""
VAR mooring_piet = ""
VAR ebb = ""
VAR reeds = ""
VAR holding = ""
VAR inward = ""
VAR revised = 0

// What Berit currently believes: "unsure", "knee", "count", "note", "left", "danced"
VAR theory = ""

// Chapter 1
VAR asked = ""
VAR told = ""
VAR facing = ""
VAR kept_programme = false
VAR opened_kneeler = false
VAR saw_lasts = false
VAR saw_pair = false
VAR saw_programme = false
VAR saw_kneeler = false
VAR saw_hook = false

// Chapters 2 to 17
VAR letter = ""
VAR seventh_place = ""
VAR envelope = ""
VAR odile_asked = ""
VAR let_held = false
VAR confession = ""
VAR casimir = ""
VAR sum_done = false
VAR dark_count = ""
VAR report_early = false
VAR notice = ""
VAR emil = ""
VAR emeric = ""
VAR who_told = ""
VAR credit = ""
VAR odile_seat = ""
VAR knee_peace = ""
VAR pell = ""

// What play writes. 0 is not learned, 1 is certain. Only ever goes up. See outline.md.
VAR sure_laying_out = 0.0
VAR sure_herring = 0.0
VAR sure_mooring_noor = 0.0
VAR sure_mooring_piet = 0.0
VAR sure_ebb = 0.0
VAR sure_reeds = 0.0
VAR sure_holding = 0.0
VAR sure_inward = 0.0

// Where people were put
VAR row_gap = "even"
VAR wrists_at = "centre"
VAR ebb_backs = "ring"
VAR dark_place = "middle"
VAR holding_shape = "scattered"

// Things she handled that a later chapter mentions
VAR saw_shirt = false
VAR saw_splice = false
VAR saw_eggcup = false
VAR saw_wall = false
VAR saw_cigarette = false
VAR saw_chair = false
VAR saw_logbook = false
