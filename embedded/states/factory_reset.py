from embedded.fsm import State
import os

class FactoryReset(State):
    def run(self):
        print("[FACTORY RESET] Performing device factory reset...")

        try:
            if "settings.json" in os.listdir():
                os.remove("settings.json")
                print("[FACTORY RESET] settings.json deleted")
        except Exception as e:
            print("[FACTORY RESET] Settings deletion error:", e)

        # TODO later:
        #  - clear logs
        #  - reset sensors
        #  - reset Wi-Fi settings
        #  - reset batch counters etc.

        print("[FACTORY RESET] Reset completed → Init")
        self.next("init")
