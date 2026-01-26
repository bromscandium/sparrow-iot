from machine import ADC, Pin

class GasSensors:
    def __init__(self):
        self.mq9_analog = ADC(Pin(27))   # MQ-9 AOUT on GP27 (ADC1)
        self.mq5_analog = ADC(Pin(28))   # MQ-5 AOUT on GP28 (ADC2)
        
        self.mq9_digital = Pin(26, Pin.IN)  # MQ-9 DOUT on GP26
        self.mq5_digital = Pin(7, Pin.IN)   # MQ-5 DOUT on GP7
        
        print("[GAS] Sensors initialized")
    
    def read_mq9(self):
        analog_value = self.mq9_analog.read_u16()  # 0-65535
        
        return {
            "analog": analog_value,
            "gas_type": "CO/Combustible"
        }
    
    def read_mq5(self):
        analog_value = self.mq5_analog.read_u16()  # 0-65535 
        
        return {
            "analog": analog_value,
            "gas_type": "LPG/Natural Gas"
        }
    
    def read_all(self):
        mq9 = self.read_mq9()
        mq5 = self.read_mq5()
        
        return {
            "mq9": mq9,
            "mq5": mq5
        }
