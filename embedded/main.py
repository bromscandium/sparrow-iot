from embedded.fsm import FSM
from embedded.sensors.motor_manager import get_motor_manager
from embedded.sensors.led_manager import get_led_manager

from embedded.states.init import Init
from embedded.states.configuration import Configuration
from embedded.states.commissioning import Commissioning
from embedded.states.diagnostics import Diagnostics
from embedded.states.operation import Operation
from embedded.states.connect_network import ConnectNetwork
from embedded.states.publish_data import PublishData
from embedded.states.sleep import Sleep
from embedded.states.error import Error
from embedded.states.factory_reset import FactoryReset
import sys


def create_fsm():
    fsm = FSM()

    fsm.add_state("init", Init(fsm))
    fsm.add_state("configuration", Configuration(fsm))
    fsm.add_state("commissioning", Commissioning(fsm))
    fsm.add_state("diagnostics", Diagnostics(fsm))
    fsm.add_state("operation", Operation(fsm))
    fsm.add_state("connect_network", ConnectNetwork(fsm))
    fsm.add_state("publish_data", PublishData(fsm))
    fsm.add_state("sleep", Sleep(fsm))
    fsm.add_state("error", Error(fsm))
    fsm.add_state("factory_reset", FactoryReset(fsm))

    fsm.change_state("init")
    return fsm


def cleanup():
    try:
        motor_manager = get_motor_manager()
        motor_manager.stop()
        print("[CLEANUP] Motor stopped")
    except Exception as e:
        print(f"[CLEANUP] Error stopping motor: {e}")

    try:
        led_manager = get_led_manager()
        led_manager.turn_off_all()
        print("[CLEANUP] LEDs turned off")
    except Exception as e:
        print(f"[CLEANUP] Error turning off LEDs: {e}")


if __name__ == "__main__":
    try:
        fsm = create_fsm()
        fsm.run()
    except KeyboardInterrupt:
        print("\n[MAIN] Program interrupted by user")
        cleanup()
        sys.exit(0)
    except Exception as e:
        print(f"[MAIN] Error: {e}")
        cleanup()
        sys.exit(1)
