wifi_status = "idle"

def set_wifi_status(status):
    global wifi_status
    wifi_status = status

def get_wifi_status():
    return wifi_status


ap_initialized = False

def mark_ap_initialized(state: bool):
    global ap_initialized
    ap_initialized = state

def is_ap_initialized():
    return ap_initialized