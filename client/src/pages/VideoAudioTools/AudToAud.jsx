import FileUploadTool from '../../components/FileUploadTool';

export default function AudToAud() {
  return (
    <FileUploadTool
      title="Convert Audio Format"
      description="Konversi format file audio (MP3, WAV, OGG, AAC, FLAC)."
      acceptFormats={['.mp3', '.wav', '.ogg', '.aac', '.flac']}
      apiEndpoint="/media-process/aud-to-aud.php"
    />
  );
}
