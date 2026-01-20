# Use full Python image (includes build tools)
FROM python:3.11

WORKDIR /backend

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY ./backend /backend
COPY ./wait-for-it.sh /backend/wait-for-it.sh

RUN chmod +x /backend/wait-for-it.sh

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
