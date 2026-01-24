from fastapi import APIRouter, Depends, Request
from app.models import User
from app.schemas.auth import UserCreate, UserLogin, TokenResponse, RefreshRequest
from app.schemas.users import UserRead
from app.schemas.common import LogoutResponse
from app.dependencies.auth import get_current_user
from app.services import auth as auth_service
from app.utils.rate_limit import limiter

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/register", response_model=UserRead)
@limiter.limit("5/minute")
async def register(request: Request, user_data: UserCreate):
    return await auth_service.register(user_data)


@router.post("/login", response_model=TokenResponse)
@limiter.limit("10/minute")
async def login(request: Request, credentials: UserLogin):
    return await auth_service.login(credentials)


@router.post("/refresh", response_model=TokenResponse)
@limiter.limit("30/minute")
async def refresh(request: Request, data: RefreshRequest):
    return await auth_service.refresh(data.refresh_token)


@router.post("/logout", response_model=LogoutResponse)
async def logout():
    return await auth_service.logout()


@router.get("/me", response_model=UserRead)
async def get_me(current_user: User = Depends(get_current_user)):
    return await auth_service.get_current_user_data(current_user)
