# Al-Noor International Result Generator

A comprehensive, offline-capable web application for generating student result sheets that matches the exact format of your existing Para 10 PDF.

## Features

✅ **Exact Format Reproduction** - Matches your current result sheet layout perfectly
✅ **Real-time Calculations** - Auto-calculates totals, percentages, and rankings
✅ **Dynamic Student Management** - Add/remove students as needed
✅ **PDF Generation** - Export professional PDFs with Al-Noor International branding
✅ **Offline Capable** - Works without internet connection
✅ **Brand Consistent** - Uses official navy blue (#004aad) and gold (#f2b632) colors

## How to Use

### 1. Open the Application
- Simply open `index.html` in any modern web browser
- No installation or server setup required

### 2. Enter Session Details
- Fill in the session information (e.g., 2024-2025)
- Enter para number, group in-charge, coordinator name
- Date is automatically set to today's date

### 3. Add Student Data
- Click "Add Student" to add new student rows
- Enter student names and marks for each subject:
  - Quran Translation (out of 10)
  - Root Words (out of 5)
  - Tafseer (out of 10)
  - Q/A (out of 15)
  - Participation (out of 5)
  - Attendance (out of 5)

### 4. Automatic Features
- **Totals** calculate automatically as you type
- **Percentages** update in real-time
- **Rankings** are assigned automatically with proper tie-breaking
- **Summary statistics** show total students, highest score, and average

### 5. Generate PDF
- Click "Generate PDF" to create a professional result sheet
- PDF includes all branding, session details, and student data
- Automatically named as `Para[Number]_Session[Year].pdf`

## Quick Start

1. **Test with Sample Data**: Click "Add Sample Data" to see the application in action
2. **Customize**: Modify the sample data or clear it to add your own students
3. **Generate PDF**: Click "Generate PDF" to create your first result sheet

## File Structure

```
ParaResult/
├── index.html          # Main application file
├── styles.css          # Styling and branding
├── script.js           # Application logic
├── README.md           # This file
├── logo.jpg            # Al-Noor International logo
├── rectangle thingy.jpg # Additional branding elements
└── Para 10.pdf         # Reference format
```

## Technical Details

- **Frontend**: Pure HTML, CSS, and JavaScript (no frameworks required)
- **PDF Generation**: Uses html2pdf.js library
- **Offline Capable**: Works without internet after initial load
- **Responsive**: Adapts to different screen sizes
- **Print Ready**: Optimized for both screen and print

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with JavaScript enabled

## Customization

The application is designed to be easily customizable:

- **Colors**: Modify the CSS variables in `styles.css`
- **Logo**: Replace the logo elements in the HTML
- **Table Structure**: Adjust the table columns in both HTML and JavaScript
- **PDF Format**: Modify the PDF generation functions in `script.js`

## Support

This application is designed to be completely self-contained and offline-capable. All data is processed locally in your browser - no data is sent to external servers.

For any modifications or enhancements, the code is well-commented and structured for easy maintenance.
