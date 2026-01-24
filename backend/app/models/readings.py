from tortoise import fields, models


class SensorReading(models.Model):
    id = fields.IntField(primary_key=True)
    sensor = fields.ForeignKeyField(
        "models.Sensor", related_name="readings", on_delete=fields.CASCADE
    )
    value = fields.FloatField()
    raw_payload = fields.TextField(null=True)
    timestamp = fields.DatetimeField(auto_now_add=True)

    class Meta:
        table = "sensor_readings"
        indexes = [("sensor_id",), ("sensor_id", "timestamp")]
