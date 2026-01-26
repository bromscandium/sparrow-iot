from polyfactory.factories.pydantic_factory import ModelFactory
from app.schemas.auth import UserCreate, UserLogin
from app.schemas.users import UserUpdate
from app.schemas.devices import DeviceCreate, DeviceUpdate
from app.schemas.sensors import SensorCreate, SensorUpdate
from app.schemas.notifications import NotificationCreate


class UserCreateFactory(ModelFactory):
    __model__ = UserCreate

    @classmethod
    def name(cls) -> str:
        return cls.__faker__.name()

    @classmethod
    def email(cls) -> str:
        return cls.__faker__.email()

    @classmethod
    def password(cls) -> str:
        return cls.__faker__.password(length=12)


class UserLoginFactory(ModelFactory):
    __model__ = UserLogin

    @classmethod
    def email(cls) -> str:
        return cls.__faker__.email()

    @classmethod
    def password(cls) -> str:
        return cls.__faker__.password(length=12)


class UserUpdateFactory(ModelFactory):
    __model__ = UserUpdate

    @classmethod
    def name(cls) -> str:
        return cls.__faker__.name()


class DeviceCreateFactory(ModelFactory):
    __model__ = DeviceCreate

    @classmethod
    def name(cls) -> str:
        return cls.__faker__.word() + " Device"

    @classmethod
    def location(cls) -> str:
        return cls.__faker__.city()


class DeviceUpdateFactory(ModelFactory):
    __model__ = DeviceUpdate

    @classmethod
    def name(cls) -> str:
        return cls.__faker__.word() + " Updated Device"


class SensorCreateFactory(ModelFactory):
    __model__ = SensorCreate

    @classmethod
    def name(cls) -> str:
        return cls.__faker__.word() + " Sensor"

    @classmethod
    def type(cls) -> str:
        return "temperature"

    @classmethod
    def unit(cls) -> str:
        return "°C"


class SensorUpdateFactory(ModelFactory):
    __model__ = SensorUpdate

    @classmethod
    def name(cls) -> str:
        return cls.__faker__.word() + " Updated Sensor"


class NotificationCreateFactory(ModelFactory):
    __model__ = NotificationCreate

    @classmethod
    def message(cls) -> str:
        return cls.__faker__.sentence()