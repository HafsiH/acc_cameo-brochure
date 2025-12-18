import React, { useState } from 'react';

const SunIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="currentColor">
    <circle cx="50" cy="50" r="20" />
    {[...Array(8)].map((_, i) => (
      <rect key={i} x="48" y="10" width="4" height="15" rx="2" 
        transform={`rotate(${i * 45} 50 50)`} />
    ))}
  </svg>
);

const HouseIcon = ({ color = "#2D3436", hasPanel = false }) => (
  <svg viewBox="0 0 60 60" className="w-full h-full">
    <path d="M30 8 L5 30 L10 30 L10 52 L50 52 L50 30 L55 30 Z" fill={color} />
    <rect x="20" y="35" width="10" height="17" fill="#FFF" opacity="0.3" />
    <rect x="35" y="35" width="10" height="10" fill="#FFF" opacity="0.3" />
    {hasPanel && (
      <g>
        <rect x="15" y="12" width="30" height="15" fill="#1E3A5F" transform="rotate(-25 30 20)" rx="1" />
        <line x1="20" y1="8" x2="40" y2="8" stroke="#3498DB" strokeWidth="1" transform="rotate(-25 30 20)" />
        <line x1="22" y1="12" x2="22" y2="22" stroke="#3498DB" strokeWidth="0.5" transform="rotate(-25 30 20)" />
        <line x1="30" y1="12" x2="30" y2="22" stroke="#3498DB" strokeWidth="0.5" transform="rotate(-25 30 20)" />
        <line x1="38" y1="12" x2="38" y2="22" stroke="#3498DB" strokeWidth="0.5" transform="rotate(-25 30 20)" />
      </g>
    )}
  </svg>
);

const BrochurePVACC = () => {
  const [currentPage, setCurrentPage] = useState(0);
  
  const pages = [
    // Page 0 - Couverture
    {
      id: 'cover',
      content: (
        <div className="h-full flex flex-col items-center justify-center text-center p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500" />
          <div className="absolute top-10 right-10 animate-spin-slow">
            <SunIcon className="w-32 h-32 text-yellow-200 opacity-50" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-emerald-600 to-transparent" />
          
          <div className="relative z-10">
            <div className="mb-6">
              <SunIcon className="w-24 h-24 text-yellow-200 mx-auto animate-pulse" />
            </div>
            <h1 className="text-5xl font-black text-white mb-4 tracking-tight" style={{fontFamily: 'Georgia, serif'}}>
              L'énergie solaire
            </h1>
            <h2 className="text-3xl font-light text-yellow-100 mb-8" style={{fontFamily: 'Georgia, serif'}}>
              pour tous
            </h2>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-8 py-4 inline-block">
              <p className="text-white text-lg font-medium">
                Comprendre le photovoltaïque<br/>
                et l'autoconsommation collective
              </p>
            </div>
          </div>
          
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 text-sm animate-bounce">
            ↓ Glissez pour découvrir
          </div>
        </div>
      )
    },
    
    // Page 1 - Le soleil, source d'énergie
    {
      id: 'soleil',
      content: (
        <div className="h-full bg-gradient-to-b from-sky-400 to-sky-200 p-8 relative overflow-hidden">
          <div className="absolute top-4 right-4">
            <SunIcon className="w-20 h-20 text-yellow-400 animate-pulse" />
          </div>
          
          <h2 className="text-3xl font-bold text-sky-900 mb-6" style={{fontFamily: 'Georgia, serif'}}>
            ☀️ Le Soleil, notre centrale gratuite
          </h2>
          
          <div className="bg-white/80 backdrop-blur rounded-2xl p-6 mb-6 shadow-xl">
            <p className="text-lg text-gray-700 leading-relaxed">
              Chaque jour, le Soleil envoie sur Terre une quantité d'énergie 
              <span className="font-bold text-orange-600"> 10 000 fois supérieure</span> à 
              ce que l'humanité consomme !
            </p>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-yellow-400/90 rounded-xl p-4 text-center transform hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">🌍</div>
              <div className="text-sm font-bold text-yellow-900">Gratuit</div>
              <div className="text-xs text-yellow-800">Énergie illimitée</div>
            </div>
            <div className="bg-green-400/90 rounded-xl p-4 text-center transform hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">🌱</div>
              <div className="text-sm font-bold text-green-900">Propre</div>
              <div className="text-xs text-green-800">Zéro émission</div>
            </div>
            <div className="bg-blue-400/90 rounded-xl p-4 text-center transform hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">♻️</div>
              <div className="text-sm font-bold text-blue-900">Renouvelable</div>
              <div className="text-xs text-blue-800">Inépuisable</div>
            </div>
          </div>
          
          <div className="bg-amber-100 rounded-2xl p-5 border-l-4 border-amber-500">
            <p className="text-amber-900 font-medium">
              💡 <strong>Le saviez-vous ?</strong><br/>
              En 1 heure, le Soleil fournit assez d'énergie pour alimenter 
              la planète pendant 1 an !
            </p>
          </div>
        </div>
      )
    },
    
    // Page 2 - Comment fonctionne un panneau PV
    {
      id: 'fonctionnement-pv',
      content: (
        <div className="h-full bg-gradient-to-b from-slate-800 to-slate-900 p-8 relative">
          <h2 className="text-3xl font-bold text-white mb-6" style={{fontFamily: 'Georgia, serif'}}>
            ⚡ Comment ça marche ?
          </h2>
          
          <div className="relative bg-slate-700/50 rounded-2xl p-6 mb-6">
            {/* Animation du processus */}
            <div className="flex items-center justify-between">
              <div className="text-center">
                <SunIcon className="w-16 h-16 text-yellow-400 mx-auto animate-pulse" />
                <p className="text-yellow-300 text-sm mt-2 font-medium">Lumière</p>
              </div>
              
              <div className="flex-1 mx-4 relative h-2">
                <div className="absolute inset-0 bg-yellow-400/30 rounded-full" />
                <div className="absolute inset-0 bg-yellow-400 rounded-full animate-flow" 
                  style={{animation: 'flow 2s ease-in-out infinite'}} />
              </div>
              
              <div className="text-center">
                <div className="w-16 h-12 bg-blue-900 rounded mx-auto relative overflow-hidden">
                  <div className="absolute inset-0 grid grid-cols-3 gap-px p-1">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="bg-blue-600 rounded-sm" />
                    ))}
                  </div>
                </div>
                <p className="text-blue-300 text-sm mt-2 font-medium">Panneau PV</p>
              </div>
              
              <div className="flex-1 mx-4 relative h-2">
                <div className="absolute inset-0 bg-green-400/30 rounded-full" />
                <div className="absolute inset-0 bg-green-400 rounded-full"
                  style={{animation: 'flow 2s ease-in-out infinite', animationDelay: '1s'}} />
              </div>
              
              <div className="text-center">
                <div className="text-4xl">🔌</div>
                <p className="text-green-300 text-sm mt-2 font-medium">Électricité</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="bg-blue-500/20 rounded-xl p-4 flex items-start gap-4">
              <span className="text-3xl">1️⃣</span>
              <div>
                <h3 className="text-blue-300 font-bold">Les photons arrivent</h3>
                <p className="text-blue-100 text-sm">La lumière du soleil est composée de petites particules appelées photons</p>
              </div>
            </div>
            
            <div className="bg-purple-500/20 rounded-xl p-4 flex items-start gap-4">
              <span className="text-3xl">2️⃣</span>
              <div>
                <h3 className="text-purple-300 font-bold">Les électrons bougent</h3>
                <p className="text-purple-100 text-sm">Les photons "poussent" les électrons dans le silicium des cellules</p>
              </div>
            </div>
            
            <div className="bg-green-500/20 rounded-xl p-4 flex items-start gap-4">
              <span className="text-3xl">3️⃣</span>
              <div>
                <h3 className="text-green-300 font-bold">Le courant circule</h3>
                <p className="text-green-100 text-sm">Ce mouvement crée un courant électrique : c'est l'effet photovoltaïque !</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    
    // Page 3 - Autoconsommation individuelle vs collective
    {
      id: 'types-autoconso',
      content: (
        <div className="h-full bg-gradient-to-br from-emerald-500 to-teal-600 p-8">
          <h2 className="text-3xl font-bold text-white mb-6" style={{fontFamily: 'Georgia, serif'}}>
            🏠 Deux façons de consommer local
          </h2>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Individuelle */}
            <div className="bg-white/90 rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-orange-400 text-white text-xs px-3 py-1 rounded-bl-xl font-bold">
                INDIVIDUEL
              </div>
              <div className="w-20 h-20 mx-auto mb-3">
                <HouseIcon color="#E67E22" hasPanel={true} />
              </div>
              <h3 className="text-lg font-bold text-gray-800 text-center mb-2">
                Autoconsommation individuelle
              </h3>
              <p className="text-sm text-gray-600 text-center">
                Je produis et je consomme<br/>
                <strong>chez moi, pour moi</strong>
              </p>
              <div className="mt-3 text-center">
                <span className="inline-block bg-orange-100 text-orange-700 text-xs px-3 py-1 rounded-full">
                  1 maison = 1 installation
                </span>
              </div>
            </div>
            
            {/* Collective */}
            <div className="bg-white/90 rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs px-3 py-1 rounded-bl-xl font-bold">
                COLLECTIF
              </div>
              <div className="flex justify-center gap-1 mb-3">
                <div className="w-12 h-12"><HouseIcon color="#27AE60" hasPanel={true} /></div>
                <div className="w-12 h-12"><HouseIcon color="#3498DB" /></div>
                <div className="w-12 h-12"><HouseIcon color="#9B59B6" /></div>
              </div>
              <h3 className="text-lg font-bold text-gray-800 text-center mb-2">
                Autoconsommation collective
              </h3>
              <p className="text-sm text-gray-600 text-center">
                On produit et on partage<br/>
                <strong>entre voisins</strong>
              </p>
              <div className="mt-3 text-center">
                <span className="inline-block bg-emerald-100 text-emerald-700 text-xs px-3 py-1 rounded-full">
                  Ensemble, c'est mieux !
                </span>
              </div>
            </div>
          </div>
          
          <div className="bg-white/20 backdrop-blur rounded-2xl p-5">
            <h3 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
              <span className="text-2xl">🤝</span> L'ACC, c'est quoi exactement ?
            </h3>
            <p className="text-white/90 leading-relaxed">
              L'<strong>Autoconsommation Collective</strong> permet à un groupe de voisins 
              (maisons, immeubles, commerces, mairie...) de <strong>partager l'électricité solaire</strong> produite 
              localement, via le réseau électrique existant.
            </p>
          </div>
        </div>
      )
    },
    
    // Page 4 - Comment fonctionne l'ACC
    {
      id: 'fonctionnement-acc',
      content: (
        <div className="h-full bg-gradient-to-b from-indigo-900 to-purple-900 p-6 relative overflow-hidden">
          <h2 className="text-2xl font-bold text-white mb-4" style={{fontFamily: 'Georgia, serif'}}>
            🔄 Comment l'énergie est partagée ?
          </h2>
          
          {/* Schéma animé */}
          <div className="bg-white/10 backdrop-blur rounded-2xl p-4 mb-4 relative">
            <div className="flex justify-center items-center gap-2 mb-4">
              {/* Producteur */}
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-1 relative">
                  <span className="text-2xl">🏫</span>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-300 rounded-full flex items-center justify-center">
                    <SunIcon className="w-4 h-4 text-yellow-700" />
                  </div>
                </div>
                <p className="text-yellow-300 text-xs font-medium">Producteur</p>
              </div>
              
              {/* Flèches vers consommateurs */}
              <div className="flex flex-col gap-2">
                <div className="h-0.5 w-8 bg-gradient-to-r from-yellow-400 to-green-400 animate-pulse" />
                <div className="h-0.5 w-8 bg-gradient-to-r from-yellow-400 to-blue-400 animate-pulse" style={{animationDelay: '0.3s'}} />
                <div className="h-0.5 w-8 bg-gradient-to-r from-yellow-400 to-purple-400 animate-pulse" style={{animationDelay: '0.6s'}} />
              </div>
              
              {/* Réseau Enedis */}
              <div className="bg-gray-700 rounded-xl p-3 mx-2">
                <div className="text-2xl text-center">⚡</div>
                <p className="text-gray-300 text-xs text-center">Réseau<br/>Enedis</p>
              </div>
              
              {/* Flèches vers consommateurs */}
              <div className="flex flex-col gap-2">
                <div className="h-0.5 w-8 bg-gradient-to-r from-green-400 to-green-300 animate-pulse" style={{animationDelay: '0.9s'}} />
                <div className="h-0.5 w-8 bg-gradient-to-r from-blue-400 to-blue-300 animate-pulse" style={{animationDelay: '1.2s'}} />
                <div className="h-0.5 w-8 bg-gradient-to-r from-purple-400 to-purple-300 animate-pulse" style={{animationDelay: '1.5s'}} />
              </div>
              
              {/* Consommateurs */}
              <div className="flex flex-col gap-1">
                <div className="w-10 h-10 bg-green-400 rounded-lg flex items-center justify-center">
                  <span className="text-lg">🏠</span>
                </div>
                <div className="w-10 h-10 bg-blue-400 rounded-lg flex items-center justify-center">
                  <span className="text-lg">🏢</span>
                </div>
                <div className="w-10 h-10 bg-purple-400 rounded-lg flex items-center justify-center">
                  <span className="text-lg">🏪</span>
                </div>
              </div>
            </div>
            
            <p className="text-white/80 text-center text-sm">
              L'électricité passe par le réseau existant et est <strong className="text-yellow-300">répartie automatiquement</strong>
            </p>
          </div>
          
          {/* Les acteurs */}
          <div className="space-y-2">
            <div className="bg-yellow-500/20 rounded-xl p-3 flex items-center gap-3">
              <span className="text-2xl">🏫</span>
              <div>
                <h4 className="text-yellow-300 font-bold text-sm">Le(s) Producteur(s)</h4>
                <p className="text-yellow-100 text-xs">Installe les panneaux et produit l'électricité</p>
              </div>
            </div>
            
            <div className="bg-blue-500/20 rounded-xl p-3 flex items-center gap-3">
              <span className="text-2xl">🏠</span>
              <div>
                <h4 className="text-blue-300 font-bold text-sm">Les Consommateurs</h4>
                <p className="text-blue-100 text-xs">Reçoivent l'électricité locale à prix réduit</p>
              </div>
            </div>
            
            <div className="bg-purple-500/20 rounded-xl p-3 flex items-center gap-3">
              <span className="text-2xl">👥</span>
              <div>
                <h4 className="text-purple-300 font-bold text-sm">La PMO (Personne Morale Organisatrice)</h4>
                <p className="text-purple-100 text-xs">Organise le partage et fait le lien avec Enedis</p>
              </div>
            </div>
            
            <div className="bg-gray-500/20 rounded-xl p-3 flex items-center gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <h4 className="text-gray-300 font-bold text-sm">Enedis & les compteurs Linky</h4>
                <p className="text-gray-100 text-xs">Mesure et calcule qui reçoit quoi</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    
    // Page 5 - Les avantages
    {
      id: 'avantages',
      content: (
        <div className="h-full bg-gradient-to-br from-green-400 to-emerald-600 p-8">
          <h2 className="text-3xl font-bold text-white mb-6" style={{fontFamily: 'Georgia, serif'}}>
            ✨ Pourquoi c'est génial ?
          </h2>
          
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5 flex items-center gap-4 transform hover:scale-102 transition-transform shadow-lg">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">💰</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Économies sur la facture</h3>
                <p className="text-sm text-gray-600">L'électricité locale coûte moins cher que celle du réseau classique</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-5 flex items-center gap-4 transform hover:scale-102 transition-transform shadow-lg">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">🌍</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Bon pour la planète</h3>
                <p className="text-sm text-gray-600">Énergie 100% renouvelable, zéro CO₂ émis</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-5 flex items-center gap-4 transform hover:scale-102 transition-transform shadow-lg">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">🤝</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Lien social</h3>
                <p className="text-sm text-gray-600">Un projet collectif qui rassemble les voisins</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-5 flex items-center gap-4 transform hover:scale-102 transition-transform shadow-lg">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">🔒</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Sécurité d'approvisionnement</h3>
                <p className="text-sm text-gray-600">Moins dépendant des prix du marché de l'énergie</p>
              </div>
            </div>
          </div>
          
          <div className="mt-6 bg-white/20 rounded-xl p-4 text-center">
            <p className="text-white font-medium">
              🎯 Pas besoin d'installer de panneaux chez vous pour participer !
            </p>
          </div>
        </div>
      )
    },
    
    // Page 6 - Chiffres clés
    {
      id: 'chiffres',
      content: (
        <div className="h-full bg-gradient-to-b from-slate-900 to-slate-800 p-8">
          <h2 className="text-3xl font-bold text-white mb-6" style={{fontFamily: 'Georgia, serif'}}>
            📊 L'ACC en chiffres
          </h2>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-5 text-center">
              <div className="text-4xl font-black text-white mb-1">2 km</div>
              <p className="text-white/90 text-sm">Distance max. entre participants (standard)</p>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl p-5 text-center">
              <div className="text-4xl font-black text-white mb-1">20 km</div>
              <p className="text-white/90 text-sm">En zone rurale (sur dérogation)</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl p-5 text-center">
              <div className="text-4xl font-black text-white mb-1">15 min</div>
              <p className="text-white/90 text-sm">Pas de calcul de la répartition</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl p-5 text-center">
              <div className="text-4xl font-black text-white mb-1">500+</div>
              <p className="text-white/90 text-sm">Opérations ACC en France</p>
            </div>
          </div>
          
          <div className="bg-white/10 rounded-2xl p-5">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <span className="text-xl">📈</span> Une croissance exponentielle
            </h3>
            <div className="flex items-end justify-between h-24 gap-2">
              {[
                { year: '2018', height: '10%', ops: '6' },
                { year: '2020', height: '25%', ops: '50' },
                { year: '2022', height: '45%', ops: '114' },
                { year: '2023', height: '70%', ops: '259' },
                { year: '2025', height: '100%', ops: '500+' },
              ].map((item, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div className="text-white text-xs mb-1">{item.ops}</div>
                  <div 
                    className="w-full bg-gradient-to-t from-green-500 to-emerald-400 rounded-t-lg transition-all duration-500"
                    style={{ height: item.height }}
                  />
                  <div className="text-gray-400 text-xs mt-1">{item.year}</div>
                </div>
              ))}
            </div>
            <p className="text-gray-400 text-xs text-center mt-2">Nombre d'opérations ACC en France</p>
          </div>
        </div>
      )
    },
    
    // Page 7 - Conclusion / Call to action
    {
      id: 'conclusion',
      content: (
        <div className="h-full bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 p-8 relative overflow-hidden">
          <div className="absolute top-10 left-10 opacity-20">
            <SunIcon className="w-40 h-40 text-yellow-200 animate-spin-slow" />
          </div>
          
          <div className="relative z-10 h-full flex flex-col justify-center">
            <h2 className="text-4xl font-black text-white mb-6 text-center" style={{fontFamily: 'Georgia, serif'}}>
              Prêt à passer<br/>au solaire collectif ?
            </h2>
            
            <div className="bg-white/20 backdrop-blur rounded-2xl p-6 mb-6">
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="text-5xl">🌞</span>
                <span className="text-5xl">→</span>
                <span className="text-5xl">🏘️</span>
                <span className="text-5xl">→</span>
                <span className="text-5xl">💚</span>
              </div>
              <p className="text-white text-center text-lg">
                <strong>Ensemble</strong>, produisons et partageons<br/>
                une énergie <strong>propre</strong>, <strong>locale</strong> et <strong>économique</strong>
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="bg-white rounded-xl p-4 flex items-center gap-3">
                <span className="text-2xl">📞</span>
                <div>
                  <p className="font-bold text-gray-800">Contactez votre mairie</p>
                  <p className="text-sm text-gray-600">Pour savoir si un projet existe près de chez vous</p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-4 flex items-center gap-3">
                <span className="text-2xl">🌐</span>
                <div>
                  <p className="font-bold text-gray-800">Plus d'infos sur enedis.fr</p>
                  <p className="text-sm text-gray-600">Guide complet de l'autoconsommation collective</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <p className="text-white/80 text-sm">
                Document réalisé par l'équipe projet CAMEO • 2025
              </p>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="w-full max-w-md mx-auto bg-gray-100 min-h-screen relative" style={{fontFamily: 'system-ui, -apple-system, sans-serif'}}>
      {/* Navigation */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-black/50 backdrop-blur-md rounded-full px-4 py-2 flex gap-2">
        {pages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === currentPage ? 'bg-white w-6' : 'bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
      
      {/* Contenu de la page */}
      <div className="min-h-screen">
        {pages[currentPage].content}
      </div>
      
      {/* Boutons de navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-4">
        {currentPage > 0 && (
          <button
            onClick={() => setCurrentPage(p => p - 1)}
            className="bg-white/90 backdrop-blur shadow-lg rounded-full px-6 py-3 font-medium text-gray-700 hover:bg-white transition-all flex items-center gap-2"
          >
            ← Précédent
          </button>
        )}
        {currentPage < pages.length - 1 && (
          <button
            onClick={() => setCurrentPage(p => p + 1)}
            className="bg-white/90 backdrop-blur shadow-lg rounded-full px-6 py-3 font-medium text-gray-700 hover:bg-white transition-all flex items-center gap-2"
          >
            Suivant →
          </button>
        )}
      </div>
      
      <style>{`
        @keyframes flow {
          0%, 100% { transform: scaleX(0); transform-origin: left; }
          50% { transform: scaleX(1); transform-origin: left; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default BrochurePVACC;
