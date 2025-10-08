import * as Minio from "minio";
import { v4 as uuidv4 } from "uuid";

const minioClient = new Minio.Client({
  endPoint: "localhost",
  port: 9000,
  useSSL: false,
  accessKey: "admin",
  secretKey: "optiplexgx1",
});

const BUCKET = "products";

export async function uploadImageToMinio(file) {

  const objectName = `${uuidv4()}-${file.originalname}`;

  // Ensure bucket exists
  const exists = await minioClient.bucketExists(BUCKET);
  if (!exists) {
    await minioClient.makeBucket(BUCKET, "us-east-1");
  }

  // Upload image (buffer from multer.memoryStorage)
  await minioClient.putObject(BUCKET, objectName, file.buffer);

  // Return the image path (or presigned URL if you prefer)
  return `${BUCKET}/${objectName}`;
}

export async function getImageUrlFromMinio(objectPath) {
  try {
    const [bucket, ...objectParts] = objectPath.split("/");
    const objectName = objectParts.join("/");

    const url = await minioClient.presignedGetObject(
      bucket,
      objectName,
      60 * 60 // 1 hour
    );
    return url;
  } catch (err) {
    console.error("Failed to generate presigned URL:", err);
    return null;
  }
}

export async function getProductImageBinary(objectName) {
  try{
    const stream = await minioClient.getObject(BUCKET, objectName);
    return stream;
  }catch (err) {
    console.error("Failed to retrieve image:", err);
    return null;
  }
}