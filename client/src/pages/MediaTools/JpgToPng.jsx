import FileUploadTool from '../../components/FileUploadTool';
export default function JpgToPng() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Konverter JPG ke PNG Transparan High Quality</h1>
      <p className="text-gray-500 mb-6">Ubah format gambar JPG menjadi PNG kualitas tinggi dengan mudah dan cepat tanpa kehilangan resolusi.</p>
      <FileUploadTool title="JPG ke PNG" description="Konversi gambar JPG/JPEG menjadi format PNG." acceptFormats={['.jpg', '.jpeg']} apiEndpoint="/media-process/jpg-to-png.php" />
    </>
  );
}
