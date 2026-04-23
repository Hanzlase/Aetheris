import time
import uuid


def make_run_id() -> str:
    return f"run_{uuid.uuid4().hex[:12]}"


def sleep_seconds(seconds: float) -> None:
    # isolated for easy mocking later
    time.sleep(seconds)
