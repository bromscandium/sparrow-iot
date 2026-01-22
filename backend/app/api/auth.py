from fastapi import APIRouter, Depends
from app.models import User
from app.schemas.auth import UserCreate, UserLogin, TokenResponse, RefreshRequest
from app.schemas.users import UserRead
from app.schemas.common import LogoutResponse
from app.dependencies.auth import get_current_user
from app.services import auth as auth_service

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/register", response_model=UserRead)
async def register(user_data: UserCreate):
    return await auth_service.register(user_data)


@router.post("/login", response_model=TokenResponse)
async def login(credentials: UserLogin):
    return await auth_service.login(credentials)


@router.post("/refresh", response_model=TokenResponse)
async def refresh(data: RefreshRequest):
    return await auth_service.refresh(data.refresh_token)


@router.post("/logout", response_model=LogoutResponse)
async def logout():
    return await auth_service.logout()


@router.get("/me", response_model=UserRead)
async def get_me(current_user: User = Depends(get_current_user)):
    return await auth_service.get_current_user_data(current_user)
