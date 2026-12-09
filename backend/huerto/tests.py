import uuid
from django.test import TransactionTestCase
from .models import *
from datetime import date, datetime
from decimal import Decimal
from django.db import connection, IntegrityError

class CultivoCompletoModelsTest(TransactionTestCase):
    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        prev_autocommit = connection.get_autocommit()
        connection.set_autocommit(True)
        try:
            with connection.cursor() as cursor:
                cursor.execute("""
                    CREATE TABLE IF NOT EXISTS usuarios(
                    id_usuarios INT AUTO_INCREMENT PRIMARY KEY,
                    username VASRCHAR(50) NOT NULL UNIQUE,
                    email VARCHAR(100) NOT NULL UNIQUE,
                    password VARCHAR(128) NOT NULL,
                    rol VARCHAR (20) NULL,
                    fecha_registro DATETIME(6) NOT NULL
                    );
                """)
                cursor.execute("""
                    CREATE TABLE IF NOT EXISTS cultivos(
                    id_cultivos INT AUTO_INCREMENT PRIMARY KEY,
                    usuario_id INT NOT NULL,
                    nombre_tipo VARCHAR(100) NOT NULL,
                    ubicacion_torre VARCHAR(100) NOT NULL,
                    fecha_siembra DATE NOT NULL,
                    fecha_estimada_cosecha DATE NULL,
                    estado VARCHAR (30) NULL,
                    CONSTRAINT fk_cultivos_usuario
                    FOREING KEY (usuario_id) REFERENCES usuarios (id_usuarios)
                    );
                """)
        finally:
            connection.set_autocommit(prev_autocommit)
    def setUp(self):
        sufijo = uuid.uuid4().hex[:8]

        self.usuario = Usuarios.objects.create(
            username=f"ema_{sufijo}",
            email="ema@gmail.com",
            password="12345",
            rol="Administrador",
        )
        self.cultivo = Cultivos.objects.create(
            usuario = self.usuario,
            nombre_tipo="Lechuga",
            ubicacion_torre="Torre a - Nivel 1",
            fecha_siembra=date(2026,10,28),
            fecha_estimada_cosecha=date(2026,10,31),
            estado="En Crecimiento",
        )
    def test_creacion_usuario(self):
        self.assertTrue(self.usuario.username.startswith("ema"))
        self.assertEqual(self.usuario.rol, "Administrador")
        self.assertIsNotNone(self.usuario.id_usuarios)

        def test_creacion_cultivo(self):
            self.assertEqual(self.cultivo.nombre_tipo, "Lechuga Hidroponica")
            self.assertEqual(self.cultivo.usuario, self.usuario)
            self.assertIsNotNone(self.cultivo.estado, "En Crecimiento")
            self.assertIsNotNone(self.cultivo.id_cultivos)

        def test_error_username_duplicado(self):
            with self.assertRaises(IntegrityError):
                Usuarios.objects.create(
                    username =self.usuario.username, 
                    email="ema@gmail.com",
                    password="12345",
                    rol="Empleado",
                )

        def test_creacion_riego(self):
            self.riego=RegistrosRiego.objects.create(
            
                cultivos= self.cultivo,
                fecha_hora=(2026,11,14),
                litros_agua=1.200,
                observaciones=" "
            )
            self.assertEqual(self.riego.cultivos, self.cultivo)
            self.assertEqual(self.riego.litros_agua,1.200)
            self.assertIsNotNone(self.riego.id_riego)

        def test_creacion_cosecha(self):
            self.cosecha= Cosechas.objects.create(
                cultivo= self.cultivo,
                fecha_cosecha="date(2026,11,19)",
                peso_total_Kg=1.70,
                calidad="Deficiente",
                observaciones=" "
            )
            self.assertEqual(self.cosecha.cultivo, self.cultivo)
            self.assertEqual(self.cosecha.peso_total_Kg,1.70)
            self.assertEqual(self.cosecha.calidad,"Deficiente")
            self.assertIsNotNone(self.cosecha.id_cosecha)
