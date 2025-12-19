from embedded.fsm import State

class Diagnostics(State):
    def run(self):
        print("[DIAGNOSTICS] Checking sensors and internal state...")

        diagnostics_ok = True
        diagnostics_error = False

        if diagnostics_error:
            print("[DIAGNOSTICS] Error detected → switching to Error")
            self.next("error")

        elif diagnostics_ok:
            print("[DIAGNOSTICS] All systems OK → Measurement")
            self.next("operation")

        else:
            print("[DIAGNOSTICS] Running diagnostics again...")
            self.next("diagnostics")
