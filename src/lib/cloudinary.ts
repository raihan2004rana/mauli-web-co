import { v2 as cloudinary } from 'cloudinary';

const isCloudinaryConfigured = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
);

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export async function uploadImage(fileBuffer: Buffer, fileName?: string): Promise<{ url: string; publicId?: string }> {
  if (isCloudinaryConfigured) {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: 'mauli-web-co',
          resource_type: 'image',
          public_id: fileName ? fileName.replace(/\.[^/.]+$/, "") : undefined,
        },
        (error, result) => {
          if (error || !result) {
            reject(error || new Error('Upload failed'));
          } else {
            resolve({
              url: result.secure_url,
              publicId: result.public_id,
            });
          }
        }
      );
      uploadStream.end(fileBuffer);
    });
  }

  // Graceful standalone fallback: return as optimized base64 data URL
  // so admins can immediately test and upload images without mandatory Cloudinary credentials!
  const mimeType = 'image/jpeg'; // Standard fallback
  const base64 = fileBuffer.toString('base64');
  const dataUrl = `data:${mimeType};base64,${base64}`;
  
  return {
    url: dataUrl,
    publicId: 'local_' + Date.now(),
  };
}
