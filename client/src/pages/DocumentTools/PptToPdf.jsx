import FileUploadTool from '../../components/FileUploadTool';
export default function PptToPdf() {
  return <FileUploadTool title="PPT ke PDF" description="Konversi presentasi PowerPoint (.pptx, .ppt) menjadi file PDF." acceptFormats={['.pptx', '.ppt']} apiEndpoint="/document-convert/ppt-to-pdf.php" />;
}
