import FileUploadTool from '../../components/FileUploadTool';
export default function TxtToPdf() {
  return <FileUploadTool title="Text ke PDF" description="Konversi file teks biasa (.txt) menjadi dokumen PDF." acceptFormats={['.txt']} apiEndpoint="/document-convert/txt-to-pdf.php" />;
}
