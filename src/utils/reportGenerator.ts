export interface ReportData {
  analysisResult: any;
  patientInfo: any;
  imageData: string | null;
  timestamp: string;
  reportId: string;
}

export const generatePDFReport = async (data: ReportData): Promise<Blob> => {
  // Create a comprehensive HTML report that can be converted to PDF
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>OphthalmoAI Analysis Report</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
          background: white;
        }
        .header {
          text-align: center;
          border-bottom: 3px solid #2563eb;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .logo {
          font-size: 28px;
          font-weight: bold;
          color: #2563eb;
          margin-bottom: 10px;
        }
        .subtitle {
          color: #6b7280;
          font-size: 16px;
        }
        .report-info {
          background: #f8fafc;
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 25px;
          border-left: 4px solid #2563eb;
        }
        .patient-section {
          background: #f0f9ff;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 25px;
        }
        .analysis-section {
          margin-bottom: 25px;
        }
        .section-title {
          font-size: 20px;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 15px;
          padding-bottom: 8px;
          border-bottom: 2px solid #e5e7eb;
        }
        .condition-card {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 15px;
          margin-bottom: 15px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        .condition-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }
        .condition-name {
          font-size: 18px;
          font-weight: bold;
          color: #1f2937;
        }
        .confidence-badge {
          background: #dbeafe;
          color: #1e40af;
          padding: 4px 12px;
          border-radius: 20px;
          font-weight: bold;
          font-size: 14px;
        }
        .high-risk {
          background: #fee2e2;
          color: #dc2626;
        }
        .moderate-risk {
          background: #fef3c7;
          color: #d97706;
        }
        .low-risk {
          background: #dcfce7;
          color: #16a34a;
        }
        .findings-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-top: 15px;
        }
        .findings-list {
          list-style: none;
          padding: 0;
        }
        .findings-list li {
          padding: 5px 0;
          border-bottom: 1px solid #f3f4f6;
        }
        .findings-list li:before {
          content: "•";
          color: #2563eb;
          font-weight: bold;
          margin-right: 8px;
        }
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .metric-card {
          background: #f8fafc;
          padding: 15px;
          border-radius: 8px;
          text-align: center;
          border: 1px solid #e5e7eb;
        }
        .metric-value {
          font-size: 24px;
          font-weight: bold;
          color: #2563eb;
        }
        .metric-label {
          color: #6b7280;
          font-size: 14px;
          margin-top: 5px;
        }
        .recommendations {
          background: #fef3c7;
          border: 1px solid #f59e0b;
          border-radius: 8px;
          padding: 20px;
          margin: 20px 0;
        }
        .disclaimer {
          background: #f3f4f6;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          padding: 15px;
          margin-top: 30px;
          font-size: 12px;
          color: #6b7280;
        }
        .image-container {
          text-align: center;
          margin: 20px 0;
        }
        .retinal-image {
          max-width: 400px;
          max-height: 400px;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        @media print {
          body { margin: 0; padding: 15px; }
          .section-title { page-break-after: avoid; }
          .condition-card { page-break-inside: avoid; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="logo">🔬 OphthalmoAI</div>
        <div class="subtitle">Advanced AI Eye Disease Detection & Analysis Report</div>
      </div>

      <div class="report-info">
        <h3>Report Information</h3>
        <p><strong>Report ID:</strong> ${data.reportId}</p>
        <p><strong>Generated:</strong> ${new Date(data.timestamp).toLocaleString()}</p>
        <p><strong>AI Model:</strong> ${data.analysisResult.technicalMetrics.modelVersion}</p>
        <p><strong>Analysis Type:</strong> ${data.analysisResult.technicalMetrics.analysisDepth}</p>
      </div>

      ${data.patientInfo.name ? `
      <div class="patient-section">
        <h3 class="section-title">Patient Information</h3>
        <div class="metrics-grid">
          ${data.patientInfo.name ? `<div><strong>Name:</strong> ${data.patientInfo.name}</div>` : ''}
          ${data.patientInfo.id ? `<div><strong>Patient ID:</strong> ${data.patientInfo.id}</div>` : ''}
          ${data.patientInfo.age ? `<div><strong>Age:</strong> ${data.patientInfo.age}</div>` : ''}
          ${data.patientInfo.gender ? `<div><strong>Gender:</strong> ${data.patientInfo.gender}</div>` : ''}
          ${data.patientInfo.physician ? `<div><strong>Physician:</strong> ${data.patientInfo.physician}</div>` : ''}
          ${data.patientInfo.facility ? `<div><strong>Facility:</strong> ${data.patientInfo.facility}</div>` : ''}
        </div>
        ${data.patientInfo.notes ? `<p><strong>Notes:</strong> ${data.patientInfo.notes}</p>` : ''}
      </div>
      ` : ''}

      ${data.imageData ? `
      <div class="image-container">
        <h3 class="section-title">Retinal Image</h3>
        <img src="${data.imageData}" alt="Retinal fundus image" class="retinal-image" />
      </div>
      ` : ''}

      <div class="analysis-section">
        <h3 class="section-title">Overall Assessment</h3>
        <div class="metrics-grid">
          <div class="metric-card">
            <div class="metric-value">${data.analysisResult.overallAssessment.riskLevel}</div>
            <div class="metric-label">Risk Level</div>
          </div>
          <div class="metric-card">
            <div class="metric-value">${(data.analysisResult.confidence.overallConfidence * 100).toFixed(1)}%</div>
            <div class="metric-label">Overall Confidence</div>
          </div>
          <div class="metric-card">
            <div class="metric-value">${(data.analysisResult.technicalMetrics.processingTime / 1000).toFixed(1)}s</div>
            <div class="metric-label">Processing Time</div>
          </div>
          <div class="metric-card">
            <div class="metric-value">${data.analysisResult.imageQuality.score}/100</div>
            <div class="metric-label">Image Quality</div>
          </div>
        </div>
        
        <div style="background: #dbeafe; padding: 15px; border-radius: 8px; margin: 15px 0;">
          <h4 style="margin: 0 0 10px 0; color: #1e40af;">AI Summary</h4>
          <p style="margin: 0; color: #1e40af;">${data.analysisResult.overallAssessment.summary}</p>
        </div>
      </div>

      <div class="analysis-section">
        <h3 class="section-title">Detected Conditions</h3>
        ${data.analysisResult.detectedConditions.map((condition: any) => `
          <div class="condition-card">
            <div class="condition-header">
              <div class="condition-name">${condition.condition}</div>
              <div class="confidence-badge ${condition.confidence > 0.7 ? 'high-risk' : condition.confidence > 0.4 ? 'moderate-risk' : 'low-risk'}">
                ${(condition.confidence * 100).toFixed(1)}% Confidence
              </div>
            </div>
            <p><strong>Severity:</strong> ${condition.severity}</p>
            <p><strong>Urgency:</strong> ${condition.urgency}</p>
            <p><strong>Follow-up:</strong> ${condition.followUpTimeframe}</p>
            
            <div class="findings-grid">
              <div>
                <h4>Key Findings:</h4>
                <ul class="findings-list">
                  ${condition.findings.map((finding: string) => `<li>${finding}</li>`).join('')}
                </ul>
              </div>
              <div>
                <h4>Recommendations:</h4>
                <ul class="findings-list">
                  ${condition.recommendations.map((rec: string) => `<li>${rec}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="recommendations">
        <h3 style="margin-top: 0; color: #d97706;">Clinical Recommendations</h3>
        <ul class="findings-list">
          ${data.analysisResult.overallAssessment.keyFindings.map((finding: string) => `<li>${finding}</li>`).join('')}
        </ul>
        <p style="margin-bottom: 0;"><strong>Clinical Correlation:</strong> ${data.analysisResult.overallAssessment.clinicalCorrelation}</p>
      </div>

      <div class="analysis-section">
        <h3 class="section-title">Anatomical Assessment</h3>
        <div class="findings-grid">
          <div>
            <h4>Optic Disc</h4>
            <p><strong>Appearance:</strong> ${data.analysisResult.anatomicalAssessment.opticDisc.appearance}</p>
            <p><strong>Cup-to-Disc Ratio:</strong> ${data.analysisResult.anatomicalAssessment.opticDisc.cupToDiscRatio}</p>
            <p><strong>Rim Quality:</strong> ${data.analysisResult.anatomicalAssessment.opticDisc.rimQuality}</p>
          </div>
          <div>
            <h4>Macula</h4>
            <p><strong>Appearance:</strong> ${data.analysisResult.anatomicalAssessment.macula.appearance}</p>
            <p><strong>Foveal Reflex:</strong> ${data.analysisResult.anatomicalAssessment.macula.fovealReflex}</p>
            <p><strong>Abnormalities:</strong> ${data.analysisResult.anatomicalAssessment.macula.abnormalities.join(', ')}</p>
          </div>
        </div>
        <div class="findings-grid">
          <div>
            <h4>Retinal Vessels</h4>
            <p><strong>Arterioles:</strong> ${data.analysisResult.anatomicalAssessment.vessels.arterioles}</p>
            <p><strong>Venules:</strong> ${data.analysisResult.anatomicalAssessment.vessels.venules}</p>
            <p><strong>A/V Ratio:</strong> ${data.analysisResult.anatomicalAssessment.vessels.avRatio}</p>
          </div>
          <div>
            <h4>Image Quality</h4>
            <p><strong>Gradability:</strong> ${data.analysisResult.imageQuality.gradability}</p>
            <p><strong>Quality Score:</strong> ${data.analysisResult.imageQuality.score}/100</p>
            <p><strong>Issues:</strong> ${data.analysisResult.imageQuality.issues.join(', ')}</p>
          </div>
        </div>
      </div>

      <div class="disclaimer">
        <h4>Important Medical Disclaimer</h4>
        <p>
          This AI analysis report is generated by OphthalmoAI using advanced machine learning models for educational and research purposes. 
          The results should not replace clinical judgment and must be validated by qualified ophthalmologists. This system is designed to 
          assist healthcare professionals in retinal image interpretation but does not constitute medical advice. Always consult with 
          medical professionals for diagnosis and treatment decisions. The AI analysis provides insights based on image characteristics 
          and should be correlated with clinical findings and patient history.
        </p>
        <p style="margin-top: 15px;">
          <strong>Generated by:</strong> OphthalmoAI v3.2 | <strong>Report ID:</strong> ${data.reportId} | 
          <strong>Timestamp:</strong> ${new Date(data.timestamp).toLocaleString()}
        </p>
      </div>
    </body>
    </html>
  `;

  // Convert HTML to PDF using browser's print functionality
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    
    // Wait for content to load then trigger print
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 1000);
  }

  // For actual PDF generation, we'll create a blob with the HTML content
  // In a real implementation, you'd use a library like jsPDF or Puppeteer
  const blob = new Blob([htmlContent], { type: 'text/html' });
  return blob;
};

export const generateJSONReport = (data: ReportData): Blob => {
  const jsonReport = {
    reportMetadata: {
      reportId: data.reportId,
      timestamp: data.timestamp,
      generatedBy: 'OphthalmoAI v3.2',
      reportType: 'Comprehensive AI Analysis'
    },
    patientInformation: data.patientInfo,
    analysisResults: {
      overallAssessment: data.analysisResult.overallAssessment,
      detectedConditions: data.analysisResult.detectedConditions,
      imageQuality: data.analysisResult.imageQuality,
      anatomicalAssessment: data.analysisResult.anatomicalAssessment,
      confidence: data.analysisResult.confidence,
      technicalMetrics: data.analysisResult.technicalMetrics
    },
    imageMetadata: {
      hasImage: !!data.imageData,
      imageSize: data.imageData ? data.imageData.length : 0,
      imageFormat: data.imageData ? 'base64' : null
    },
    disclaimer: 'This AI analysis is for educational and research purposes only. Results should be validated by qualified medical professionals.'
  };

  const jsonString = JSON.stringify(jsonReport, null, 2);
  return new Blob([jsonString], { type: 'application/json' });
};

export const generateCSVReport = (data: ReportData): Blob => {
  const csvRows = [
    // Header
    ['Field', 'Value', 'Category'],
    
    // Report metadata
    ['Report ID', data.reportId, 'Metadata'],
    ['Timestamp', data.timestamp, 'Metadata'],
    ['AI Model', data.analysisResult.technicalMetrics.modelVersion, 'Metadata'],
    ['Processing Time (s)', (data.analysisResult.technicalMetrics.processingTime / 1000).toFixed(1), 'Metadata'],
    
    // Patient information
    ...(data.patientInfo.name ? [['Patient Name', data.patientInfo.name, 'Patient']] : []),
    ...(data.patientInfo.id ? [['Patient ID', data.patientInfo.id, 'Patient']] : []),
    ...(data.patientInfo.age ? [['Age', data.patientInfo.age, 'Patient']] : []),
    ...(data.patientInfo.gender ? [['Gender', data.patientInfo.gender, 'Patient']] : []),
    ...(data.patientInfo.physician ? [['Physician', data.patientInfo.physician, 'Patient']] : []),
    ...(data.patientInfo.facility ? [['Facility', data.patientInfo.facility, 'Patient']] : []),
    
    // Overall assessment
    ['Risk Level', data.analysisResult.overallAssessment.riskLevel, 'Assessment'],
    ['Urgency', data.analysisResult.overallAssessment.urgency, 'Assessment'],
    ['Overall Confidence (%)', (data.analysisResult.confidence.overallConfidence * 100).toFixed(1), 'Assessment'],
    ['Summary', data.analysisResult.overallAssessment.summary, 'Assessment'],
    
    // Image quality
    ['Image Quality Grade', data.analysisResult.imageQuality.gradability, 'Image Quality'],
    ['Quality Score', data.analysisResult.imageQuality.score, 'Image Quality'],
    ['Quality Issues', data.analysisResult.imageQuality.issues.join('; '), 'Image Quality'],
    
    // Anatomical findings
    ['Optic Disc Appearance', data.analysisResult.anatomicalAssessment.opticDisc.appearance, 'Anatomy'],
    ['Cup-to-Disc Ratio', data.analysisResult.anatomicalAssessment.opticDisc.cupToDiscRatio, 'Anatomy'],
    ['Macular Appearance', data.analysisResult.anatomicalAssessment.macula.appearance, 'Anatomy'],
    ['Foveal Reflex', data.analysisResult.anatomicalAssessment.macula.fovealReflex, 'Anatomy'],
    ['Vessel A/V Ratio', data.analysisResult.anatomicalAssessment.vessels.avRatio, 'Anatomy'],
    
    // Detected conditions
    ...data.analysisResult.detectedConditions.flatMap((condition: any, index: number) => [
      [`Condition ${index + 1} - Name`, condition.condition, 'Conditions'],
      [`Condition ${index + 1} - Confidence (%)`, (condition.confidence * 100).toFixed(1), 'Conditions'],
      [`Condition ${index + 1} - Severity`, condition.severity, 'Conditions'],
      [`Condition ${index + 1} - Urgency`, condition.urgency, 'Conditions'],
      [`Condition ${index + 1} - Follow-up`, condition.followUpTimeframe, 'Conditions'],
      [`Condition ${index + 1} - Findings`, condition.findings.join('; '), 'Conditions'],
      [`Condition ${index + 1} - Recommendations`, condition.recommendations.join('; '), 'Conditions']
    ])
  ];

  const csvContent = csvRows.map(row => 
    row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(',')
  ).join('\n');

  return new Blob([csvContent], { type: 'text/csv' });
};