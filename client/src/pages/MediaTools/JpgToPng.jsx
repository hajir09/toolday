import FileUploadTool from '../../components/FileUploadTool';
export default function JpgToPng() {
  return <FileUploadTool title="JPG ke PNG" description="Konversi gambar JPG/JPEG menjadi format PNG." acceptFormats={['.jpg', '.jpeg']} apiEndpoint="/media-process/jpg-to-png.php" />;
}
