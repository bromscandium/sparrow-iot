from embedded.fsm import State
import os

class FactoryReset(State):
    def run(self):
        print("[FACTORY RESET] Выполняем сброс устройства к заводским настройкам...")

        try:
            if "settings.json" in os.listdir():
                os.remove("settings.json")
                print("[FACTORY RESET] settings.json удалён")
        except Exception as e:
            print("[FACTORY RESET] Ошибка удаления настроек:", e)

        # Здесь позже:
        #  - очистка логов
        #  - сброс датчиков
        #  - сброс Wi-Fi настроек
        #  - сброс счётчиков batch и т.д.

        print("[FACTORY RESET] Сброс завершён → Init")
        self.next("init")
