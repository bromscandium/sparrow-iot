import time
from machine import Pin
from embedded.fsm import State


button = Pin(20, Pin.IN, Pin.PULL_UP)


def wait_press_state():
    start = time.time()
    press_start = None
    hold = 0

    while time.time() - start < 10:      
        if button.value() == 0:           
            if press_start is None:
                press_start = time.time()  
        else:                            
            if press_start is not None:
                hold = time.time() - press_start
                break                   
        time.sleep(0.01)

    if hold >= 6:
        return 2
    elif hold >= 3:
        return 1
    else:
        return 3
    
    
class Init(State):
    def run(self):
        print("Initializing")

        press_state = wait_press_state()

        if press_state == 2:
            self.next("factory_reset")
        elif press_state == 1:
            self.next("configuration")
        else:
            self.next("diagnostics")
