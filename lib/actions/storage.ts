'use server'

import { createClient } from '@/lib/supabase/server'
import crypto from 'crypto'

/**
 * Uploads an image File to Supabase Storage.
 * Falls back to returning a base64 data URI if Supabase storage is not configured.
 */
export async function uploadImage(file: File): Promise<string> {
  try {
    const supabase = await createClient()

    // Read file bytes
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const fileExt = file.name.split('.').pop() || 'png'
    const fileName = `${crypto.randomUUID()}.${fileExt}`

    // Attempt to upload to Supabase Storage bucket 'product_images'
    // If this bucket doesn't exist, this will throw, and we will fallback to base64
    const { data, error } = await supabase.storage
      .from('product_images')
      .upload(fileName, buffer, {
        contentType: file.type || 'image/png',
        upsert: false
      })

    if (error) {
      console.warn('Supabase storage upload failed, falling back to base64 data URL:', error.message)
      throw error;
    }

    // Get public URL
    const { data: publicUrlData } = supabase.storage
      .from('product_images')
      .getPublicUrl(fileName)

    return publicUrlData.publicUrl

  } catch (error) {
    // Fallback: Return as base64 data URI
    console.log('Using base64 data URI fallback for image.')
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    return `data:${file.type || 'image/png'};base64,${buffer.toString('base64')}`
  }
}
