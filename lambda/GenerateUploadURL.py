import boto3
from PIL import Image
import os

s3 = boto3.client("s3")

def lambda_handler(event, context):

    # Get bucket name
    bucket = event["Records"][0]["s3"]["bucket"]["name"]

    # Get uploaded file name
    key = event["Records"][0]["s3"]["object"]["key"]

    print(f"Uploaded File: {key}")

    # Ignore files already in resized folder
    if key.startswith("resized/"):
        return {
            "statusCode": 200,
            "body": "Already resized."
        }

    # Local file paths inside Lambda
    download_path = "/tmp/input-image"
    upload_path = "/tmp/output-image.jpg"

    # Download image
    s3.download_file(bucket, key, download_path)

    # Open image
    image = Image.open(download_path)

    # Resize image
    image.thumbnail((800, 800))

    # Save resized image
    image.save(upload_path)

    # Output file name
    filename = os.path.basename(key)

    resized_key = f"resized/{filename}"

    # Upload resized image
    s3.upload_file(upload_path, bucket, resized_key)

    print("Image resized successfully.")

    return {
        "statusCode": 200,
        "body": "Success"
    }