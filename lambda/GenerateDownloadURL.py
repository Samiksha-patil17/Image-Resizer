import json
import boto3

s3 = boto3.client("s3")

BUCKET_NAME = "image.resizer.2"

def lambda_handler(event, context):

    try:
        # Get file name from query parameter
        file_name = event["queryStringParameters"]["file"]

        # Generate pre-signed URL for resized image
        download_url = s3.generate_presigned_url(
            ClientMethod="get_object",
            Params={
                "Bucket": BUCKET_NAME,
                "Key": f"resized/{file_name}"
            },
            ExpiresIn=300
        )

        return {
            "statusCode": 200,
            "headers": {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "*",
                "Access-Control-Allow-Methods": "*"
            },
            "body": json.dumps({
                "downloadUrl": download_url
            })
        }

    except Exception as e:
        return {
            "statusCode": 500,
            "headers": {
                "Access-Control-Allow-Origin": "*"
            },
            "body": json.dumps({
                "error": str(e)
            })
        }