'use server'

import cloudinary from "./cloudinary"

export interface CloudinaryUploadInterface {
  api_key: string;
  asset_folder: string;
  asset_id: string;
  bytes: number;
  created_at: string; // ISO date string
  display_name: string;
  etag: string;
  format: string;
  height: number;
  original_filename: string;
  placeholder: boolean;
  public_id: string;
  resource_type: string; // e.g. "image" | "video" | "raw"
  secure_url: string;
  signature: string;
  tags: string[];
  type: string;
  url: string;
  version: number;
  version_id: string;
  width: number;
}

export const uploadImage = async (file:File,folder:string) => {
    const buffer = await file.arrayBuffer()
    const bytes = Buffer.from(buffer)

    return new Promise((resolve,reject)=>{
        cloudinary.uploader.upload_stream({
            resource_type:"auto",
            folder:folder
        }, async (error,result) => {
            if(error){
                return reject(error.message)
            }
            return resolve(result)
        }
    ).end(bytes)
    })
}