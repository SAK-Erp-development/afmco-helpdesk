# Manual Test Cases & Requirement Traceability Matrix (RTM)

**System Under Test:** AFMCO IT Support Helpdesk
**Backend Target Doctype:** `IT support Request` (Module: SAK ERP Industrial)

## 1. Functional UI & Field Validation (Equivalence Partitioning & Boundary Value Analysis)

| Test Case ID | Test Scenario | Steps to Execute | Test Data | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| **TC-UI-01** | Verify company email restriction domain validation. | 1. Fill fields with valid data.<br>2. Type non-company email.<br>3. Click Submit. | Email: `test@gmail.com` | Form block execution via regex pattern constraint `.*@afmcoltd\.com$`. |
| **TC-UI-02** | Happy Path ticket submission and state generation. | 1. Fill all required fields correctly.<br>2. Click Submit. | Name: `John Doe`<br>Email: `dev@afmcoltd.com`<br>Subject: `Drive Access` | Form sends URL-encoded POST payload to endpoint. Receives JSON status update response. |
| **TC-UI-03** | Missing required fields validation constraints. | 1. Leave "Subject" blank.<br>2. Fill other fields.<br>3. Click Submit. | Subject: `""` | Browser halts submit event. Field highlights using standard HTML5 validation. |

## 2. Integration & Security (Edge Cases)

| Test Case ID | Test Scenario | Steps to Execute | Test Data | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| **TC-SEC-01** | Cross-Site Scripting (XSS) prevention injection test. | 1. Inject script tag into the text fields.<br>2. Submit request. | Subject: `<script>alert('XSS')</script>` | Backend maps fields to `Data` / `Text` types securely. Strings are sanitized; zero script execution occurs. |
| **TC-INT-01** | Workflow DocPerm authorization matrix testing. | 1. Authenticate with "HR Manager" role context.<br>2. Attempt to create a document record. | Role: `HR Manager` | System blocks creation with an authorization error. System allows only `Read`, `Write`, and `Report` per DocPerm schema configuration. |
