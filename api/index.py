from fastapi import FastAPI, UploadFile, File, Form, Request, APIRouter
from fastapi.responses import JSONResponse, Response
from fastapi.middleware.cors import CORSMiddleware
from io import BytesIO
from PIL import Image
import requests
from user_agents import parse
from fpdf import FPDF

app = FastAPI(title="Toolday API (Serverless)", version="3.0.0")

# CORS middleware untuk diakses dari frontend React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# APIRouter agar routing bisa diakses dengan atau tanpa prefix /api
router = APIRouter()

@router.get("/")
def read_root():
    return {"message": "Toolday Python API is running on Vercel Serverless!"}

# ==========================================
# 1. NETWORK TOOLS
# ==========================================

@router.api_route("/network/get-ip.php", methods=["GET", "POST"])
def get_ip(request: Request):
    ip = request.headers.get("x-forwarded-for", request.client.host)
    if ip and "," in ip:
        ip = ip.split(",")[0].strip()
    
    geo = {
        'ip': ip, 'country': '', 'city': '', 'region': '',
        'isp': '', 'timezone': '', 'lat': '', 'lon': ''
    }
    
    try:
        # Fetch geolokasi dengan timeout yang aman untuk Vercel (5 detik)
        r = requests.get(f"http://ip-api.com/json/{ip}?fields=status,message,country,regionName,city,timezone,isp,lat,lon,query", timeout=5)
        if r.status_code == 200:
            data = r.json()
            if data.get('status') == 'success':
                geo.update({
                    'ip': data.get('query', ip),
                    'country': data.get('country', ''),
                    'city': data.get('city', ''),
                    'region': data.get('regionName', ''),
                    'isp': data.get('isp', ''),
                    'timezone': data.get('timezone', ''),
                    'lat': data.get('lat', ''),
                    'lon': data.get('lon', '')
                })
    except Exception:
        pass
        
    return JSONResponse(content=geo)

@router.api_route("/network/user-agent.php", methods=["GET", "POST"])
def get_user_agent(request: Request):
    ua_string = request.headers.get("user-agent", "Unknown")
    user_agent = parse(ua_string)
    return JSONResponse(content={
        'user_agent': ua_string,
        'browser': user_agent.browser.family,
        'browser_version': user_agent.browser.version_string,
        'os': f"{user_agent.os.family} {user_agent.os.version_string}".strip(),
        'device': user_agent.device.family
    })

# ==========================================
# 2. MEDIA PROCESS (IMAGE)
# Menggunakan Pillow (PIL), dieksekusi di RAM (stateless), tanpa simpan file di disk
# ==========================================

def convert_image(file_bytes: bytes, filename: str, target_format: str, quality: int = 90):
    try:
        img = Image.open(BytesIO(file_bytes))
        target_format = target_format.upper()
        
        # Penanganan format JPEG (tidak mendukung transparansi)
        if target_format in ["JPEG", "JPG"]:
            if img.mode in ("RGBA", "LA", "P"):
                bg = Image.new("RGB", img.size, (255, 255, 255))
                if img.mode == "P":
                    img = img.convert("RGBA")
                mask = img.split()[3] if len(img.split()) == 4 else None
                bg.paste(img, mask=mask)
                img = bg
            else:
                img = img.convert("RGB")
                
        output = BytesIO()
        save_kwargs = {}
        if target_format in ["JPEG", "JPG"]:
            save_kwargs["quality"] = quality
            target_format = "JPEG"
        elif target_format == "WEBP":
            save_kwargs["quality"] = quality
            
        img.save(output, format=target_format, **save_kwargs)
        output.seek(0)
        
        base_name = filename.rsplit('.', 1)[0] if '.' in filename else filename
        ext = target_format.lower()
        if ext == "jpeg": ext = "jpg"
        
        return Response(
            content=output.getvalue(),
            media_type=f"image/{ext}",
            headers={'Content-Disposition': f'attachment; filename="{base_name}.{ext}"'}
        )
    except Exception as e:
        return JSONResponse(content={'status': 'error', 'message': f'Gagal memproses gambar: {str(e)}'})

@router.post("/media-process/jpg-to-png.php")
async def jpg_to_png(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(('.jpg', '.jpeg')):
        return JSONResponse(content={'status': 'error', 'message': 'Format harus JPG/JPEG.'})
    return convert_image(await file.read(), file.filename, "PNG")

@router.post("/media-process/png-to-jpg.php")
async def png_to_jpg(file: UploadFile = File(...)): 
    return convert_image(await file.read(), file.filename, "JPEG", 90)

@router.post("/media-process/webp-to-jpg.php")
async def webp_to_jpg(file: UploadFile = File(...)):
    return convert_image(await file.read(), file.filename, "JPEG", 90)

@router.post("/media-process/image-converter.php")
async def image_converter(file: UploadFile = File(...), format: str = Form("png")):
    return convert_image(await file.read(), file.filename, format, 90)

# ==========================================
# 3. DOCUMENT CONVERT
# ==========================================

# ==========================================
# 4. UNSUPPORTED ENDPOINTS (VERCEL LIMITS)
# Dibuat dinamis menggunakan lambda capture agar pesan akurat
# ==========================================

def unsupported(message: str):
    return JSONResponse(content={'status': 'unsupported', 'message': message})

unsupported_routes = [
    ("/document-convert/pdf-to-word.php", "Konversi PDF ke Word membutuhkan LibreOffice, yang melebihi batas ukuran fungsi Vercel (250MB)."),
    ("/document-convert/word-to-pdf.php", "Konversi Word ke PDF membutuhkan dependensi berat yang tidak didukung Vercel Serverless."),
    ("/document-convert/excel-to-pdf.php", "Konversi Excel ke PDF membutuhkan engine kompleks yang memicu timeout di Vercel."),
    ("/document-convert/ppt-to-pdf.php", "Konversi PPT ke PDF membutuhkan engine grafis yang tidak tersedia di environment Vercel."),
    ("/document-convert/url-to-pdf.php", "Konversi Web ke PDF membutuhkan Headless Chrome (Puppeteer) yang terlalu berat untuk Vercel (Cold start lambat & limit size)."),
    ("/media-process/remove-bg.php", "Menghapus background membutuhkan model ML (contoh: rembg) yang memakan RAM besar dan memicu batas timeout Vercel (10 detik)."),
    ("/media-process/cutter-vid.php", "Pemrosesan video secara mutlak membutuhkan binary FFmpeg yang tidak ada di Vercel."),
    ("/media-process/cutter-aud.php", "Pemrosesan audio membutuhkan binary FFmpeg."),
    ("/media-process/vid-to-aud.php", "Ekstraksi audio membutuhkan binary FFmpeg."),
    ("/media-process/aud-to-aud.php", "Konversi format audio membutuhkan binary FFmpeg."),
    ("/media-process/dl-video.php", "Download Video memakan waktu lebih dari 10 detik dan memicu Vercel Serverless Timeout Exception."),
    ("/media-process/dl-mass.php", "Download Massal dijamin memicu Timeout Limit (10 detik) di Vercel tier gratis."),
    ("/media-process/dl-audio.php", "Download Audio rentan memicu Vercel Timeout.")
]

for route, msg in unsupported_routes:
    # Factory untuk meng-capture string message secara lexical
    def make_handler(m):
        def _handler():
            return unsupported(m)
        return _handler
    router.add_api_route(route, make_handler(msg), methods=["GET", "POST"])

# Bind router ke aplikasi FastAPI utama
app.include_router(router)
app.include_router(router, prefix="/api")
