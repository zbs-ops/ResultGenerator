// Al-Noor International Result Generator JavaScript
class ResultGenerator {
    constructor() {
        this.students = [];
        this.studentCounter = 0;
        this.totalMarks = 50; // Default total marks
        this.isPreviewMode = false;
        this.subjectMarks = {
            quranTranslation: 10,
            rootWords: 5,
            tafseer: 10,
            qa: 15,
            participation: 5, // Fixed
            attendance: 5     // Fixed
        };
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setCurrentDate();
        this.updateSubjectMarks(); // Initialize subject marks
        this.updateTableHeaders(); // Update table headers
        this.addStudent(); // Add one student row by default
        this.updateSummary();
    }

    setupEventListeners() {
        // Add student button
        document.getElementById('addStudent').addEventListener('click', () => this.addStudent());
        
        // Generate PDF button
        document.getElementById('generatePDF').addEventListener('click', () => this.generatePDF());
        
        // Clear all button
        document.getElementById('clearAll').addEventListener('click', () => this.clearAll());
        
        // Add sample data button
        document.getElementById('addSampleData').addEventListener('click', () => this.addSampleData());
        
        // Preview mode button
        document.getElementById('previewMode').addEventListener('click', () => this.togglePreviewMode());
        
        // Test PDF button
        
        // Session details change listeners
        document.getElementById('groupIncharge').addEventListener('input', (e) => {
            document.getElementById('footerGroupIncharge').textContent = e.target.value || '-';
        });
        
        document.getElementById('coordinator').addEventListener('input', (e) => {
            document.getElementById('footerCoordinator').textContent = e.target.value || '-';
        });
        
        // Total marks change listener
        document.getElementById('totalMarks').addEventListener('change', (e) => {
            this.totalMarks = parseInt(e.target.value);
            this.updateSubjectMarks();
            document.getElementById('totalMarksDisplay').textContent = `(${this.totalMarks})`;
            this.updateTableHeaders();
            this.updateCalculations();
            this.updateSummary();
        });
    }

    setCurrentDate() {
        const today = new Date();
        const dateString = today.toISOString().split('T')[0];
        document.getElementById('date').value = dateString;
    }

    updateSubjectMarks() {
        // Fixed marks for attendance and participation
        const fixedMarks = this.subjectMarks.participation + this.subjectMarks.attendance; // 10
        
        // Remaining marks to distribute among other subjects
        const remainingMarks = this.totalMarks - fixedMarks;
        
        // Original total for variable subjects (10 + 5 + 10 + 15 = 40)
        const originalVariableTotal = 40;
        
        // Scale factor for other subjects
        const scaleFactor = remainingMarks / originalVariableTotal;
        
        // Update variable subjects
        this.subjectMarks.quranTranslation = Math.round(10 * scaleFactor);
        this.subjectMarks.rootWords = Math.round(5 * scaleFactor);
        this.subjectMarks.tafseer = Math.round(10 * scaleFactor);
        this.subjectMarks.qa = Math.round(15 * scaleFactor);
        
        // Ensure total adds up correctly
        const currentTotal = this.subjectMarks.quranTranslation + this.subjectMarks.rootWords + 
                           this.subjectMarks.tafseer + this.subjectMarks.qa + 
                           this.subjectMarks.participation + this.subjectMarks.attendance;
        
        // Adjust QA if needed to match total marks exactly
        const difference = this.totalMarks - currentTotal;
        this.subjectMarks.qa += difference;
    }

    updateTableHeaders() {
        // Update the table header marks display
        const headers = document.querySelectorAll('.marks');
        if (headers.length >= 6) {
            headers[0].textContent = `(${this.subjectMarks.quranTranslation})`;
            headers[1].textContent = `(${this.subjectMarks.rootWords})`;
            headers[2].textContent = `(${this.subjectMarks.tafseer})`;
            headers[3].textContent = `(${this.subjectMarks.qa})`;
            headers[4].textContent = `(${this.subjectMarks.participation})`;
            headers[5].textContent = `(${this.subjectMarks.attendance})`;
        }
    }

    getRankDisplay(rank) {
        if (rank === 1) return ' ⭐⭐⭐';
        if (rank === 2) return ' ⭐⭐';
        if (rank === 3) return ' ⭐';
        return '';
    }

    createStudentRowsHTML() {
        return this.students.map((student, index) => `
            <tr style="background-color: ${index % 2 === 0 ? '#f8f9fa' : 'white'};">
                <td style="padding: 10px 8px; text-align: center; border: 1px solid #e0e0e0;">${index + 1}</td>
                <td style="padding: 10px 8px; text-align: left; border: 1px solid #e0e0e0;">
                    <div style="display: flex; align-items: center;">
                        <span style="flex: 1; margin-right: 5px;">${student.name || '-'}</span>
                        <span style="color: #f2b632; font-size: 14px;">${this.getRankDisplay(student.rank)}</span>
                    </div>
                </td>
                <td style="padding: 10px 8px; text-align: center; border: 1px solid #e0e0e0;">${student.quranTranslation}</td>
                <td style="padding: 10px 8px; text-align: center; border: 1px solid #e0e0e0;">${student.rootWords}</td>
                <td style="padding: 10px 8px; text-align: center; border: 1px solid #e0e0e0;">${student.tafseer}</td>
                <td style="padding: 10px 8px; text-align: center; border: 1px solid #e0e0e0;">${student.qa}</td>
                <td style="padding: 10px 8px; text-align: center; border: 1px solid #e0e0e0;">${student.participation}</td>
                <td style="padding: 10px 8px; text-align: center; border: 1px solid #e0e0e0;">${student.attendance}</td>
                <td style="padding: 10px 8px; text-align: center; border: 1px solid #e0e0e0; font-weight: bold;">${student.total}</td>
                <td style="padding: 10px 8px; text-align: center; border: 1px solid #e0e0e0;">${student.percentage.toFixed(1)}%</td>
                <td style="padding: 10px 8px; text-align: center; border: 1px solid #e0e0e0;">${student.rank <= 3 ? student.rank : '-'}</td>
            </tr>
        `).join('');
    }

    addStudent() {
        this.studentCounter++;
        const student = {
            id: this.studentCounter,
            name: '',
            quranTranslation: 0,
            rootWords: 0,
            tafseer: 0,
            qa: 0,
            participation: 0,
            attendance: 0,
            total: 0,
            percentage: 0,
            rank: 0
        };
        
        this.students.push(student);
        this.renderStudentRow(student);
        this.updateCalculations();
        this.updateSummary();
    }

    renderStudentRow(student) {
        const tbody = document.getElementById('studentRows');
        const row = document.createElement('tr');
        row.className = 'new-row';
        row.id = `student-${student.id}`;
        
        row.innerHTML = `
            <td>${this.students.indexOf(student) + 1}</td>
            <td>
                <div style="display: flex; align-items: center;">
                    <input type="text" class="student-name" value="${student.name}" data-field="name" placeholder="Enter student name" style="flex: 1; margin-right: 5px;">
                    <span class="star-display">${this.getRankDisplay(student.rank)}</span>
                </div>
            </td>
            <td><input type="number" min="0" max="${this.subjectMarks.quranTranslation}" value="${student.quranTranslation}" data-field="quranTranslation"></td>
            <td><input type="number" min="0" max="${this.subjectMarks.rootWords}" value="${student.rootWords}" data-field="rootWords"></td>
            <td><input type="number" min="0" max="${this.subjectMarks.tafseer}" value="${student.tafseer}" data-field="tafseer"></td>
            <td><input type="number" min="0" max="${this.subjectMarks.qa}" value="${student.qa}" data-field="qa"></td>
            <td><input type="number" min="0" max="${this.subjectMarks.participation}" value="${student.participation}" data-field="participation"></td>
            <td><input type="number" min="0" max="${this.subjectMarks.attendance}" value="${student.attendance}" data-field="attendance"></td>
            <td class="total-cell">${student.total}</td>
            <td class="percentage-cell">${student.percentage.toFixed(1)}%</td>
            <td class="rank-cell">${student.rank <= 3 ? student.rank : '-'}</td>
            <td><button class="btn btn-danger" onclick="resultGenerator.removeStudent(${student.id})">Remove</button></td>
        `;
        
        tbody.appendChild(row);
        
        // Add event listeners to input fields
        const inputs = row.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('input', () => this.updateStudentData(student.id, input.dataset.field, input.value));
        });
        
        // Remove animation class after animation completes
        setTimeout(() => {
            row.classList.remove('new-row');
        }, 300);
    }

    updateStudentData(studentId, field, value) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return;
        
        if (field === 'name') {
            student.name = value;
        } else {
            const numValue = parseFloat(value) || 0;
            student[field] = numValue;
        }
        
        this.updateCalculations();
        this.updateSummary();
    }

    updateCalculations() {
        // Calculate totals for each student
        this.students.forEach(student => {
            student.total = student.quranTranslation + student.rootWords + student.tafseer + 
                          student.qa + student.participation + student.attendance;
            student.percentage = Math.round((student.total / this.totalMarks) * 100 * 10) / 10; // Round to 1 decimal place
        });
        
        // Sort students by total marks (descending) for ranking
        const sortedStudents = [...this.students].sort((a, b) => b.total - a.total);
        
        // Assign ranks with tie-breaking
        let currentRank = 1;
        for (let i = 0; i < sortedStudents.length; i++) {
            if (i > 0 && sortedStudents[i].total !== sortedStudents[i-1].total) {
                currentRank = i + 1;
            }
            sortedStudents[i].rank = currentRank;
        }
        
        // Update the display
        this.updateTableDisplay();
        
        // Update summary statistics
        this.updateSummary();
        
        // Update footer with current total marks
        document.getElementById('totalMarksDisplay').textContent = `(${this.totalMarks})`;
    }

    updateTableDisplay() {
        this.students.forEach((student, index) => {
            const row = document.getElementById(`student-${student.id}`);
            if (row) {
                // Update serial number
                row.cells[0].textContent = index + 1;
                
                // Update total
                row.cells[8].textContent = student.total;
                
                // Update percentage
                row.cells[9].textContent = `${student.percentage.toFixed(1)}%`;
                
                // Update name input (without stars)
                const nameInput = row.querySelector('.student-name');
                if (nameInput) {
                    nameInput.value = student.name || '';
                }
                
                // Update star display
                const starDisplay = row.querySelector('.star-display');
                if (starDisplay) {
                    starDisplay.textContent = this.getRankDisplay(student.rank);
                }
                
                // Update rank (only show 1, 2, 3 - hide others)
                if (student.rank <= 3) {
                    row.cells[10].textContent = student.rank;
                } else {
                    row.cells[10].textContent = '-';
                }
            }
        });
    }

    updateSummary() {
        const totalStudents = this.students.length;
        const highestScore = Math.max(...this.students.map(s => s.total), 0);
        const averageScore = this.students.length > 0 ? 
            (this.students.reduce((sum, s) => sum + s.total, 0) / this.students.length).toFixed(1) : 0;
        
        document.getElementById('totalStudents').textContent = totalStudents;
        document.getElementById('highestScore').textContent = highestScore;
        document.getElementById('averageScore').textContent = averageScore;
    }

    removeStudent(studentId) {
        const studentIndex = this.students.findIndex(s => s.id === studentId);
        if (studentIndex === -1) return;
        
        this.students.splice(studentIndex, 1);
        const row = document.getElementById(`student-${studentId}`);
        if (row) {
            row.remove();
        }
        
        this.updateCalculations();
        this.updateSummary();
    }

    clearAll() {
        if (confirm('Are you sure you want to clear all student data? This action cannot be undone.')) {
            this.students = [];
            this.studentCounter = 0;
            document.getElementById('studentRows').innerHTML = '';
            this.addStudent(); // Add one empty row
            this.updateSummary();
        }
    }

    addSampleData() {
        const sampleStudents = [
            { name: 'Ahmed Ali', quranTranslation: 9, rootWords: 4, tafseer: 8, qa: 14, participation: 5, attendance: 5 },
            { name: 'Fatima Khan', quranTranslation: 10, rootWords: 5, tafseer: 9, qa: 15, participation: 5, attendance: 5 },
            { name: 'Muhammad Hassan', quranTranslation: 8, rootWords: 3, tafseer: 7, qa: 12, participation: 4, attendance: 4 },
            { name: 'Aisha Rahman', quranTranslation: 9, rootWords: 4, tafseer: 8, qa: 13, participation: 5, attendance: 5 },
            { name: 'Omar Siddique', quranTranslation: 7, rootWords: 3, tafseer: 6, qa: 11, participation: 4, attendance: 4 }
        ];
        
        // Clear existing data
        this.students = [];
        this.studentCounter = 0;
        document.getElementById('studentRows').innerHTML = '';
        
        // Add sample students
        sampleStudents.forEach(studentData => {
            this.studentCounter++;
            const student = {
                id: this.studentCounter,
                name: studentData.name,
                quranTranslation: studentData.quranTranslation,
                rootWords: studentData.rootWords,
                tafseer: studentData.tafseer,
                qa: studentData.qa,
                participation: studentData.participation,
                attendance: studentData.attendance,
                total: 0,
                percentage: 0,
                rank: 0
            };
            
            this.students.push(student);
            this.renderStudentRow(student);
        });
        
        this.updateCalculations();
        this.updateSummary();
    }

    togglePreviewMode() {
        this.isPreviewMode = !this.isPreviewMode;
        const previewBtn = document.getElementById('previewMode');
        const container = document.querySelector('.container');
        
        if (this.isPreviewMode) {
            previewBtn.textContent = 'Edit Mode';
            previewBtn.className = 'btn btn-warning';
            container.style.maxWidth = '210mm';
            container.style.margin = '0 auto';
            container.style.padding = '15px';
            container.style.backgroundColor = 'white';
            container.style.boxShadow = '0 0 20px rgba(0, 0, 0, 0.3)';
            
            // Hide form elements
            document.querySelector('.session-form').style.display = 'none';
            document.querySelector('.action-buttons').style.display = 'none';
            document.querySelector('.summary-section').style.display = 'none';
            
            // Show preview header and footer
            this.showPreviewHeader();
            this.showPreviewFooter();
        } else {
            previewBtn.textContent = 'Preview Mode';
            previewBtn.className = 'btn btn-primary';
            container.style.maxWidth = '1200px';
            container.style.margin = '0 auto';
            container.style.padding = '20px';
            container.style.backgroundColor = 'white';
            container.style.boxShadow = '0 0 20px rgba(0, 0, 0, 0.1)';
            
            // Show form elements
            document.querySelector('.session-form').style.display = 'block';
            document.querySelector('.action-buttons').style.display = 'flex';
            document.querySelector('.summary-section').style.display = 'block';
            
            // Hide preview header and footer
            this.hidePreviewHeader();
            this.hidePreviewFooter();
        }
    }

    showPreviewHeader() {
        const session = document.getElementById('session').value || '2024-2025';
        const para = document.getElementById('para').value || '10';
        const groupIncharge = document.getElementById('groupIncharge').value || 'Not specified';
        const coordinator = document.getElementById('coordinator').value || 'Not specified';
        const date = document.getElementById('date').value || new Date().toISOString().split('T')[0];
        
        const previewHeader = document.createElement('div');
        previewHeader.id = 'preview-header';
        previewHeader.innerHTML = `
            <div style="background: #004aad; color: white; padding: 15px; margin-bottom: 20px; border-radius: 8px;">
                <div style="display: flex; align-items: center; justify-content: center;">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background-color: #004aad; border: 2px solid #f2b632; display: flex; flex-direction: column; align-items: center; justify-content: center; margin-right: 15px;">
                        <div style="font-size: 5px; font-weight: bold; color: #f2b632; text-align: center; line-height: 1.1;">AL-NOOR INTERNATIONAL</div>
                        <div style="font-size: 10px; color: #f2b632; font-weight: bold;">النور</div>
                    </div>
                    <div style="text-align: center;">
                        <h1 style="font-size: 20px; font-weight: bold; margin: 0; color: #f2b632;">AL-NOOR INTERNATIONAL</h1>
                        <h2 style="font-size: 14px; font-weight: normal; margin: 0; color: white;">RESULT SHEET</h2>
                    </div>
                </div>
            </div>
            <div style="background-color: #f8f9fa; padding: 12px; margin-bottom: 15px; border-left: 4px solid #004aad;">
                <div style="display: flex; justify-content: space-between; flex-wrap: wrap;">
                    <div style="margin: 3px 0; font-size: 11px;"><strong style="color: #004aad;">Session:</strong> ${session}</div>
                    <div style="margin: 3px 0; font-size: 11px;"><strong style="color: #004aad;">Para:</strong> ${para}</div>
                    <div style="margin: 3px 0; font-size: 11px;"><strong style="color: #004aad;">Date:</strong> ${new Date(date).toLocaleDateString()}</div>
                    <div style="margin: 3px 0; font-size: 11px;"><strong style="color: #004aad;">Total Students:</strong> ${this.students.length}</div>
                </div>
            </div>
        `;
        
        document.querySelector('.container').insertBefore(previewHeader, document.querySelector('.table-container'));
    }

    hidePreviewHeader() {
        const previewHeader = document.getElementById('preview-header');
        if (previewHeader) {
            previewHeader.remove();
        }
    }

    showPreviewFooter() {
        const groupIncharge = document.getElementById('groupIncharge').value || 'Not specified';
        const coordinator = document.getElementById('coordinator').value || 'Not specified';
        
        const previewFooter = document.createElement('div');
        previewFooter.id = 'preview-footer';
        previewFooter.innerHTML = `
            <div style="background: #004aad; color: white; padding: 12px; margin-top: 15px; border-radius: 6px;">
                <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11px;">
                    <div><strong>Group In-charge:</strong> ${groupIncharge}</div>
                    <div><strong>Coordinator:</strong> ${coordinator}</div>
                </div>
            </div>
        `;
        
        document.querySelector('.container').appendChild(previewFooter);
    }

    hidePreviewFooter() {
        const previewFooter = document.getElementById('preview-footer');
        if (previewFooter) {
            previewFooter.remove();
        }
    }

    async generatePDF() {
        const generateBtn = document.getElementById('generatePDF');
        const originalText = generateBtn.textContent;
        
        try {
            // Show loading state
            generateBtn.innerHTML = '<span class="loading"></span> Generating PDF...';
            generateBtn.disabled = true;
            
            // Get session details
            const session = document.getElementById('session').value || '2024-2025';
            const para = document.getElementById('para').value || '10';
            const groupIncharge = document.getElementById('groupIncharge').value || 'Not specified';
            const coordinator = document.getElementById('coordinator').value || 'Not specified';
            
            // Validate data
            if (this.students.length === 0) {
                alert('Please add at least one student before generating PDF.');
                return;
            }
            
            // Create a new window for PDF generation
            const printWindow = window.open('', '_blank');
            printWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="UTF-8">
                    <title>Al-Noor International Result Sheet</title>
                    <style>
                        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Scheherazade+New:wght@400;700&family=Noto+Naskh+Arabic:wght@400;700&display=swap');
                        
                        body {
                            font-family: Arial, sans-serif;
                            margin: 0;
                            padding: 20px;
                            background: white;
                            color: #000;
                        }
                        
                        .container {
                            max-width: 1200px;
                            margin: 0 auto;
                        }
                        
                        .header {
                            background: #004aad;
                            color: white;
                            padding: 20px;
                            border-radius: 8px;
                            margin-bottom: 20px;
                            display: flex;
                            align-items: center;
                        }
                        
                        .logo-section {
                            display: flex;
                            align-items: center;
                        }
                        
                        .logo-image {
                            width: 60px;
                            height: 60px;
                            object-fit: contain;
                            border-radius: 50%;
                            border: 3px solid #f2b632;
                            margin-right: 20px;
                        }
                        
                        .header-title h1 {
                            font-size: 28px;
                            font-weight: bold;
                            margin: 0;
                            color: #f2b632;
                        }
                        
                        .header-title h2 {
                            font-size: 18px;
                            font-weight: normal;
                            margin: 5px 0 0 0;
                            color: white;
                        }
                        
                        .session-display {
                            background: #f8f9fa;
                            padding: 15px;
                            margin-bottom: 15px;
                            border-left: 4px solid #004aad;
                        }
                        
                        .session-display h3 {
                            margin: 0 0 10px 0;
                            color: #004aad;
                        }
                        
                        .session-info {
                            display: flex;
                            justify-content: space-between;
                            flex-wrap: wrap;
                        }
                        
                        .session-info div {
                            margin: 3px 0;
                            font-size: 14px;
                        }
                        
                        .bismillah-section {
                            text-align: center;
                            margin: 30px 0;
                            padding: 20px;
                            background: linear-gradient(135deg, #f8f9fa 0%, #e3f2fd 100%);
                            border-radius: 15px;
                            border: 2px solid #f2b632;
                        }
                        
                        .bismillah-text {
                            font-family: 'Amiri', 'Scheherazade New', 'Noto Naskh Arabic', 'Times New Roman', serif;
                            direction: rtl;
                            font-size: 32px;
                            font-weight: bold;
                            color: #004aad;
                            margin-bottom: 8px;
                            line-height: 1.4;
                        }
                        
                        .bismillah-english {
                            font-size: 16px;
                            color: #666;
                            font-style: italic;
                            font-family: 'Times New Roman', serif;
                        }
                        
                        .table-container {
                            margin-bottom: 30px;
                        }
                        
                        .table-header {
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            margin-bottom: 15px;
                        }
                        
                        .table-header h3 {
                            margin: 0;
                            color: #004aad;
                        }
                        
                        .table-wrapper {
                            overflow-x: auto;
                        }
                        
                        .result-table {
                            width: 100%;
                            border-collapse: collapse;
                            font-family: Arial, sans-serif;
                            font-size: 12px;
                        }
                        
                        .result-table th {
                            background-color: #004aad;
                            color: white;
                            padding: 12px 8px;
                            text-align: center;
                            font-weight: bold;
                            border: 1px solid #003d8f;
                        }
                        
                        .result-table td {
                            padding: 10px 8px;
                            text-align: center;
                            border: 1px solid #e0e0e0;
                        }
                        
                        .result-table tr:nth-child(even) {
                            background-color: #f8f9fa;
                        }
                        
                        .result-table tr:nth-child(odd) {
                            background-color: white;
                        }
                        
                        .summary-section {
                            background: #f8f9fa;
                            padding: 15px;
                            margin-top: 15px;
                            border-left: 4px solid #f2b632;
                        }
                        
                        .summary-section h3 {
                            margin: 0 0 10px 0;
                            color: #004aad;
                        }
                        
                        .summary-stats {
                            display: flex;
                            justify-content: space-between;
                            flex-wrap: wrap;
                        }
                        
                        .summary-stats div {
                            margin: 3px 0;
                            font-size: 14px;
                        }
                        
                        .footer {
                            background: #004aad;
                            color: white;
                            padding: 15px;
                            margin-top: 15px;
                            border-radius: 6px;
                        }
                        
                        .footer-content {
                            display: flex;
                            justify-content: space-between;
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <!-- Header Section -->
                        <header class="header">
                            <div class="logo-section">
                                <img src="logo.jpg" alt="Al-Noor International Logo" class="logo-image">
                            </div>
                            <div class="header-title">
                                <h1>AL-NOOR INTERNATIONAL</h1>
                                <h2>RESULT SHEET</h2>
                            </div>
                        </header>

                        <!-- Session Details Display -->
                        <div class="session-display">
                            <h3>Session Details</h3>
                            <div class="session-info">
                                <div><strong>Session:</strong> ${session}</div>
                                <div><strong>Para:</strong> ${para}</div>
                                <div><strong>Total Marks:</strong> Out of ${this.totalMarks}</div>
                                <div><strong>Group In-charge:</strong> ${groupIncharge}</div>
                                <div><strong>Coordinator:</strong> ${coordinator}</div>
                            </div>
                        </div>

                        <!-- Bismillah Section -->
                        <div class="bismillah-section">
                            <div class="bismillah-text">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
                            <div class="bismillah-english">In the name of Allah, the Most Gracious, the Most Merciful</div>
                        </div>

                        <!-- Student Results Table -->
                        <div class="table-container">
                            <div class="table-header">
                                <h3>Student Results</h3>
                            </div>
                            
                            <div class="table-wrapper">
                                <table class="result-table">
                                    <thead>
                                        <tr>
                                            <th>Sr. No</th>
                                            <th>Student Name</th>
                                            <th>Quran Translation<br><span style="font-size: 10px; color: #f2b632;">(${this.subjectMarks.quranTranslation})</span></th>
                                            <th>Root Words<br><span style="font-size: 10px; color: #f2b632;">(${this.subjectMarks.rootWords})</span></th>
                                            <th>Tafseer<br><span style="font-size: 10px; color: #f2b632;">(${this.subjectMarks.tafseer})</span></th>
                                            <th>Q/A<br><span style="font-size: 10px; color: #f2b632;">(${this.subjectMarks.qa})</span></th>
                                            <th>Participation<br><span style="font-size: 10px; color: #f2b632;">(${this.subjectMarks.participation})</span></th>
                                            <th>Attendance<br><span style="font-size: 10px; color: #f2b632;">(${this.subjectMarks.attendance})</span></th>
                                            <th>Total<br><span style="font-size: 10px; color: #f2b632;">(${this.totalMarks})</span></th>
                                            <th>%</th>
                                            <th>Rank</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${this.createStudentRowsHTML()}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <!-- Summary Section -->
                        <div class="summary-section">
                            <h3>Summary</h3>
                            <div class="summary-stats">
                                <div><strong>Total Students:</strong> ${this.students.length}</div>
                                <div><strong>Highest Score:</strong> ${Math.max(...this.students.map(s => s.total), 0)}</div>
                                <div><strong>Average Score:</strong> ${this.students.length > 0 ? (this.students.reduce((sum, s) => sum + s.total, 0) / this.students.length).toFixed(1) : 0}</div>
                            </div>
                        </div>

                        <!-- Footer -->
                        <footer class="footer">
                            <div class="footer-content">
                                <div><strong>Group In-charge:</strong> ${groupIncharge}</div>
                                <div><strong>Coordinator:</strong> ${coordinator}</div>
                            </div>
                        </footer>
                    </div>
                </body>
                </html>
            `);
            
            printWindow.document.close();
            
            // Wait for content to load
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Print the window (which will also allow PDF save)
            printWindow.print();
            
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('PDF generation failed. Please try again.');
        } finally {
            // Reset button state
            generateBtn.textContent = originalText;
            generateBtn.disabled = false;
        }
    }



    createPDFTable() {
        let tableHTML = `
            <table style="width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 12px;">
                <thead>
                    <tr style="background-color: #004aad; color: white;">
                        <th style="border: 1px solid #003d8f; padding: 8px; text-align: center; font-weight: bold;">Sr. No</th>
                        <th style="border: 1px solid #003d8f; padding: 8px; text-align: center; font-weight: bold;">Student Name</th>
                        <th style="border: 1px solid #003d8f; padding: 8px; text-align: center; font-weight: bold;">Quran Translation<br><span style="font-size: 10px; color: #f2b632;">(${this.subjectMarks.quranTranslation})</span></th>
                        <th style="border: 1px solid #003d8f; padding: 8px; text-align: center; font-weight: bold;">Root Words<br><span style="font-size: 10px; color: #f2b632;">(${this.subjectMarks.rootWords})</span></th>
                        <th style="border: 1px solid #003d8f; padding: 8px; text-align: center; font-weight: bold;">Tafseer<br><span style="font-size: 10px; color: #f2b632;">(${this.subjectMarks.tafseer})</span></th>
                        <th style="border: 1px solid #003d8f; padding: 8px; text-align: center; font-weight: bold;">Q/A<br><span style="font-size: 10px; color: #f2b632;">(${this.subjectMarks.qa})</span></th>
                        <th style="border: 1px solid #003d8f; padding: 8px; text-align: center; font-weight: bold;">Participation<br><span style="font-size: 10px; color: #f2b632;">(${this.subjectMarks.participation})</span></th>
                        <th style="border: 1px solid #003d8f; padding: 8px; text-align: center; font-weight: bold;">Attendance<br><span style="font-size: 10px; color: #f2b632;">(${this.subjectMarks.attendance})</span></th>
                        <th style="border: 1px solid #003d8f; padding: 8px; text-align: center; font-weight: bold;">Total<br><span style="font-size: 10px; color: #f2b632;">(${this.totalMarks})</span></th>
                        <th style="border: 1px solid #003d8f; padding: 8px; text-align: center; font-weight: bold;">%</th>
                        <th style="border: 1px solid #003d8f; padding: 8px; text-align: center; font-weight: bold;">Rank</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        this.students.forEach((student, index) => {
            const rowStyle = index % 2 === 0 ? 'background-color: #f8f9fa;' : 'background-color: white;';
            tableHTML += `
                <tr style="${rowStyle}">
                    <td style="border: 1px solid #e0e0e0; padding: 8px; text-align: center;">${index + 1}</td>
                    <td style="border: 1px solid #e0e0e0; padding: 8px; text-align: left; font-weight: 500;">${student.name || '-'}${this.getRankDisplayForPDF(student.rank)}</td>
                    <td style="border: 1px solid #e0e0e0; padding: 8px; text-align: center;">${student.quranTranslation}</td>
                    <td style="border: 1px solid #e0e0e0; padding: 8px; text-align: center;">${student.rootWords}</td>
                    <td style="border: 1px solid #e0e0e0; padding: 8px; text-align: center;">${student.tafseer}</td>
                    <td style="border: 1px solid #e0e0e0; padding: 8px; text-align: center;">${student.qa}</td>
                    <td style="border: 1px solid #e0e0e0; padding: 8px; text-align: center;">${student.participation}</td>
                    <td style="border: 1px solid #e0e0e0; padding: 8px; text-align: center;">${student.attendance}</td>
                    <td style="border: 1px solid #e0e0e0; padding: 8px; text-align: center; font-weight: bold; background-color: #e8f4fd;">${student.total}</td>
                    <td style="border: 1px solid #e0e0e0; padding: 8px; text-align: center; font-weight: bold; color: #004aad;">${student.percentage.toFixed(1)}%</td>
                    <td style="border: 1px solid #e0e0e0; padding: 8px; text-align: center; font-weight: bold; color: #f2b632; background-color: #fff8e1;">${student.rank <= 3 ? student.rank : '-'}</td>
                </tr>
            `;
        });
        
        tableHTML += '</tbody></table>';
        return tableHTML;
    }

    createPDFContent(session, para, groupIncharge, coordinator, date, template = 'clean') {
        const tableHTML = this.createPDFTable();
        const highestScore = Math.max(...this.students.map(s => s.total), 0);
        const averageScore = this.students.length > 0 ? 
            (this.students.reduce((sum, s) => sum + s.total, 0) / this.students.length).toFixed(1) : 0;
        
        // Template-specific styles
        let templateStyles = this.getTemplateStyles(template);
        
        return `
            <div style="width: 100%; ${templateStyles.background}; padding: 15px; font-family: Arial, sans-serif; font-size: 12px; line-height: 1.4;">
                <!-- Header -->
                <div style="${templateStyles.header}">
                    <div style="display: flex; align-items: center; justify-content: center;">
                        <div style="width: 60px; height: 60px; border-radius: 50%; border: 3px solid #f2b632; margin-right: 20px; overflow: hidden; background-color: #004aad;">
                            <img src="logo.jpg" alt="Al-Noor International Logo" style="width: 100%; height: 100%; object-fit: contain; display: block;">
                        </div>
                        <div style="text-align: center;">
                            <h1 style="font-size: 24px; font-weight: bold; margin: 0; color: #f2b632;">AL-NOOR INTERNATIONAL</h1>
                            <h2 style="font-size: 16px; font-weight: normal; margin: 0; color: white;">RESULT SHEET</h2>
                        </div>
                    </div>
                </div>
                
                <!-- Bismillah -->
                <div style="text-align: center; margin: 20px 0; padding: 15px; background: linear-gradient(135deg, #f8f9fa 0%, #e3f2fd 100%); border-radius: 10px; border: 2px solid #f2b632;">
                    <div style="font-size: 28px; font-weight: bold; color: #004aad; margin-bottom: 8px; font-family: 'Amiri', 'Scheherazade', 'Noto Naskh Arabic', 'Times New Roman', serif; direction: rtl; line-height: 1.4;">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
                    <div style="font-size: 14px; color: #666; font-style: italic; font-family: 'Times New Roman', serif;">In the name of Allah, the Most Gracious, the Most Merciful</div>
                </div>
                
                <!-- Session Info -->
                <div style="${templateStyles.sessionInfo}">
                    <div style="display: flex; justify-content: space-between; flex-wrap: wrap;">
                        <div style="margin: 3px 0; font-size: 11px;"><strong style="color: #004aad;">Session:</strong> ${session}</div>
                        <div style="margin: 3px 0; font-size: 11px;"><strong style="color: #004aad;">Para:</strong> ${para}</div>
                        <div style="margin: 3px 0; font-size: 11px;"><strong style="color: #004aad;">Total Students:</strong> ${this.students.length}</div>
                    </div>
                </div>
                
                <!-- Results Table -->
                ${tableHTML}
                
                <!-- Summary -->
                <div style="${templateStyles.summary}">
                    <div style="display: flex; justify-content: space-around; flex-wrap: wrap;">
                        <div style="text-align: center; padding: 8px; background-color: white; border-radius: 6px; margin: 3px; min-width: 100px;">
                            <div style="font-weight: bold; color: #004aad; font-size: 10px;">Total Students</div>
                            <div style="font-size: 16px; font-weight: bold; color: #f2b632;">${this.students.length}</div>
                        </div>
                        <div style="text-align: center; padding: 8px; background-color: white; border-radius: 6px; margin: 3px; min-width: 100px;">
                            <div style="font-weight: bold; color: #004aad; font-size: 10px;">Highest Score</div>
                            <div style="font-size: 16px; font-weight: bold; color: #f2b632;">${highestScore}</div>
                        </div>
                        <div style="text-align: center; padding: 8px; background-color: white; border-radius: 6px; margin: 3px; min-width: 100px;">
                            <div style="font-weight: bold; color: #004aad; font-size: 10px;">Average Score</div>
                            <div style="font-size: 16px; font-weight: bold; color: #f2b632;">${averageScore}</div>
                        </div>
                    </div>
                </div>
                
                <!-- Footer -->
                <div style="${templateStyles.footer}">
                    <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11px;">
                        <div><strong>Group In-charge:</strong> ${groupIncharge}</div>
                        <div><strong>Coordinator:</strong> ${coordinator}</div>
                    </div>
                </div>
            </div>
        `;
    }

    getTemplateStyles(template) {
        switch(template) {
            case 'patterned':
                return {
                    background: 'background: white; background-image: radial-gradient(circle at 20% 20%, rgba(242, 182, 50, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(0, 74, 173, 0.1) 0%, transparent 50%), radial-gradient(circle at 40% 60%, rgba(242, 182, 50, 0.05) 0%, transparent 50%); background-size: 100px 100px, 120px 120px, 80px 80px;',
                    header: 'background: linear-gradient(135deg, #004aad 0%, #003d8f 100%); color: white; padding: 25px; margin-bottom: 25px; border-radius: 15px; box-shadow: 0 8px 16px rgba(0, 74, 173, 0.3); position: relative; overflow: hidden;',
                    sessionInfo: 'background: linear-gradient(135deg, #e3f2fd 0%, #f8f9fa 100%); padding: 20px; margin-bottom: 20px; border-left: 8px solid #004aad; border-radius: 0 12px 12px 0; box-shadow: 0 4px 8px rgba(0, 74, 173, 0.1);',
                    summary: 'background: linear-gradient(135deg, #fff8e1 0%, #f8f9fa 100%); padding: 20px; margin-top: 20px; border-left: 8px solid #f2b632; border-radius: 0 12px 12px 0; box-shadow: 0 4px 8px rgba(242, 182, 50, 0.1);',
                    footer: 'background: linear-gradient(135deg, #004aad 0%, #003d8f 100%); color: white; padding: 20px; margin-top: 20px; border-radius: 15px; box-shadow: 0 4px 8px rgba(0, 74, 173, 0.3);'
                };
            case 'modern':
                return {
                    background: 'background: linear-gradient(135deg, #f8f9fa 0%, #e3f2fd 50%, #f0f8ff 100%); position: relative;',
                    header: 'background: linear-gradient(135deg, #004aad 0%, #003d8f 100%); color: white; padding: 30px; margin-bottom: 30px; border-radius: 0; position: relative; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 74, 173, 0.2);',
                    sessionInfo: 'background: white; padding: 20px; margin-bottom: 20px; border-left: 8px solid #004aad; box-shadow: 0 4px 12px rgba(0, 74, 173, 0.15); border-radius: 0 8px 8px 0;',
                    summary: 'background: white; padding: 20px; margin-top: 20px; border-left: 8px solid #f2b632; box-shadow: 0 4px 12px rgba(242, 182, 50, 0.15); border-radius: 0 8px 8px 0;',
                    footer: 'background: linear-gradient(135deg, #004aad 0%, #003d8f 100%); color: white; padding: 20px; margin-top: 20px; border-radius: 0; box-shadow: 0 4px 12px rgba(0, 74, 173, 0.2);'
                };
            default: // clean
                return {
                    background: 'background: white;',
                    header: 'background: #004aad; color: white; padding: 20px; margin-bottom: 20px; border-radius: 8px;',
                    sessionInfo: 'background-color: #f8f9fa; padding: 15px; margin-bottom: 15px; border-left: 4px solid #004aad;',
                    summary: 'background: #f8f9fa; padding: 15px; margin-top: 15px; border-left: 4px solid #f2b632;',
                    footer: 'background: #004aad; color: white; padding: 15px; margin-top: 15px; border-radius: 6px;'
                };
        }
    }
}

// Initialize the application when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.resultGenerator = new ResultGenerator();
});
