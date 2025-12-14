from pydantic import BaseModel

class IdeaRequest(BaseModel):
    content_type: str
    keywords: str
    audience: str
    num_ideas: int = 5

class IdeaResponse(BaseModel):
    ideas: list[str]
