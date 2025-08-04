const fs = require('fs')
const path = require('path')
const https = require('https')
const { IncomingMessage } = require('http')

const imageUrls = {
  gallery: [
    'https://images.unsplash.com/photo-1577720580479-7d839d829c73',
    'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3',
    'https://images.unsplash.com/photo-1594794312433-0217b1b9151a'
  ],
  dental: [
    'https://images.unsplash.com/photo-1629909613654-28e377c37b09',
    'https://images.unsplash.com/photo-1588776813246-1b649c3a8e76',
    'https://images.unsplash.com/photo-1606811841689-23dfddce3e95'
  ],
  restaurants: [
    'https://images.unsplash.com/photo-1559339352-11d035aa65de',
    'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae',
    'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17'
  ],
  shops: [
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8',
    'https://images.unsplash.com/photo-1472851294608-062f824d29cc',
    'https://images.unsplash.com/photo-1491933382434-500287f9b54b'
  ],
  services: [
    'https://images.unsplash.com/photo-1544161515-4ab6ce6db874',
    'https://images.unsplash.com/photo-1521133573892-e44906baee46',
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48'
  ],
  events: [
    'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec',
    'https://images.unsplash.com/photo-1505373877841-8d25f7d46678',
    'https://images.unsplash.com/photo-1459749411175-04bf5292ceea'
  ]
}

const imageNames = {
  gallery: ['gallery-1.jpg', 'gallery-2.jpg', 'gallery-3.jpg'],
  dental: ['dental-1.jpg', 'dental-2.jpg', 'dental-3.jpg'],
  restaurants: ['seaside-bistro.jpg', 'urban-kitchen.jpg', 'garden-cafe.jpg'],
  shops: ['coastal-boutique.jpg', 'artisan-market.jpg', 'tech-hub.jpg'],
  services: ['ocean-spa.jpg', 'digital-studio.jpg', 'fitness-center.jpg'],
  events: ['beach-festival.jpg', 'food-fair.jpg', 'art-walk.jpg']
}

async function downloadImage(url: string, filepath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    // Add query parameters for Unsplash image optimization
    const fullUrl = `${url}?auto=format&fit=crop&w=800&q=80`
    
    https.get(fullUrl, (response: typeof IncomingMessage) => {
      if (response.statusCode === 200) {
        const fileStream = fs.createWriteStream(filepath)
        response.pipe(fileStream)
        fileStream.on('finish', () => {
          fileStream.close()
          resolve()
        })
      } else {
        response.resume()
        reject(new Error(`Failed to download: ${response.statusCode}`))
      }
    }).on('error', reject)
  })
}

async function downloadAllImages() {
  const categories = Object.keys(imageUrls) as Array<keyof typeof imageUrls>

  for (const category of categories) {
    const categoryPath = path.join(process.cwd(), 'public', 'images', 'listings', category)
    
    // Ensure directory exists
    if (!fs.existsSync(categoryPath)) {
      fs.mkdirSync(categoryPath, { recursive: true })
    }

    // Download images for category
    for (let i = 0; i < imageUrls[category].length; i++) {
      const url = imageUrls[category][i]
      const filename = imageNames[category][i]
      const filepath = path.join(categoryPath, filename)

      console.log(`Downloading ${category}/${filename}...`)
      try {
        await downloadImage(url, filepath)
        console.log(`Downloaded ${category}/${filename}`)
      } catch (error) {
        console.error(`Failed to download ${category}/${filename}:`, error)
      }
    }
  }
}

downloadAllImages().then(() => {
  console.log('All images downloaded successfully!')
}).catch((error) => {
  console.error('Error downloading images:', error)
}) 