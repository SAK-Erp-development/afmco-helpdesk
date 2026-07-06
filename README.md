# Case Study: Enterprise Integration Testing & Test Automation of a Frappe-Powered IT Helpdesk Hub

## Project Architecture Overview
This project presents an end-to-end verification strategy for the **AFMCO Internal Helpdesk portal**. The system consists of an asynchronous client-facing form mapping to a secure backend relational model implemented via a custom Frappe DocType engine (`IT support Request`) within the `SAK ERP Industrial` ecosystem.

### Tech Stack Under Verification
*   **Frontend UI Layer:** HTML5, TailwindCSS Engine, JavaScript Translation Controllers
*   **Application Backend Infrastructure:** Frappe Framework REST API Layers (`api.py`), MariaDB Relational Engine
*   **Quality Engineering Stack:** Python 3, Selenium WebDriver, PyTest Runner, Postman API Testing

---

## Architectural Vulnerabilities Uncovered (Grey-Box Analysis)
By performing a comprehensive structural code audit between the web form interface and the JSON DocType specification configurations, two major production integration risks were isolated:

1. **Role-Based Authorization Leaks (DocPerm Discrepancy):**
   The backend field configuration outlines strict permissions restricted exclusively to `System Manager`, `Administrator`, and `HR Manager` roles. However, the raw public-facing client-side web form issues a direct unauthenticated AJAX transaction query.
   *   **QA Solution Integration:** Developed an API assertion verification block to ensure the endpoint enforces validation controls rejecting unauthenticated token updates.

2. **Data Structure Mismatch Risk:**
   The backend metadata validation profiles define fields such as `full_name`, `email`, and `subject` as basic variable-length string properties.
   *   **QA Solution Integration:** Implemented Boundary Value Analysis automation suites verifying that extreme length text submissions are safely restricted before database truncation errors occur.
