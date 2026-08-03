#!/usr/bin/env python3
"""organisms — runtime + environment tests (coverage loop iteration 3).

The actor had a runnable ecosystem simulation (runtime.py 133 + environment.py
100 lines) with zero tests — the last real gap in 20-actors besides the
intentionally-disabled kotodama Council-gated cell stubs. Pure stdlib.

Run: PYTEST_DISABLE_PLUGIN_AUTOLOAD=1 python3 -m pytest tests/ -q
"""
import pathlib
import json
import sys
from types import SimpleNamespace

ACTOR_DIR = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ACTOR_DIR))

from runtime import Koke, Kabi, Hoshi, OrganismRuntime  # noqa: E402
from environment import LocalEcosystemPDS  # noqa: E402
from persistence import EdnBridgePersistence  # noqa: E402

ENV_DID = "did:web:environment.etzhayyim.local"


class MemoryPersistence:
    def __init__(self):
        self.states = {}
        self.transactions = []

    def load_latest(self, owner):
        return self.states.get(owner)

    def append(self, owner, transaction):
        self.transactions.append((owner, transaction))
        self.states[owner] = transaction["state"]


class FakeEdnBridge:
    def __init__(self):
        self.events = {}
        self.calls = []

    def __call__(self, argv, **options):
        self.calls.append((argv, options))
        operation, _state_file, stream = argv[-3:]
        if operation == "append":
            event = json.loads(options["input"])
            self.events.setdefault(stream, []).append(event)
            value = {**event, "seq": len(self.events[stream])}
        elif operation == "latest":
            values = self.events.get(stream, [])
            value = ({**values[-1], "seq": len(values)} if values else None)
        else:
            raise AssertionError(operation)
        return SimpleNamespace(returncode=0, stdout=json.dumps(value), stderr="")


# ── lexicon-shaped outputs ───────────────────────────────────────────────────

def test_profile_matches_organism_lexicon_shape():
    koke = Koke("did:web:koke.test", ENV_DID)
    p = koke.get_profile()
    assert p["$type"] == "com.etzhayyim.ecosystem.organism"
    assert p["motif"] == "koke"
    assert p["environment"] == ENV_DID
    assert p["genome"].startswith("genome-hash-koke")


def test_tick_signal_shape_and_monotonic_tick():
    kabi = Kabi("did:web:kabi.test", ENV_DID)
    s1, s2 = kabi.tick(), kabi.tick()
    for s in (s1, s2):
        assert s["$type"] == "com.etzhayyim.ecosystem.signal"
        assert isinstance(s["mass"], int)
    assert (s1["tick"], s2["tick"]) == (1, 2)
    # base runtime stays idle with no target
    base = OrganismRuntime("saikin", "did:web:base.test", ENV_DID)
    s = base.tick()
    assert s["action"] == "idle" and "targetUri" not in s


def test_injected_append_port_restores_state_after_restart():
    persistence = MemoryPersistence()
    did = "did:web:koke.persisted"
    first = Koke(did, ENV_DID, persistence=persistence)
    first.tick()
    first.tick()

    restarted = Koke(did, ENV_DID, persistence=persistence)
    assert restarted.tick_count == 2
    assert restarted.mass == first.mass
    assert restarted.genesis == first.genesis
    assert len(persistence.transactions) == 2


def test_concrete_edn_bridge_port_restores_without_python_parsing_edn(tmp_path):
    state_file = tmp_path / "state.edn"
    state_file.write_text("{:agent/note \"unknown EDN stays host-owned\"}\n")
    bridge = FakeEdnBridge()
    persistence = EdnBridgePersistence(
        state_file, "organism", ("bridge",), runner=bridge
    )
    did = "did:web:koke.bridge"
    first = Koke(did, ENV_DID, persistence=persistence)
    first.tick()
    restarted = Koke(did, ENV_DID, persistence=persistence)
    assert restarted.mass == first.mass
    assert restarted.tick_count == 1
    assert all(call[1]["capture_output"] for call in bridge.calls)
    assert all("shell" not in call[1] for call in bridge.calls)


def test_repository_environment_is_required_and_scopes_each_owner(tmp_path):
    state_file = tmp_path / "state.edn"
    state_file.write_text("{}\n")
    bridge = FakeEdnBridge()
    persistence = EdnBridgePersistence.from_environment(
        {"KOTOBA_REPOSITORY_STATE_FILE": str(state_file),
         "KOTOBA_REPOSITORY_STREAM": "actor/organisms",
         "KOTOBA_EDN_PERSIST_BRIDGE": "bridge --safe"},
        runner=bridge,
    )
    Koke("did:web:one", ENV_DID, persistence).tick()
    Kabi("did:web:two", ENV_DID, persistence).tick()
    assert set(bridge.events) == {
        "actor/organisms/did:web:one", "actor/organisms/did:web:two"
    }
    try:
        EdnBridgePersistence.from_environment({}, runner=bridge)
        assert False, "missing state coordinate must fail closed"
    except ValueError as error:
        assert "KOTOBA_REPOSITORY_STATE_FILE" in str(error)


def test_agent_query_reads_only_local_datom_projection():
    persistence = MemoryPersistence()
    organism = Kabi("did:web:kabi.local-query", ENV_DID, persistence=persistence)
    assert organism.query_local("motif", "kabi") == (
        ("did:web:kabi.local-query", "kabi"),
    )
    assert organism.query_local("mass") == (("did:web:kabi.local-query", 5),)
    assert persistence.transactions == []


def test_restore_rejects_cross_owner_state():
    persistence = MemoryPersistence()
    persistence.states["did:web:koke.expected"] = {
        "did": "did:web:koke.attacker",
        "motif": "koke",
        "environment": ENV_DID,
        "genesis": "2026-01-01T00:00:00+00:00",
        "mass": 99,
        "tick": 9,
    }
    try:
        Koke("did:web:koke.expected", ENV_DID, persistence=persistence)
        assert False, "cross-owner state must fail closed"
    except ValueError as error:
        assert "does not belong" in str(error)


# ── motif metabolism invariants ──────────────────────────────────────────────

def test_koke_accrues_then_grows_and_pays_mass():
    koke = Koke("did:web:koke.test", ENV_DID)  # mass 2, +1/tick, grow when >10
    actions = []
    for _ in range(12):
        before = koke.mass
        sig = koke.tick()
        actions.append(sig["action"])
        if sig["action"] == "grow":
            assert sig["mass"] == before - 1  # +1 photosynthesis, -2 growth cost
    assert actions[:8] == ["idle"] * 8
    assert actions[8] == "grow"  # mass 2 → first exceeds 10 on tick 9
    assert all(a in ("idle", "grow") for a in actions)


def test_kabi_consumes_with_target_until_sporing():
    kabi = Kabi("did:web:kabi.test", ENV_DID)  # mass 5, +3/tick, spore when >15
    sigs = [kabi.tick() for _ in range(4)]
    assert [s["action"] for s in sigs] == ["consume", "consume", "consume", "spore"]
    for s in sigs[:3]:
        assert s["targetUri"].startswith("at://")
    assert "targetUri" not in sigs[3]  # spores broadcast, not targeted
    assert sigs[3]["mass"] == 12  # 5+3*4 = 17 > 15 → -5


def test_hoshi_decays_to_death_with_default_mass():
    hoshi = Hoshi("did:web:hoshi.test", ENV_DID)  # mass 3, -1/tick
    sigs = [hoshi.tick() for _ in range(3)]
    assert [s["action"] for s in sigs] == ["idle", "idle", "decay"]
    assert sigs[2]["mass"] == 0
    assert hoshi.mass == 0  # never negative


def test_hoshi_germinates_when_it_survives_past_two_ticks():
    hoshi = Hoshi("did:web:hoshi.test", ENV_DID)
    hoshi.mass = 10  # enough reserve to outlive the dormancy window
    sigs = [hoshi.tick() for _ in range(4)]
    assert [s["action"] for s in sigs[:2]] == ["idle", "idle"]
    assert sigs[2]["action"] == "consume"
    assert sigs[2]["targetUri"].endswith("/ambient-moisture")
    assert ENV_DID in sigs[2]["targetUri"]


# ── environment (mock PDS) population dynamics ───────────────────────────────

def test_register_organism_uri_shape_and_record():
    pds = LocalEcosystemPDS(ENV_DID)
    koke = Koke("did:web:koke-base.etzhayyim.local", ENV_DID)
    uri = pds.register_organism(koke)
    assert uri.startswith(f"at://{ENV_DID}/com.etzhayyim.ecosystem.organism/koke-")
    assert pds.records[uri]["$type"] == "com.etzhayyim.ecosystem.organism"


def test_spore_spawns_hoshi_and_grow_spawns_koke():
    pds = LocalEcosystemPDS(ENV_DID)
    pds.register_organism(Kabi("did:web:kabi-base.local", ENV_DID))
    for _ in range(4):  # kabi spores on its 4th tick
        pds.tick()
    motifs = sorted(o.motif for o in pds.organisms.values())
    assert motifs == ["hoshi", "kabi"], motifs

    pds2 = LocalEcosystemPDS(ENV_DID)
    pds2.register_organism(Koke("did:web:koke-base.local", ENV_DID))
    for _ in range(9):  # koke grows on its 9th tick
        pds2.tick()
    assert sorted(o.motif for o in pds2.organisms.values()) == ["koke", "koke"]


def test_decayed_organism_is_removed_from_pds():
    pds = LocalEcosystemPDS(ENV_DID)
    uri = pds.register_organism(Hoshi("did:web:hoshi-base.local", ENV_DID))
    for _ in range(3):
        pds.tick()
    assert uri not in pds.organisms
    assert uri not in pds.records
    assert len(pds.organisms) == 0


def test_consuming_a_registered_target_removes_it():
    class Predator(OrganismRuntime):
        def __init__(self, target_uri):
            super().__init__("kabi", "did:web:predator.local", ENV_DID, initial_mass=5)
            self._target = target_uri

        def metabolize(self):
            return "consume", self._target

    pds = LocalEcosystemPDS(ENV_DID)
    prey_uri = pds.register_organism(Koke("did:web:prey.local", ENV_DID))
    pds.register_organism(Predator(prey_uri))
    pds.tick()
    assert prey_uri not in pds.organisms
    assert len(pds.organisms) == 1  # predator remains
