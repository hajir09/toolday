import FileUploadTool from '../../components/FileUploadTool';

export default function VidToAud() {
  return (
    <FileUploadTool
      title="Video to Audio"
      description="Ekstrak audio dari file video menjadi MP3 atau format lain."
      acceptFormats={['.mp4', '.mkv', '.avi', '.mov', '.webm']}
      apiEndpoint="/media-process/vid-to-aud.php"
    />
  );
}
