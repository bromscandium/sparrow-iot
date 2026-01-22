from passlib.context import CryptContext
from tortoise import fields, models

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class User(models.Model):
    id = fields.IntField(primary_key=True)
    email = fields.CharField(max_length=255, unique=True)
    password_hash = fields.CharField(max_length=128)
    name = fields.CharField(max_length=100, default="")
    phone = fields.CharField(max_length=20, null=True)
    avatar = fields.CharField(max_length=255, null=True)
    is_active = fields.BooleanField(default=True)
    role = fields.CharField(max_length=10, default="user")
    created_at = fields.DatetimeField(auto_now_add=True)
    devices: fields.ReverseRelation["Device"]
    notifications: fields.ReverseRelation["Notification"]

    def set_password(self, password: str):
        self.password_hash = pwd_context.hash(password)

    def verify_password(self, password: str) -> bool:
        return pwd_context.verify(password, self.password_hash)

    class Meta:
        table = "users"
