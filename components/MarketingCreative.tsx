import React from 'react'

interface MarketingCreativeProps {
  imageUrl: string
  theme: 'luxury' | 'festival' | 'minimal' | 'social'
  productName: string
  sellingPrice: number
  category: string
}

export default function MarketingCreative({ imageUrl, theme, productName, sellingPrice, category }: MarketingCreativeProps) {
  
  if (theme === 'luxury') {
    return (
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden group shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-900 to-black z-0" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={imageUrl} 
          alt={productName} 
          className="absolute inset-0 w-full h-full object-contain p-12 z-10 drop-shadow-2xl opacity-90 mix-blend-screen"
          style={{ filter: 'contrast(1.1) brightness(1.1)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-20" />
        <div className="absolute inset-0 border-[12px] border-zinc-800/40 rounded-2xl z-30 m-4 pointer-events-none" />
        
        <div className="absolute bottom-10 left-10 right-10 z-40 text-center">
          <p className="text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] font-serif mb-2">Premium Collection</p>
          <h3 className="text-white text-3xl font-serif font-light tracking-wide leading-tight">{productName}</h3>
          <div className="w-12 h-px bg-[#D4AF37] mx-auto mt-4 mb-3" />
          <p className="text-zinc-400 font-serif italic text-sm">Experience True Elegance</p>
        </div>
      </div>
    )
  }

  if (theme === 'festival') {
    return (
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden group shadow-2xl bg-[#5E1224]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/gold-scale.png')] opacity-20 z-0" />
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-500/40 blur-3xl rounded-full z-0" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-yellow-500/30 blur-3xl rounded-full z-0" />
        
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={imageUrl} 
          alt={productName} 
          className="absolute inset-0 w-full h-full object-contain p-8 z-10 drop-shadow-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#5E1224] via-[#5E1224]/40 to-transparent z-20" />
        
        <div className="absolute bottom-8 left-8 right-8 z-40 flex flex-col items-center">
          <div className="bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 text-transparent bg-clip-text font-bold text-4xl mb-1 text-center font-serif">
            GRAND FESTIVE SALE
          </div>
          <h3 className="text-white text-lg font-medium text-center shadow-black drop-shadow-lg">{productName}</h3>
          <div className="mt-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold px-6 py-2 rounded-full text-sm shadow-xl transform -rotate-2">
            Special Price: ₹{sellingPrice}
          </div>
        </div>
      </div>
    )
  }

  if (theme === 'minimal') {
    return (
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden group shadow-lg bg-[#F5F5F7] border border-black/5">
        <div className="absolute top-8 left-8 z-40">
          <p className="text-black/40 text-xs font-semibold tracking-widest uppercase">{category}</p>
        </div>
        
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={imageUrl} 
          alt={productName} 
          className="absolute inset-0 w-full h-full object-contain p-16 z-10 mix-blend-multiply"
        />
        
        <div className="absolute bottom-8 left-8 right-8 z-40 flex justify-between items-end">
          <div>
            <h3 className="text-black text-2xl font-bold tracking-tight">{productName}</h3>
            <p className="text-black/50 text-sm mt-1 font-medium">New Arrival</p>
          </div>
          <div className="text-black text-xl font-bold">
            ₹{sellingPrice}
          </div>
        </div>
      </div>
    )
  }

  // Social Theme (Pop/Modern)
  return (
    <div className="relative w-full aspect-square rounded-2xl overflow-hidden group shadow-2xl bg-fuchsia-600">
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500 to-purple-700 z-0" />
      <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/diagonal-striped-brick.png')] opacity-10 z-0" />
      
      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-24 h-24 bg-yellow-400 rounded-full mix-blend-overlay z-0 blur-xl" />
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-emerald-400 rounded-full mix-blend-overlay z-0 blur-2xl" />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img 
        src={imageUrl} 
        alt={productName} 
        className="absolute inset-0 w-full h-full object-contain p-8 z-10 drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] transform scale-105"
      />
      
      <div className="absolute top-6 left-6 z-40">
        <div className="bg-black text-white text-xs font-black uppercase italic px-4 py-2 transform -skew-x-12 inline-block">
          Trending Now 🔥
        </div>
      </div>

      <div className="absolute bottom-8 left-8 right-8 z-40">
        <div className="bg-white p-4 rounded-xl shadow-2xl transform rotate-1 border-4 border-black">
          <h3 className="text-black text-xl font-black uppercase leading-none mb-1">{productName}</h3>
          <div className="flex justify-between items-center mt-3">
            <span className="text-fuchsia-600 font-bold text-sm">Shop Now!</span>
            <span className="bg-black text-white font-black px-3 py-1 text-sm rounded">₹{sellingPrice}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
