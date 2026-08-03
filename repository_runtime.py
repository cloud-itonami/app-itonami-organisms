"""Repository-backed artificial-organism entrypoint."""

import json
import os

from persistence import EdnBridgePersistence
from runtime import Hoshi, Kabi, Koke


def main() -> None:
    persistence = EdnBridgePersistence.from_environment()
    environment_did = os.environ.get(
        "ORGANISM_ENVIRONMENT_DID", "did:web:environment.etzhayyim.local"
    )
    organisms = (
        Koke("did:web:koke.etzhayyim.local", environment_did, persistence),
        Kabi("did:web:kabi.etzhayyim.local", environment_did, persistence),
        Hoshi("did:web:hoshi.etzhayyim.local", environment_did, persistence),
    )
    print(json.dumps([organism.tick() for organism in organisms], separators=(",", ":")))


if __name__ == "__main__":
    main()
