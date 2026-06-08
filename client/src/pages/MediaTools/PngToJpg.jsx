import FileUploadTool from '../../components/FileUploadTool';
export default function PngToJpg() {
  return <FileUploadTool title="PNG ke JPG" description="Konversi gambar PNG menjadi format JPG." acceptFormats={['.png']} apiEndpoint="/media-process/png-to-jpg.php" />;
}
