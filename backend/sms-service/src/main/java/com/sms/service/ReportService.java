package com.sms.service;

import org.springframework.http.ResponseEntity;

public interface ReportService {
    ResponseEntity<byte[]> exportStudentsPdf();
    ResponseEntity<byte[]> exportStudentsExcel();
    ResponseEntity<byte[]> exportStudentReportPdf(Long studentId);
}
