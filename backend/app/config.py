from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    BACKEND_HOST: str
    BACKEND_PORT: int
    FRONTEND_URL: str

    POSTGRES_USER: str
    POSTGRES_PASSWORD: str
    POSTGRES_DB: str
    POSTGRES_HOST: str
    POSTGRES_PORT: int = 5432

    SECRET_KEY: str

    HIVEMQ_BROKER: str
    HIVEMQ_PORT: int = 8883
    HIVEMQ_USER: str
    HIVEMQ_PASSWORD: str
    MQTT_TOPIC_PREFIX: str

    SMTP_HOST: str = ""
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    SMTP_FROM: str = ""

    CORS_ORIGINS: str = ""  # Additional CORS origins, comma-separated

    @property
    def allowed_origins(self) -> list[str]:
        origins = [self.FRONTEND_URL]
        if self.CORS_ORIGINS:
            origins.extend([o.strip() for o in self.CORS_ORIGINS.split(",") if o.strip()])
        return origins


settings = Settings()
