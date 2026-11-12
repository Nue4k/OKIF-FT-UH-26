import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Helper untuk mengekstrak public_id dari URL Cloudinary
 * dan menghapus filenya dari server Cloudinary.
 */
export const deleteImageFromCloudinary = async (imageUrl: string) => {
  if (!imageUrl || !imageUrl.includes("cloudinary.com")) return;
  
  try {
    // Format URL Cloudinary: 
    // https://res.cloudinary.com/<cloud_name>/image/upload/v<version>/<folder>/<filename>.<ext>
    // public_id = <folder>/<filename>
    
    const parts = imageUrl.split("/upload/");
    if (parts.length < 2) return;
    
    // Hapus parameter transformasi dan versi (v<digits>/) di awal path
    const pathWithoutVersion = parts[1].replace(
      /^(?:[a-zA-Z0-9_,]+:[a-zA-Z0-9_,]+|[a-zA-Z0-9_,]+\/)*(?:v\d+\/)/,
      ""
    );
    // Hapus hanya ekstensi file paling akhir (.jpg, .webp, dll)
    const publicId = pathWithoutVersion.replace(/\.[a-zA-Z0-9]+$/, "");
    
    if (publicId) {
      await cloudinary.uploader.destroy(publicId);
      console.log(`Berhasil menghapus gambar dari Cloudinary: ${publicId}`);
    }
  } catch (error) {
    console.error("Gagal menghapus gambar dari Cloudinary:", error);
  }
};
