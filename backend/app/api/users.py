from fastapi import APIRouter, Depends
from app.models import User
from app.schemas.users import UserRead, UserUpdate, UserReadAll
from app.schemas.common import DeletedResponse
from app.dependencies.auth import get_current_user
from app.services import users as user_service

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("/", response_model=UserReadAll)
async def list_users(current_user: User = Depends(get_current_user)):
    return await user_service.list_all(current_user)


@router.get("/{user_id}", response_model=UserRead)
async def get_user(user_id: int, current_user: User = Depends(get_current_user)):
    return await user_service.get_by_id_for_user(user_id, current_user)


@router.put("/{user_id}", response_model=UserRead)
async def update_user(
    user_id: int,
    data: UserUpdate,
    current_user: User = Depends(get_current_user),
):
    return await user_service.update_for_user(user_id, data, current_user)


@router.delete("/{user_id}", response_model=DeletedResponse)
async def delete_user(user_id: int, current_user: User = Depends(get_current_user)):
    return await user_service.delete_by_admin(user_id, current_user)
