import aiosmtplib
from email.message import EmailMessage
from app.config import settings


async def send_email(to_email: str, subject: str, body: str) -> bool:
    if not settings.SMTP_HOST:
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

        await aiosmtplib.send(
            message,
            hostname=settings.SMTP_HOST,
            port=settings.SMTP_PORT,
            use_tls=True,
            username=settings.SMTP_USER,
            password=settings.SMTP_PASSWORD,
        )
        return True
    except Exception as e:
        return False