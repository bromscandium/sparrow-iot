import pytest
from app.services import auth as auth_service
from app.schemas.auth import UserCreate, UserLogin
from app.utils.jwt import create_token, TokenType


class TestAuthService:
    async def test_register_success(self, db):
        """Test successful user registration."""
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
        """Test registration with existing email fails."""
        data = UserCreate(
            name="Duplicate User",
            email=test_user.email,
            password="password123",
        )

        with pytest.raises(Exception) as exc_info:
            await auth_service.register(data)

        assert "already registered" in str(exc_info.value.detail)

    async def test_login_success(self, db, test_user):
        """Test successful login."""
        credentials = UserLogin(
            email=test_user.email,
            password="password123",
        )

        result = await auth_service.login(credentials)

        assert result.access_token is not None
        assert result.token_type == "bearer"

    async def test_login_wrong_password(self, db, test_user):
        """Test login with wrong password fails."""
        credentials = UserLogin(
            email=test_user.email,
            password="wrongpassword",
        )

        with pytest.raises(Exception) as exc_info:
            await auth_service.login(credentials)

        assert exc_info.value.status_code == 401

    async def test_login_nonexistent_user(self, db):
        """Test login with nonexistent user fails."""
        credentials = UserLogin(
            email="nonexistent@example.com",
            password="password123",
        )

        with pytest.raises(Exception) as exc_info:
            await auth_service.login(credentials)

        assert exc_info.value.status_code == 401

    async def test_logout(self, db):
        """Test logout returns correct response."""
        result = await auth_service.logout()

        assert result.status == "logged out"

    async def test_get_current_user_data(self, db, test_user):
        result = await auth_service.get_current_user_data(test_user)

        assert result.id == test_user.id
        assert result.email == test_user.email
        assert result.name == test_user.name

    async def test_login_returns_refresh_token(self, db, test_user):
        credentials = UserLogin(email=test_user.email, password="password123")
        result = await auth_service.login(credentials)

        assert result.access_token is not None
        assert result.refresh_token is not None
        assert result.refresh_token != result.access_token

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
