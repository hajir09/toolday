import FileUploadTool from '../../components/FileUploadTool';
export default function WebpToJpg() {
  return <FileUploadTool title="WebP ke JPG" description="Konversi gambar WebP menjadi format JPG standar." acceptFormats={['.webp']} apiEndpoint="/media-process/webp-to-jpg.php" />;
}
