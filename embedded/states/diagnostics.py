from embedded.fsm import State

class Diagnostics(State):
    def run(self):
        print("[DIAGNOSTICS] Проверка датчиков и внутреннего состояния...")

        diagnostics_ok = True
        diagnostics_error = False

        if diagnostics_error:
            print("[DIAGNOSTICS] Обнаружена ошибка → переход в Error")
            self.next("error")

        elif diagnostics_ok:
            print("[DIAGNOSTICS] Все системы в норме → Measurement")
            self.next("operation")

        else:
            print("[DIAGNOSTICS] Повторная диагностика...")
            self.next("diagnostics")
