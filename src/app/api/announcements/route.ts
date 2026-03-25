import { NextResponse } from 'next/server'

// Google Sheet ID - configure via environment variable or use default
const SHEET_ID = process.env.GOOGLE_SHEET_ID || '1sabDydAFgkvqbsJ1MokcrPLpb7_544Acz5AAyy7UVMo'

// Use CSV export URL for public sheets (no API key needed)
const getSheetUrl = (gid: string = '0') => 
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${gid}`

export interface Announcement {
  id: string
  title: string
  description: string
  imageUrl: string | null
  date: string
  type: 'offer' | 'scholarship' | 'notification' | 'event' | 'admission' | 'general'
  priority: number
  link: string | null
  badge: string | null
}

// Convert Google Drive links to direct image URLs
function convertGoogleDriveUrl(url: string): string | null {
  if (!url || typeof url !== 'string') return null
  
  const trimmedUrl = url.trim()
  if (!trimmedUrl) return null
  
  // Already a valid image URL (non-Google Drive)
  if (trimmedUrl.startsWith('data:image') || 
      trimmedUrl.startsWith('blob:') ||
      (trimmedUrl.startsWith('http') && !trimmedUrl.includes('drive.google.com'))) {
    return trimmedUrl
  }
  
  // Extract Google Drive File ID from various URL formats
  let fileId: string | null = null
  
  // Format: https://drive.google.com/file/d/FILE_ID/view or /preview
  const fileMatch = trimmedUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
  if (fileMatch) {
    fileId = fileMatch[1]
  }
  
  // Format: https://drive.google.com/open?id=FILE_ID
  const openMatch = trimmedUrl.match(/[?&]id=([a-zA-Z0-9_-]+)/)
  if (!fileId && openMatch) {
    fileId = openMatch[1]
  }
  
  // Format: https://drive.google.com/uc?id=FILE_ID
  const ucMatch = trimmedUrl.match(/\/uc\?.*id=([a-zA-Z0-9_-]+)/)
  if (!fileId && ucMatch) {
    fileId = ucMatch[1]
  }
  
  // If we found a Google Drive file ID, convert to direct image URL
  if (fileId) {
    return `https://drive.google.com/uc?export=view&id=${fileId}`
  }
  
  // Not a recognized format, return as-is if it looks like a URL
  if (trimmedUrl.startsWith('http')) {
    return trimmedUrl
  }
  
  return null
}

// Parse CSV data from Google Sheets
function parseCSV(csvText: string): Announcement[] {
  let lines = csvText.split('\n').filter(line => line.trim())
  if (lines.length < 2) return []

  // Find the header row (first row with actual column names)
  let headerLineIndex = 0
  for (let i = 0; i < lines.length; i++) {
    const testHeaders = parseCSVLine(lines[i]).map(h => h.toLowerCase().trim())
    // Check if this row has common header names
    const hasValidHeaders = testHeaders.some(h => 
      h.includes('title') || h.includes('name') || h.includes('description') || 
      h.includes('image') || h.includes('date') || h.includes('type')
    )
    if (hasValidHeaders) {
      headerLineIndex = i
      break
    }
  }

  // Parse header
  const headers = parseCSVLine(lines[headerLineIndex]).map(h => h.toLowerCase().trim())
  
  console.log('CSV Headers found:', headers, 'at line', headerLineIndex)

  // Find column indices - flexible column name matching
  const titleIdx = headers.findIndex(h => h.includes('title') || h.includes('heading') || h.includes('name'))
  const descIdx = headers.findIndex(h => h.includes('description') || h.includes('message') || h.includes('desc') || h.includes('content') || h.includes('details'))
  const imageIdx = headers.findIndex(h => h.includes('image') || h.includes('photo') || h.includes('picture') || h.includes('img'))
  const dateIdx = headers.findIndex(h => h.includes('date'))
  const typeIdx = headers.findIndex(h => h.includes('type') || h.includes('category'))
  const priorityIdx = headers.findIndex(h => h.includes('priority') || h.includes('order'))
  const linkIdx = headers.findIndex(h => h.includes('link') || h.includes('url') || h.includes('button'))
  const badgeIdx = headers.findIndex(h => h.includes('badge') || h.includes('label') || h.includes('tag'))

  const announcements: Announcement[] = []

  // Start from the line after the header
  for (let i = headerLineIndex + 1; i < lines.length; i++) {
    try {
      const values = parseCSVLine(lines[i])
      if (values.length === 0 || values.every(v => !v.trim())) continue

      // Skip rows without at least a title
      const title = values[titleIdx >= 0 ? titleIdx : 0]?.trim()
      if (!title || title.toLowerCase() === 'notification' || title === '') continue

      // Try to find image URL - check image column first, then scan all columns for drive URLs
      let rawImageUrl = imageIdx >= 0 ? values[imageIdx]?.trim() : ''
      
      // If no image found in image column, scan all columns for Google Drive URLs
      if (!rawImageUrl || !rawImageUrl.includes('http')) {
        for (const val of values) {
          const trimmed = val?.trim()
          if (trimmed && (trimmed.includes('drive.google.com') || trimmed.includes('lh3.google.com') || trimmed.match(/^https?:\/\/.*\.(jpg|jpeg|png|gif|webp)/i))) {
            rawImageUrl = trimmed
            break
          }
        }
      }

      const validImageUrl = convertGoogleDriveUrl(rawImageUrl)

      const announcement: Announcement = {
        id: `ann-${i}`,
        title: title,
        description: values[descIdx >= 0 ? descIdx : 1]?.trim() || '',
        imageUrl: validImageUrl,
        date: values[dateIdx >= 0 ? dateIdx : 2]?.trim() || new Date().toLocaleDateString(),
        type: normalizeType(values[typeIdx >= 0 ? typeIdx : 3]?.trim().toLowerCase()),
        priority: parseInt(values[priorityIdx >= 0 ? priorityIdx : 4]) || 999,
        link: linkIdx >= 0 ? values[linkIdx]?.trim() || null : null,
        badge: badgeIdx >= 0 ? values[badgeIdx]?.trim() || null : null,
      }

      announcements.push(announcement)
    } catch (err) {
      console.error(`Error parsing row ${i}:`, err)
    }
  }

  return announcements.sort((a, b) => a.priority - b.priority)
}

// Parse CSV line handling quotes
function parseCSVLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    
    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      result.push(current)
      current = ''
    } else {
      current += char
    }
  }
  
  result.push(current)
  return result
}

// Normalize announcement type
function normalizeType(type: string): Announcement['type'] {
  if (!type) return 'general'
  if (type.includes('offer') || type.includes('discount')) return 'offer'
  if (type.includes('scholarship') || type.includes('scholar')) return 'scholarship'
  if (type.includes('admission') || type.includes('enroll')) return 'admission'
  if (type.includes('event') || type.includes('program')) return 'event'
  if (type.includes('urgent') || type.includes('alert') || type.includes('important')) return 'notification'
  return 'general'
}

// Fetch with timeout and retry
async function fetchWithRetry(url: string, retries = 3): Promise<Response> {
  let lastError: Error | null = null
  
  for (let i = 0; i < retries; i++) {
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 15000) // 15 second timeout
      
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; SchoolWebsite/1.0)',
          'Accept': 'text/csv,text/plain,*/*',
          'Accept-Language': 'en-US,en;q=0.9',
        },
        cache: 'no-store',
      })
      
      clearTimeout(timeoutId)
      
      if (response.ok) {
        return response
      }
      
      lastError = new Error(`HTTP ${response.status}: ${response.statusText}`)
    } catch (err) {
      lastError = err as Error
      console.log(`Fetch attempt ${i + 1} failed:`, err)
      // Wait before retry
      if (i < retries - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)))
      }
    }
  }
  
  throw lastError || new Error('Failed to fetch after retries')
}

export async function GET(request: Request) {
  // Check for cache-busting parameter
  const url = new URL(request.url)
  const noCache = url.searchParams.has('_nocache') || url.searchParams.has('t')
  
  try {
    console.log('Fetching announcements from Google Sheets...')
    console.log('Sheet URL:', getSheetUrl())
    
    const response = await fetchWithRetry(getSheetUrl())
    const csvText = await response.text()
    
    console.log('CSV Response length:', csvText.length)
    console.log('CSV Preview:', csvText.substring(0, 300))
    
    if (!csvText || csvText.length < 10) {
      throw new Error('Empty or invalid CSV response')
    }
    
    const announcements = parseCSV(csvText)
    console.log(`Parsed ${announcements.length} announcements`)

    return NextResponse.json({
      success: true,
      data: announcements,
      lastUpdated: new Date().toISOString(),
      source: 'Google Sheets',
      total: announcements.length,
      debug: {
        sheetId: SHEET_ID,
        csvLength: csvText.length,
      }
    }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        'Access-Control-Allow-Origin': '*',
      }
    })
  } catch (error) {
    console.error('Error fetching announcements:', error)
    
    // Return sample data with error info
    return NextResponse.json({
      success: false,
      data: [
        {
          id: 'sample-1',
          title: 'Welcome to Demo RAJDHANI SCHOOL',
          description: 'Configure your Google Sheet to display announcements here. Make sure your sheet is published to the web (File > Share > Publish to web).',
          imageUrl: null,
          date: new Date().toLocaleDateString(),
          type: 'general',
          priority: 1,
          link: null,
          badge: 'Setup Required',
        },
      ] as Announcement[],
      error: error instanceof Error ? error.message : 'Unable to fetch announcements',
      sheetId: SHEET_ID,
      lastUpdated: new Date().toISOString(),
    }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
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
