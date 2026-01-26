from embedded.fsm import State
import time

class Sleep(State):
    def run(self):
        print("[SLEEP] Sleeping...")
        time.sleep(5)
        self.next("operation")
