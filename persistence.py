"""Concrete repository persistence host for the Python organism runtime.

Python never parses the surrounding editable EDN projection. A pinned
langchain bridge owns safe EDN, atomic replacement, and the cross-process lock.
"""

from __future__ import annotations

import json
import os
import shlex
import subprocess
from collections.abc import Mapping, Sequence
from pathlib import Path
from typing import Any, Callable, Optional

LANGCHAIN_SHA = "7038bb80ce030cc5a279785512c0e92d09f323e0"
DEFAULT_BRIDGE_COMMAND = (
    "clojure",
    "-Sdeps",
    ('{:deps {io.github.kotoba-lang/langchain {:git/sha "'
     + LANGCHAIN_SHA + '"}}}'),
    "-M",
    "-m",
    "langchain.edn-persist-cli",
)


class EdnBridgePersistence:
    """PersistencePort backed by the shared editable repository state."""

    def __init__(
        self,
        state_file: str | os.PathLike[str],
        stream_prefix: str = "organism",
        bridge_command: Sequence[str] = DEFAULT_BRIDGE_COMMAND,
        *,
        timeout_seconds: int = 30,
        runner: Callable[..., Any] = subprocess.run,
    ) -> None:
        path = Path(state_file).expanduser().resolve()
        if not path.is_file():
            raise ValueError("repository state file is not initialized")
        if not stream_prefix or len(stream_prefix) > 1024:
            raise ValueError("repository stream prefix is invalid")
        if not bridge_command or not all(bridge_command):
            raise ValueError("EDN persistence bridge command is required")
        if timeout_seconds <= 0:
            raise ValueError("bridge timeout must be positive")
        self._state_file = path
        self._stream_prefix = stream_prefix.rstrip("/")
        self._bridge_command = tuple(bridge_command)
        self._timeout_seconds = timeout_seconds
        self._runner = runner

    @classmethod
    def from_environment(
        cls, environment: Optional[Mapping[str, str]] = None, **kwargs: Any
    ) -> "EdnBridgePersistence":
        env = os.environ if environment is None else environment
        state_file = env.get("KOTOBA_REPOSITORY_STATE_FILE")
        if not state_file:
            raise ValueError("KOTOBA_REPOSITORY_STATE_FILE is required")
        stream = env.get("KOTOBA_REPOSITORY_STREAM") or "organism"
        configured = env.get("KOTOBA_EDN_PERSIST_BRIDGE")
        command = shlex.split(configured) if configured else DEFAULT_BRIDGE_COMMAND
        return cls(state_file, stream, command, **kwargs)

    def _stream(self, owner: str) -> str:
        if not owner or len(owner) > 1024 or "\x00" in owner:
            raise ValueError("organism owner is invalid")
        return f"{self._stream_prefix}/{owner}"

    def _call(
        self, operation: str, owner: str, value: Optional[Mapping[str, Any]] = None
    ) -> Any:
        argv = (
            *self._bridge_command,
            operation,
            str(self._state_file),
            self._stream(owner),
        )
        payload = "" if value is None else json.dumps(value, separators=(",", ":"))
        try:
            result = self._runner(
                argv,
                input=payload,
                text=True,
                capture_output=True,
                timeout=self._timeout_seconds,
                check=False,
            )
        except (OSError, subprocess.TimeoutExpired) as error:
            raise RuntimeError("EDN persistence bridge unavailable") from error
        if result.returncode != 0:
            # stderr may contain a path or host diagnostic; never copy it into
            # an organism exception that could reach a signal/log.
            raise RuntimeError("EDN persistence bridge failed")
        try:
            return json.loads(result.stdout)
        except (TypeError, json.JSONDecodeError) as error:
            raise RuntimeError("EDN persistence bridge returned invalid JSON") from error

    def load_latest(self, owner: str) -> Optional[Mapping[str, Any]]:
        event = self._call("latest", owner)
        if event is None:
            return None
        state = event.get("state") if isinstance(event, Mapping) else None
        if not isinstance(state, Mapping):
            raise RuntimeError("EDN persistence event has no state projection")
        return state

    def append(self, owner: str, transaction: Mapping[str, Any]) -> None:
        if not isinstance(transaction, Mapping):
            raise ValueError("organism transaction must be a mapping")
        self._call("append", owner, transaction)
