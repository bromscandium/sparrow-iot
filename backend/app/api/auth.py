# app/api/auth.py
from fastapi import APIRouter, Depends, HTTPException, status
from app.models.models import User
from app.schemas.auth import UserCreate, UserLogin, UserRead
from app.utils.jwt_ import create_access_token
from app.dependencies.auth import get_current_user

router = APIRouter(prefix="/api/auth")


@router.post("/register", response_model=UserRead)
async def register(user_data: UserCreate):
    existing = await User.get_or_none(email=user_data.email)
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user = User(email=user_data.email)
    user.set_password(user_data.password)
    await user.save()
    return UserRead(id=user.id, email=user.email, role=user.role)


@router.post("/login")
async def login(user_data: UserLogin):
    user = await User.get_or_none(email=user_data.email)
    if not user or not user.verify_password(user_data.password):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token({"user_id": user.id})
    return {"access_token": token, "token_type": "bearer"}


@router.get("/me", response_model=UserRead)
async def get_me(current_user: User = Depends(get_current_user)):
    return UserRead(id=current_user.id, email=current_user.email, role=current_user.role)
