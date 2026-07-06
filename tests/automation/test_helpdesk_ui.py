import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

@pytest.fixture
def driver():
    options = webdriver.ChromeOptions()
    options.add_argument("--headless")  # Optimizes execution inside CI/CD pipelines
    driver = webdriver.Chrome(options=options)
    driver.implicitly_wait(5)
    yield driver
    driver.quit()

def test_company_email_regex_validation(driver):
    # Navigate to the AFMCO local file source/server instance path
    driver.get("http://localhost:8000/index.html")
    
    # Locate UI form elements by ID mappings matching source code
    name_input = driver.find_element(By.ID, "name")
    email_input = driver.find_element(By.ID, "email")
    subject_input = driver.find_element(By.ID, "subject")
    message_input = driver.find_element(By.ID, "message")
    submit_btn = driver.find_element(By.ID, "form-submit-btn")
    
    # Enter payload data containing invalid email pattern string
    name_input.send_keys("Test Engineer")
    email_input.send_keys("abdul@external-domain.com")  # Bypasses required @afmcoltd.com constraint
    subject_input.send_keys("Automation Alert - Network Offline")
    message_input.send_keys("Testing explicit browser field validation behavior.")
    
    submit_btn.click()
    
    # Assert browser blocks the submit process through intermediate validation flags
    is_valid = driver.execute_script("return document.getElementById('email').checkValidity();")
    assert is_valid is False, "Validation failure: System allowed submission using an invalid corporate email domain."

def test_happy_path_form_submission_flow(driver):
    driver.get("http://localhost:8000/index.html")
    
    driver.find_element(By.ID, "name").send_keys("Test Engineer")
    driver.find_element(By.ID, "email").send_keys("qa@afmcoltd.com")  # Conforms to corporate policy criteria
    driver.find_element(By.ID, "subject").send_keys("Database Connection Failure")
    driver.find_element(By.ID, "message").send_keys("Performing automation test execution tasks.")
    
    driver.find_element(By.ID, "form-submit-btn").click()
    
    # Explicit wait monitor checking state of response feedback element container block
    wait = WebDriverWait(driver, 10)
    msg_box = wait.until(EC.visibility_of_element_located((By.ID, "form-message")))
    
    assert msg_box.is_displayed()
