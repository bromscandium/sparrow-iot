import json
import os

SETTINGS_PATH = "embedded/settings.json"

DEFAULT_SETTINGS = {
    "wifi_ssid": "",
    "wifi_password": "",
    "mqtt_server": "",
    "mqtt_port": "",
    "mqtt_user": "",
    "mqtt_password": "",
    "mqtt_ssl": False,
    "mqtt_cert": None
}


def file_exists(path):
    try:
        os.stat(path)
        return True
    except OSError:
        return False


def load_settings():
    if not file_exists(SETTINGS_PATH):
        save_settings(DEFAULT_SETTINGS)
        return DEFAULT_SETTINGS

    try:
        with open(SETTINGS_PATH, "r") as f:
            return json.load(f)
    except:
        save_settings(DEFAULT_SETTINGS)
        return DEFAULT_SETTINGS


def save_settings(data: dict):
    with open(SETTINGS_PATH, "w") as f:
        json.dump(data, f)
