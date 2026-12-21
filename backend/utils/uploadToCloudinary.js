import { Readable } from "stream";
import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = (buffer, options = {}) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: options.folder || "smart-documents",
        resource_type: options.resource_type || "raw",
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else if (result) {
          resolve(result);
        } else {
          reject(new Error("Cloudinary returned no upload result"));
        }
      }
    );

    const source = Readable.from(buffer);
    source.on("error", reject);
    uploadStream.on("error", reject);
    source.pipe(uploadStream);
  });
};

export default uploadToCloudinary;
