from tortoise import fields, models


class Sensor(models.Model):
    id = fields.IntField(primary_key=True)
    name = fields.CharField(max_length=100)
    device = fields.ForeignKeyField(
        "models.Device", related_name="sensors", on_delete=fields.CASCADE
    )
    type = fields.CharField(max_length=50, default="generic")
    unit = fields.CharField(max_length=20, default="")
    current_value = fields.FloatField(null=True)
    status = fields.CharField(max_length=20, default="normal")
    min_value = fields.FloatField(null=True)
    max_value = fields.FloatField(null=True)
    icon = fields.CharField(max_length=50, default="")
    color = fields.CharField(max_length=20, default="")
    enabled = fields.BooleanField(default=True)
    last_updated = fields.DatetimeField(null=True)

    readings: fields.ReverseRelation["SensorReading"]

    class Meta:
        table = "sensors"
