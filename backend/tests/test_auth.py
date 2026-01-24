import pytest
from app.services import auth as auth_service
from app.schemas.auth import UserCreate, UserLogin
from app.utils.jwt import create_token, decode_token, TokenType


class TestAuthService:
    async def test_register_success(self, db):
        data = UserCreate(
            name="New User",
            email="newuser@example.com",
            password="securepassword123",
        )
        result = await auth_service.register(data)

        assert result.id is not None
        assert result.email == "newuser@example.com"
        assert result.name == "New User"
        assert result.role == "user"

    async def test_register_duplicate_email(self, db, test_user):
        data = UserCreate(
            name="Duplicate User",
            email=test_user.email,
            password="password123",
        )
        with pytest.raises(Exception) as exc_info:
            await auth_service.register(data)

        assert "already registered" in str(exc_info.value.detail)

    async def test_login_success(self, db, test_user):
        credentials = UserLogin(
            email=test_user.email,
            password="password123",
        )
        result = await auth_service.login(credentials)

        assert result.access_token is not None
        assert result.refresh_token is not None
        assert result.token_type == "bearer"

    async def test_login_wrong_password(self, db, test_user):
        credentials = UserLogin(
            email=test_user.email,
            password="wrongpassword",
        )
        with pytest.raises(Exception) as exc_info:
            await auth_service.login(credentials)

        assert exc_info.value.status_code == 401

    async def test_login_nonexistent_user(self, db):
        credentials = UserLogin(
            email="nonexistent@example.com",
            password="password123",
        )
        with pytest.raises(Exception) as exc_info:
            await auth_service.login(credentials)

        assert exc_info.value.status_code == 401

    async def test_logout(self, db):
        result = await auth_service.logout()

        assert result.status == "logged out"

    async def test_get_current_user_data(self, db, test_user):
        result = await auth_service.get_current_user_data(test_user)

        assert result.id == test_user.id
        assert result.email == test_user.email
        assert result.name == test_user.name

    async def test_refresh_success(self, db, test_user):
        refresh_token = create_token({"sub": str(test_user.id)}, TokenType.REFRESH)
        result = await auth_service.refresh(refresh_token)

        assert result.access_token is not None
        assert result.refresh_token is not None

    async def test_refresh_invalid_token(self, db):
        with pytest.raises(Exception) as exc_info:
            await auth_service.refresh("invalid_token")

        assert exc_info.value.status_code == 401

    async def test_refresh_with_access_token_fails(self, db, test_user):
        access_token = create_token({"sub": str(test_user.id)}, TokenType.ACCESS)
        with pytest.raises(Exception) as exc_info:
            await auth_service.refresh(access_token)

        assert exc_info.value.status_code == 401


class TestJWT:
    def test_create_access_token(self):
        token = create_token({"sub": "123"}, TokenType.ACCESS)

        assert token is not None
        payload = decode_token(token, TokenType.ACCESS)
        assert payload["sub"] == "123"
        assert payload["type"] == "access"

    def test_create_refresh_token(self):
        token = create_token({"sub": "123"}, TokenType.REFRESH)

        assert token is not None
        payload = decode_token(token, TokenType.REFRESH)
        assert payload["sub"] == "123"
        assert payload["type"] == "refresh"

    def test_decode_invalid_token(self):
        result = decode_token("invalid_token", TokenType.ACCESS)

        assert result is None

    def test_decode_wrong_token_type(self):
        access_token = create_token({"sub": "123"}, TokenType.ACCESS)
        result = decode_token(access_token, TokenType.REFRESH)

        assert result is None
