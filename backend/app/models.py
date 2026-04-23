from pydantic import BaseModel, Field


class GenerateRequest(BaseModel):
    prompt: str = Field(min_length=1, max_length=50_000)


class GenerateResponse(BaseModel):
    ok: bool
    message: str
    run_id: str
    echo_prompt_preview: str
