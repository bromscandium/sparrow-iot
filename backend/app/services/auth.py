from fastapi import HTTPException
from app.models import User
from app.schemas.auth import UserCreate, UserLogin, TokenResponse
from app.schemas.users import UserRead
from app.schemas.common import LogoutResponse
from app.utils.jwt import create_token, decode_token, TokenType
from app.services import users as user_service


async def register(data: UserCreate) -> UserRead:
    existing = await user_service.get_by_email(data.email)
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user = await user_service.create(data)
    return UserRead(
        id=user.id,
        email=user.email,
        name=user.name,
        phone=user.phone,
        avatar=user.avatar,
        role=user.role,
        created_at=user.created_at,
    )


async def login(credentials: UserLogin) -> TokenResponse:
    user = await user_service.get_by_email(credentials.email)
    if not user or not await user_service.verify_password(user, credentials.password):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    access_token = create_token({"sub": str(user.id)}, TokenType.ACCESS)
    refresh_token = create_token({"sub": str(user.id)}, TokenType.REFRESH)
    return TokenResponse(access_token=access_token, refresh_token=refresh_token)


async def refresh(refresh_token: str) -> TokenResponse:
    payload = decode_token(refresh_token, TokenType.REFRESH)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid refresh token")

    user_id = payload.get("sub")
    user = await user_service.get_by_id(int(user_id))
    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    access_token = create_token({"sub": str(user.id)}, TokenType.ACCESS)
    new_refresh_token = create_token({"sub": str(user.id)}, TokenType.REFRESH)
    return TokenResponse(access_token=access_token, refresh_token=new_refresh_token)


async def logout() -> LogoutResponse:
    return LogoutResponse()


async def get_current_user_data(user: User) -> UserRead:
    return UserRead(
        id=user.id,
        email=user.email,
        name=user.name,
        phone=user.phone,
        avatar=user.avatar,
        role=user.role,
        created_at=user.created_at,
    )

