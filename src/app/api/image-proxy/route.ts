import { NextResponse } from 'next/server'

// Image proxy to bypass CORS restrictions from Google Drive
export async function GET(request: Request) {
  const url = new URL(request.url)
  const imageUrl = url.searchParams.get('url')
  
  if (!imageUrl) {
    return new NextResponse(JSON.stringify({ error: 'Missing url parameter' }), { 
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    })
  }

  try {
    // Decode the URL if it's encoded
    const decodedUrl = decodeURIComponent(imageUrl)
    
    // Convert Google Drive URLs to direct download format
    let fetchUrl = decodedUrl
    
    // Extract file ID from Google Drive URLs
    const fileMatch = decodedUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
    const idMatch = decodedUrl.match(/[?&]id=([a-zA-Z0-9_-]+)/)
    
    if (fileMatch) {
      fetchUrl = `https://drive.google.com/uc?export=download&id=${fileMatch[1]}`
    } else if (idMatch) {
      fetchUrl = `https://drive.google.com/uc?export=download&id=${idMatch[1]}`
    }

    console.log('Proxying image from:', fetchUrl)
    
    // Use AbortController for timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 20000) // 20 second timeout
    
    const response = await fetch(fetchUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Cache-Control': 'no-cache',
      },
      redirect: 'follow',
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      console.error('Image fetch failed:', response.status, response.statusText)
      return new NextResponse(JSON.stringify({ 
        error: 'Failed to fetch image', 
        status: response.status 
      }), { 
        status: response.status,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    const imageBuffer = await response.arrayBuffer()
    
    // Get content type from response or default to jpeg
    let contentType = response.headers.get('content-type') || 'image/jpeg'
    
    // Ensure it's an image content type
    if (!contentType.startsWith('image/')) {
      contentType = 'image/jpeg'
    }

    console.log('Image proxied successfully, size:', imageBuffer.byteLength, 'type:', contentType)

    return new NextResponse(imageBuffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400', // Cache for 24 hours
        'Access-Control-Allow-Origin': '*',
        'Content-Length': imageBuffer.byteLength.toString(),
      },
    })
  } catch (error) {
    console.error('Image proxy error:', error)
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    
    return new NextResponse(JSON.stringify({ 
      error: 'Failed to proxy image',
      details: errorMessage
    }), { 
      status: 500,
      headers: { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      }
    })
  }
}

// Handle OPTIONS for CORS
export async function OPTIONS() {
  return NextResponse.json({}, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    }
  })
}
