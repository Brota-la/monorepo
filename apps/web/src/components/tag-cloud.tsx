"use client"

interface TagCloudProps {
  urls: Array<{
    id: string
    slug: string
    clicks: Array<any>
  }>
}

export default function TagCloud({ urls }: TagCloudProps) {
  // Calculate min and max clicks for scaling
  const clickCounts = urls.map(url => url.clicks.length)
  const minClicks = Math.min(...clickCounts, 0)
  const maxClicks = Math.max(...clickCounts, 1)
  
  // Function to calculate font size based on clicks
  const getFontSize = (clicks: number): string => {
    if (maxClicks === minClicks) {
      return 'text-lg' // All same, use medium size
    }
    
    const ratio = (clicks - minClicks) / (maxClicks - minClicks)
    
    if (ratio >= 0.8) return 'text-3xl'
    if (ratio >= 0.6) return 'text-2xl'
    if (ratio >= 0.4) return 'text-xl'
    if (ratio >= 0.2) return 'text-lg'
    return 'text-base'
  }

  // Function to get color based on clicks
  const getColor = (clicks: number): string => {
    if (maxClicks === minClicks) {
      return 'text-purple-600 hover:text-purple-700'
    }
    
    const ratio = (clicks - minClicks) / (maxClicks - minClicks)
    
    if (ratio >= 0.8) return 'text-purple-700 hover:text-purple-800 font-bold'
    if (ratio >= 0.6) return 'text-purple-600 hover:text-purple-700 font-semibold'
    if (ratio >= 0.4) return 'text-blue-600 hover:text-blue-700 font-medium'
    if (ratio >= 0.2) return 'text-green-600 hover:text-green-700'
    return 'text-gray-600 hover:text-gray-700'
  }

  // Function to get opacity based on clicks
  const getOpacity = (clicks: number): string => {
    if (maxClicks === minClicks) {
      return 'opacity-100'
    }
    
    const ratio = (clicks - minClicks) / (maxClicks - minClicks)
    
    if (ratio >= 0.6) return 'opacity-100'
    if (ratio >= 0.3) return 'opacity-80'
    return 'opacity-60'
  }

  const handleTagClick = (slug: string) => {
    const fullUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/${slug}`
    navigator.clipboard.writeText(fullUrl)
    
    // Optional: Show toast notification
    const event = new CustomEvent('toast', { 
      detail: { message: 'Link copiado!', type: 'success' } 
    })
    window.dispatchEvent(event)
  }

  if (urls.length === 0) {
    return null
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex flex-wrap gap-4 items-center justify-center">
        {urls.map((url) => {
          const clicks = url.clicks.length
          const readableSlug = url.slug.replace(/-/g, ' ')
          
          return (
            <button
              key={url.id}
              onClick={() => handleTagClick(url.slug)}
              className={`
                ${getFontSize(clicks)}
                ${getColor(clicks)}
                ${getOpacity(clicks)}
                transition-all duration-200 hover:scale-110
                px-3 py-2 rounded-lg hover:bg-purple-50
                cursor-pointer select-none
              `}
              title={`${clicks} ${clicks === 1 ? 'clique' : 'cliques'} - Clique para copiar`}
            >
              <span className="inline-block">
                Brota lá <span className="font-semibold">{readableSlug}</span>
              </span>
              <span className="ml-2 text-xs opacity-60">
                ({clicks})
              </span>
            </button>
          )
        })}
      </div>
      
      {/* Legend */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-sm text-gray-500 text-center">
          💡 <strong>Dica:</strong> Quanto maior o texto, mais cliques o link tem! Clique para copiar.
        </p>
      </div>
    </div>
  )
}
