"""Application configuration via environment variables."""

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_prefix="APP_",
        extra="ignore",
    )

    # App
    debug: bool = False
    app_name: str = "装好家 API"

    # Database
    database_url: str = "postgresql+asyncpg://app:localdev@localhost:5432/zhuanghaojia"

    # Redis
    redis_url: str = "redis://localhost:6379/0"

    # JWT
    jwt_secret: str = "change-me-in-production"
    jwt_algorithm: str = "HS256"
    jwt_expire_minutes: int = 10080  # 7 days

    # Aliyun SMS
    aliyun_access_key: str = ""
    aliyun_access_secret: str = ""
    aliyun_sms_sign_name: str = "装好家"
    aliyun_sms_template_code: str = ""

    # Aliyun OSS
    oss_access_key: str = ""
    oss_access_secret: str = ""
    oss_endpoint: str = "oss-cn-beijing.aliyuncs.com"
    oss_bucket_name: str = "zhuanghaojia"

    # CORS
    cors_origins: list[str] = ["http://localhost:3000", "exp://localhost:8081"]

    # Sentry
    sentry_dsn: str = ""
    sentry_traces_sample_rate: float = 0.1


@lru_cache
def get_settings() -> Settings:
    return Settings()
