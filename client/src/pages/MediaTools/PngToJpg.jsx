import FileUploadTool from '../../components/FileUploadTool';

export default function PngToJpg() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Konverter PNG ke JPG Ukuran Kecil</h1>
      <p className="text-gray-500 mb-6">Kompres dan ubah gambar PNG menjadi JPG untuk menghemat ruang penyimpanan web Anda.</p>
      <FileUploadTool title="PNG ke JPG" description="Konversi gambar PNG menjadi format JPG." acceptFormats={['.png']} apiEndpoint="/media-process/png-to-jpg.php" />
    </>
  );
}
