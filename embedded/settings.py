import json
import os

SETTINGS_PATH = "embedded/settings.json"

DEFAULT_SETTINGS = {
    "wifi_ssid": "",
    "wifi_password": ""
}


def file_exists(path):
    try:
        os.stat(path)
        return True
    except OSError:
        return False


def load_settings():
    # Файл отсутствует → создать новый
    if not file_exists(SETTINGS_PATH):
        save_settings(DEFAULT_SETTINGS)
        return DEFAULT_SETTINGS

    try:
        with open(SETTINGS_PATH, "r") as f:
            return json.load(f)
    except:
        # corrupted → overwrite
        save_settings(DEFAULT_SETTINGS)
        return DEFAULT_SETTINGS


def save_settings(data: dict):
    with open(SETTINGS_PATH, "w") as f:
        json.dump(data, f)
