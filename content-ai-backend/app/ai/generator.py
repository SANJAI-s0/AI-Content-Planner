from transformers import pipeline

# Load model once (on server startup)
generator = pipeline(
    "text-generation",
    model="distilgpt2"
)

def generate_ideas(
    content_type: str,
    keywords: str,
    audience: str,
    num_ideas: int = 5
):
    prompt = (
        f"Generate {num_ideas} creative {content_type} ideas "
        f"for {audience}. Keywords: {keywords}.\n"
        "Ideas:\n"
    )

    results = generator(
        prompt,
        max_length=120,
        num_return_sequences=1,
        temperature=0.9
    )

    text = results[0]["generated_text"]

    # Extract ideas (simple parsing)
    ideas = []
    for line in text.split("\n"):
        line = line.strip("- ").strip()
        if len(line) > 10:
            ideas.append(line)

    return ideas[:num_ideas]
