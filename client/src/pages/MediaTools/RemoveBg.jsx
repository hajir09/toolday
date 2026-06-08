import FileUploadTool from '../../components/FileUploadTool';
export default function RemoveBg() {
  return <FileUploadTool title="Hapus Background" description="Hapus latar belakang gambar secara otomatis menggunakan AI." acceptFormats={['.jpg', '.jpeg', '.png', '.webp']} apiEndpoint="/media-process/remove-bg.php" />;
}
