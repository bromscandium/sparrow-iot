from bp.fsm import FSM

from bp.states.init import Init
from bp.states.configuration import Configuration
from bp.states.commissioning import Commissioning
from bp.states.diagnostics import Diagnostics
# from bp.states.operation import Operation
# from bp.states.connect_network import ConnectNetwork
# from bp.states.publish_data import PublishData
# from bp.states.ota import OTA
# from bp.states.sleep import Sleep
# from bp.states.error import Error
from bp.states.factory_reset import FactoryReset


def create_fsm():
    fsm = FSM()

    fsm.add_state("init", Init(fsm))
    fsm.add_state("configuration", Configuration(fsm))
    fsm.add_state("commissioning", Commissioning(fsm))
    fsm.add_state("diagnostics", Diagnostics(fsm))
    # fsm.add_state("operation", Operation(fsm))
    # fsm.add_state("connect_network", ConnectNetwork(fsm))
    # fsm.add_state("publish_data", PublishData(fsm))
    # fsm.add_state("ota", OTA(fsm))
    # fsm.add_state("sleep", Sleep(fsm))
    # fsm.add_state("error", Error(fsm))
    fsm.add_state("factory_reset", FactoryReset(fsm))

    fsm.change_state("init")
    return fsm


if __name__ == "__main__":
    fsm = create_fsm()
    fsm.run()
