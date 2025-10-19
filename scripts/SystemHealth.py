
import psutil
import logging
from datetime import datetime

# Setup logging
logging.basicConfig(
    filename="/Logs/access.log",
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

# Thresholds
CPU_THRESHOLD = 80
MEMORY_THRESHOLD = 80
DISK_THRESHOLD = 90
PROCESS_THRESHOLD = 300

def check_cpu():
    cpu = psutil.cpu_percent(interval=1)
    if cpu > CPU_THRESHOLD:
        alert(f"High CPU usage: {cpu}%")
    return cpu

def check_memory():
    memory = psutil.virtual_memory().percent
    if memory > MEMORY_THRESHOLD:
        alert(f"High Memory usage: {memory}%")
    return memory

def check_disk():
    disk = psutil.disk_usage('/').percent
    if disk > DISK_THRESHOLD:
        alert(f"Low Disk Space: {100 - disk}% free")
    return disk

def check_processes():
    process_count = len(psutil.pids())
    if process_count > PROCESS_THRESHOLD:
        alert(f"Too many running processes: {process_count}")
    return process_count

def alert(message):
    print(f"[ALERT] {message}")
    logging.warning(message)

def main():
    timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    print(f"\n🔍 System Health Check @ {timestamp}")
    logging.info(f"--- System Health Check @ {timestamp} ---")

    cpu = check_cpu()
    memory = check_memory()
    disk = check_disk()
    processes = check_processes()

    # ✅ Log all metrics
    logging.info(f"CPU Usage: {cpu}%")
    logging.info(f"Memory Usage: {memory}%")
    logging.info(f"Disk Usage: {disk}%")
    logging.info(f"Running Processes: {processes}")

if __name__ == "__main__":
    main()
