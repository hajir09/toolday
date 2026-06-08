import FileUploadTool from '../../components/FileUploadTool';
export default function PdfToWord() {
  return <FileUploadTool title="PDF ke Word" description="Konversi file PDF menjadi dokumen Word (.docx)." acceptFormats={['.pdf']} apiEndpoint="/document-convert/pdf-to-word.php" />;
}
