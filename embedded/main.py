from embedded.fsm import FSM

from embedded.states.init import Init
from embedded.states.configuration import Configuration
from embedded.states.commissioning import Commissioning
from embedded.states.diagnostics import Diagnostics
# from embedded.states.operation import Operation
# from embedded.states.connect_network import ConnectNetwork
# from embedded.states.publish_data import PublishData
# from embedded.states.ota import OTA
# from embedded.states.sleep import Sleep
# from embedded.states.error import Error
from embedded.states.factory_reset import FactoryReset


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
