import FileUploadTool from '../../components/FileUploadTool';
export default function ExcelToPdf() {
  return <FileUploadTool title="Excel ke PDF" description="Konversi spreadsheet Excel (.xlsx, .xls) menjadi file PDF." acceptFormats={['.xlsx', '.xls']} apiEndpoint="/document-convert/excel-to-pdf.php" />;
}
