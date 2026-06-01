package com.sms.api.controller;

import com.sms.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/students/pdf")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public ResponseEntity<byte[]> exportStudentsPdf() {
        return reportService.exportStudentsPdf();
    }

    @GetMapping("/students/excel")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public ResponseEntity<byte[]> exportStudentsExcel() {
        return reportService.exportStudentsExcel();
    }

    @GetMapping("/students/{studentId}/pdf")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public ResponseEntity<byte[]> exportStudentReportPdf(@PathVariable Long studentId) {
        return reportService.exportStudentReportPdf(studentId);
    }
}
