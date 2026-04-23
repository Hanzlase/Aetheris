from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .models import GenerateRequest, GenerateResponse
from .settings import settings
from .utils import make_run_id, sleep_seconds

app = FastAPI(title="Aetheris Agent API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_origin_regex=settings.cors_origin_regex,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "Aetheris Core Online"}


@app.post("/generate", response_model=GenerateResponse)
def generate(body: GenerateRequest):
    sleep_seconds(2)

    run_id = make_run_id()
    preview = body.prompt.strip().replace("\n", " ")
    preview = (preview[:160] + "...") if len(preview) > 160 else preview

    return GenerateResponse(
        ok=True,
        message="Mock generation complete",
        run_id=run_id,
        echo_prompt_preview=preview,
    )
