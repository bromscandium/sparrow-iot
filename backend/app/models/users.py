from tortoise import fields, models
from app.utils import hash_password, verify_password


class User(models.Model):
    id = fields.IntField(primary_key=True)
    email = fields.CharField(max_length=255, unique=True)
    password_hash = fields.CharField(max_length=128)
    name = fields.CharField(max_length=100, default="")
    role = fields.CharField(max_length=20, default="user")

    created_at = fields.DatetimeField(auto_now_add=True)
    last_update_at = fields.DatetimeField(auto_now_add=True)

    devices: fields.ReverseRelation["Device"]
    notifications: fields.ReverseRelation["Notification"]

    def set_password(self, password: str):
        self.password_hash = hash_password(password)

    def check_password(self, password: str) -> bool:
        return verify_password(password, self.password_hash)

    class Meta:
        table = "users"
