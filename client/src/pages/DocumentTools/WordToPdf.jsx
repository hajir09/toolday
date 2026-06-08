import FileUploadTool from '../../components/FileUploadTool';
export default function WordToPdf() {
  return <FileUploadTool title="Word ke PDF" description="Konversi dokumen Word (.doc, .docx) menjadi file PDF." acceptFormats={['.doc', '.docx']} apiEndpoint="/document-convert/word-to-pdf.php" />;
}
