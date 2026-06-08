import FileUploadTool from '../../components/FileUploadTool';
export default function WebpToJpg() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-2 text-gray-800">WebP to JPG / PNG Converter Online</h1>
      <p className="text-gray-500 mb-6">Konversi gambar format WebP ke format standar JPG atau PNG yang didukung semua perangkat.</p>
      <FileUploadTool title="WebP ke JPG" description="Konversi gambar WebP menjadi format JPG standar." acceptFormats={['.webp']} apiEndpoint="/media-process/webp-to-jpg.php" />
    </>
  );
}
