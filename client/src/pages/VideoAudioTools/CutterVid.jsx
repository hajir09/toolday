import FileUploadTool from '../../components/FileUploadTool';
export default function CutterVid() {
  return <FileUploadTool title="Video Cutter" description="Potong dan trim video sesuai durasi yang diinginkan." acceptFormats={['.mp4', '.mkv', '.avi', '.mov', '.webm']} apiEndpoint="/media-process/cutter-vid.php" />;
}
