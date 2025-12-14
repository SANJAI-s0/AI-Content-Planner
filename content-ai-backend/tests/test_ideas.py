from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def get_token():
    response = client.post(
        "/auth/login",
        json={
            "email": "testuser@example.com",
            "password": "securepassword123",
        },
    )
    return response.json()["access_token"]

def test_generate_ideas():
    token = get_token()

    response = client.post(
        "/ideas/generate",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "content_type": "blog",
            "keywords": "AI, Python",
            "audience": "students",
            "num_ideas": 3,
        },
    )

    assert response.status_code == 200
    assert "ideas" in response.json()
    assert isinstance(response.json()["ideas"], list)
