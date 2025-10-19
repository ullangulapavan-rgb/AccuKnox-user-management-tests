import os
import tarfile
import paramiko
import logging
from datetime import datetime
# Optional: import boto3 for S3 uploads

# === CONFIGURATION ===
SOURCE_DIR = 'D:\\Python Programming\\Directory'  # Directory to back up
BACKUP_NAME = f'backup_{datetime.now().strftime("%Y%m%d_%H%M%S")}.tar.gz'
BACKUP_PATH = f'/tmp/{BACKUP_NAME}'

REMOTE_HOST = 'your.remote.server.com'
REMOTE_PORT = 22
REMOTE_USER = 'username'
REMOTE_PASSWORD = 'password'
REMOTE_DEST = f'/home/{REMOTE_USER}/backups/{BACKUP_NAME}'

LOG_FILE = "D:\\Python Programming\\Logs\\backup.log"

# === SETUP LOGGING ===
logging.basicConfig(
    filename=LOG_FILE,
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

def compress_directory(source, output_path):
    try:
        with tarfile.open(output_path, "w:gz") as tar:
            tar.add(source, arcname=os.path.basename(source))
        logging.info(f"✅ Directory compressed: {output_path}")
        return True
    except Exception as e:
        logging.error(f"❌ Compression failed: {e}")
        return False

def upload_to_remote(local_path, remote_path):
    try:
        ssh = paramiko.SSHClient()
        ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
        ssh.connect(REMOTE_HOST, port=REMOTE_PORT, username=REMOTE_USER, password=REMOTE_PASSWORD)

        sftp = ssh.open_sftp()
        sftp.put(local_path, remote_path)
        sftp.close()
        ssh.close()

        logging.info(f"✅ Backup uploaded to remote server: {REMOTE_HOST}")
        return True
    except Exception as e:
        logging.error(f"❌ Remote upload failed: {e}")
        return False

# Optional: Upload to AWS S3
# def upload_to_s3(local_path, bucket_name, object_name):
#     try:
#         s3 = boto3.client('s3')
#         s3.upload_file(local_path, bucket_name, object_name)
#         logging.info(f"✅ Backup uploaded to S3: {bucket_name}/{object_name}")
#         return True
#     except Exception as e:
#         logging.error(f"❌ S3 upload failed: {e}")
#         return False

def main():
    logging.info("🚀 Backup process started")
    if compress_directory(SOURCE_DIR, BACKUP_PATH):
        if upload_to_remote(BACKUP_PATH, REMOTE_DEST):
            logging.info("✅ Backup completed successfully")
        else:
            logging.warning("⚠️ Backup compressed but failed to upload")
    else:
        logging.error("❌ Backup failed during compression")

if __name__ == "__main__":
    main()
