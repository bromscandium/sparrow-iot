from fastapi import HTTPException
from app.models import User
from app.schemas.users import UserCreate, UserUpdate, UserRead
from app.schemas.common import DeletedResponse


async def get_by_id(user_id: int) -> User | None:
    return await User.get_or_none(id=user_id)


async def get_by_email(email: str) -> User | None:
    return await User.get_or_none(email=email)


async def get_all() -> list[User]:
    return await User.all()


async def create(data: UserCreate) -> User:
    user = User(email=data.email, name=data.name)
    user.set_password(data.password)
    await user.save()
    return user


async def update(user_id: int, data: UserUpdate) -> User | None:
    user = await User.get_or_none(id=user_id)
    if not user:
        return None

    update_data = data.model_dump(exclude_unset=True)

    # Handle password separately (needs hashing)
    if "password" in update_data:
        user.set_password(update_data.pop("password"))

    for field, value in update_data.items():
        setattr(user, field, value)

    await user.save()
    return user


async def delete(user_id: int) -> bool:
    user = await User.get_or_none(id=user_id)
    if not user:
        return False
    await user.delete()
    return True


async def verify_password(user: User, password: str) -> bool:
    return user.check_password(password)


def _to_user_read(user: User) -> UserRead:
    return UserRead(
        id=user.id,
        email=user.email,
        name=user.name,
        role=user.role,
        created_at=user.created_at,
    )


async def list_all(current_user: User) -> list[UserRead]:
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")

    users = await get_all()
    return [_to_user_read(u) for u in users]


async def get_by_id_for_user(user_id: int, current_user: User) -> UserRead:
    if current_user.role != "admin" and current_user.id != user_id:
        raise HTTPException(status_code=403, detail="Access denied")

    user = await get_by_id(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return _to_user_read(user)


async def update_for_user(user_id: int, data: UserUpdate, current_user: User) -> UserRead:
    if current_user.role != "admin" and current_user.id != user_id:
        raise HTTPException(status_code=403, detail="Access denied")

    user = await update(user_id, data)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return _to_user_read(user)


async def delete_by_admin(user_id: int, current_user: User) -> DeletedResponse:
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")

    deleted = await delete(user_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="User not found")

    return DeletedResponse()
