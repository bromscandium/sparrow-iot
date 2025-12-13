import os
import json
from embedded.sensors.ds3231 import RTCManager
from embedded.boot import load_settings

class State:
    def __init__(self, fsm):
        self.fsm = fsm

    def run(self):
        raise NotImplementedError("run() must be implemented in state class")

    def next(self, state_name):
        self.fsm.change_state(state_name)


class FSM:
    def __init__(self):
        self.states = {}
        self.current_state = None
        self.settings = self.load_settings()
        
        # RTCManager
        try:
            self.rtc = RTCManager()
            print("[FSM] RTCManager initialized")
        except Exception as e:
            print("[FSM] RTC initialization error:", e)
        
        
    def load_settings(self):
        if "settings.json" not in os.listdir("embedded"):
            return {}

        try:
            with open("embedded/settings.json", "r") as f:
                return json.load(f)
        except:
            return {}


    def add_state(self, name, state_obj):
        self.states[name] = state_obj


    def change_state(self, name):
        print(f"\n→ Переход в состояние: {name}")
        self.current_state = self.states[name]


    def run(self):
        while True:
            self.current_state.run()
