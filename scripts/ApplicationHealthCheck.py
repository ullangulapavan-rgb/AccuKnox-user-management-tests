import requests
import logging
from datetime import datetime

# Target URL
APP_URL = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'

# Setup logging
logging.basicConfig(
    filename="D:\\Python Programming\\Logs\\OrangeLogs.log",
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

def check_application(url):
    timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    logging.info(f"--- Uptime Check @ {timestamp} ---")

    try:
        response = requests.get(url, timeout=5)
        status_code = response.status_code

        if 200 <= status_code < 300:
            message = f"✅ OrangeHRM App is UP (Status: {status_code})"
            logging.info(message)
        else:
            message = f"⚠️ OrangeHRM App is DOWN (Status: {status_code})"
            logging.warning(message)

    except requests.exceptions.RequestException as e:
        message = f"❌ OrangeHRM App is DOWN (Error: {e})"
        logging.error(message)

if __name__ == "__main__":
    check_application(APP_URL)
