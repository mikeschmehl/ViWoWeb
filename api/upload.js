import { put } from '@vercel/blob';

export default async function handler(request, response) {
  // Check if it's a POST request
  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { filename, content } = request.body;

    if (!filename || !content) {
      return response.status(400).json({ error: 'Filename and content are required' });
    }

    // Upload to Vercel Blob
    const blob = await put(filename, content, {
      access: 'public',
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });

    return response.status(200).json(blob);
  } catch (error) {
    console.error('Upload error:', error);
    return response.status(500).json({ error: 'Internal Server Error' });
  }
}
