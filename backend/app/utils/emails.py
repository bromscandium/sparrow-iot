import aiosmtplib
from email.message import EmailMessage
from app.config import settings
from app.utils.logger import get_logger

logger = get_logger(__name__)


async def send_email(to_email: str, subject: str, body: str) -> bool:
    if not settings.SMTP_HOST:
        logger.warning("SMTP_HOST not configured, skipping email")
        return False

    try:
        message = EmailMessage()
        message["From"] = settings.SMTP_FROM
        message["To"] = to_email
        message["Subject"] = subject
        message.add_alternative(f"""
        <html>
          <body>
            <h2>Alert</h2>
            <p>{body}</p>
          </body>
        </html>
        """, subtype="html")

        # Port 587 uses STARTTLS, port 465 uses direct TLS
        use_tls = settings.SMTP_PORT == 465
        start_tls = settings.SMTP_PORT == 587

        await aiosmtplib.send(
            message,
            hostname=settings.SMTP_HOST,
            port=settings.SMTP_PORT,
            use_tls=use_tls,
            start_tls=start_tls,
            username=settings.SMTP_USER,
            password=settings.SMTP_PASSWORD,
        )
        logger.info(f"Email sent to {to_email}")
        return True
    except Exception as e:
        logger.error(f"Failed to send email to {to_email}: {e}")
        return False