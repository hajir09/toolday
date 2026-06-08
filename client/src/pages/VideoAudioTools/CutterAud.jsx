import FileUploadTool from '../../components/FileUploadTool';

export default function CutterAud() {
  return (
    <FileUploadTool
      title="Audio Cutter"
      description="Potong dan trim file audio sesuai kebutuhan."
      acceptFormats={['.mp3', '.wav', '.ogg', '.aac', '.flac']}
      apiEndpoint="/media-process/cutter-aud.php"
    />
  );
}
