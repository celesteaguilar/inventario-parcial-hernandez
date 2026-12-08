from django.db import models


class Categoria(models.Model):
    nombre = models.CharField(max_length=100)

    def __str__(self):
        return self.nombre


class Producto(models.Model):

    UNIDADES = [
        ('unidad', 'Unidad'),
        ('caja', 'Caja'),
        ('kg', 'Kilogramo'),
    ]

    nombre = models.CharField(max_length=100)
    cantidad = models.PositiveIntegerField(default=0)

    precio = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    unidad = models.CharField(
        max_length=6,
        choices=UNIDADES,
        default='unidad'
    )

    categoria = models.ForeignKey(
        Categoria,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name='productos'
    )

    def __str__(self):
        return self.nombre