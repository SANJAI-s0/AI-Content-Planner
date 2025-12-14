from fastapi import APIRouter
from app.schemas.idea import IdeaRequest, IdeaResponse
from app.ai.generator import generate_ideas

router = APIRouter(
    prefix="/ideas",
    tags=["Ideas"]
)

@router.post("/generate", response_model=IdeaResponse)
def generate_content_ideas(data: IdeaRequest):
    ideas = generate_ideas(
        content_type=data.content_type,
        keywords=data.keywords,
        audience=data.audience,
        num_ideas=data.num_ideas
    )
    return {"ideas": ideas}
