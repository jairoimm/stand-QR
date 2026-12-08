import os
import qrcode

# --- CONFIGURACIÓN ---
URL_BASE = "https://proyecto-qr-67ddc.web.app/?id="
INICIO = 1
FIN = 50  # Genera desde el 001 hasta el 050
CARPETA_SALIDA = "qr_lote"

os.makedirs(CARPETA_SALIDA, exist_ok=True)

for numero in range(INICIO, FIN + 1):
    # Formatea el número a 3 dígitos (ej: 1 -> "001")
    codigo_id = f"{numero:03d}"
    url_completa = f"{URL_BASE}{codigo_id}"

    # Configura el QR en alta calidad para impresión
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_H, # Alta tolerancia a fallos (ideal si agregas logo)
        box_size=20,  # Tamaño grande para impresión nítida
        border=2,     # Margen blanco limpio alrededor
    )
    qr.add_data(url_completa)
    qr.make(fit=True)

    img = qr.make_image(fill_color="black", back_color="white")
    ruta_archivo = os.path.join(CARPETA_SALIDA, f"stand_{codigo_id}.png")
    img.save(ruta_archivo)

print(f"¡Listo! Se generaron {FIN - INICIO + 1} códigos QR en la carpeta '{CARPETA_SALIDA}/'.")
