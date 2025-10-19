

import re
import logging
from collections import Counter
from tqdm import tqdm

# Configuration
LOG_FILE = "D:\\Python Programming\\Logs\\LogFileAnalyzer.log"
ACTIVITY_LOG = 'log_analysis_activity.log'

# Setup logging
logging.basicConfig(
    filename=ACTIVITY_LOG,
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

# Regex pattern for Apache/Nginx log format
LOG_PATTERN = re.compile(
    r'(?P<ip>\d+\.\d+\.\d+\.\d+) - - \[(.*?)\] "(GET|POST|HEAD) (?P<url>\S+) HTTP/.*?" (?P<status>\d{3})'
)

# Counters
status_counter = Counter()
url_counter = Counter()
ip_counter = Counter()

# Read and parse log
with open(LOG_FILE, 'r') as f:
    lines = f.readlines()

logging.info("Starting log analysis...")
for line in tqdm(lines, desc="Analyzing logs"):
    logging.info(f"Processing line: {line.strip()}")
    match = LOG_PATTERN.search(line)
    if match:
        ip = match.group('ip')
        url = match.group('url')
        status = match.group('status')

        status_counter[status] += 1
        url_counter[url] += 1
        ip_counter[ip] += 1

        logging.info(f"Matched IP: {ip}, URL: {url}, Status: {status}")
    else:
        logging.warning(f"No match found for line: {line.strip()}")

# Summary
summary_lines = []
summary_lines.append("\n🔍 Web Server Log Summary")
summary_lines.append("-" * 40)
summary_lines.append(f"Total 404 Errors: {status_counter['404']}")
summary_lines.append("\n📄 Top 5 Requested Pages:")
for url, count in url_counter.most_common(5):
    summary_lines.append(f"{url}: {count} requests")

summary_lines.append("\n🌐 Top 5 IPs by Request Count:")
for ip, count in ip_counter.most_common(5):
    summary_lines.append(f"{ip}: {count} requests")

# Print to console
for line in summary_lines:
    print(line)

# Save summary to file
with open('../Logs/log_summary.txt', 'w', encoding='utf-8') as out:
    for line in summary_lines:
        out.write(line + '\n')

# Log summary
for line in summary_lines:
    logging.info(line)
