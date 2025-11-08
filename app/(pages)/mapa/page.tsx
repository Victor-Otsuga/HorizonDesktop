"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone } from "lucide-react"
import { useState, useCallback } from "react"
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from "@react-google-maps/api"

const mapContainerStyle = {
  width: "100%",
  height: "100%",
}

const center = {
  lat: -23.5505,
  lng: -46.6333,
}

const defaultMapOptions = {
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: true,
}

interface Mechanic {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
  phone: string
  note: string
}

const MOCK_MECHANICS: Mechanic[] = [
  {
    id: '1',
    name: 'Automáticos Mooca',
    address: 'Mooca, São Paulo',
    latitude: -23.5365,
    longitude: -46.5889,
    phone: '+55 11 99999-1001',
    note: 'Especializada em transmissões automáticas',
  },
  {
    id: '2',
    name: 'ZR1 Car Service',
    address: 'Bela Vista, São Paulo',
    latitude: -23.5508,
    longitude: -46.6332,
    phone: '+55 11 99999-1002',
    note: 'Troca de óleo, freios e elétrica',
  },
  {
    id: '3',
    name: 'Oficina Central',
    address: 'Centro, São Paulo',
    latitude: -23.5410,
    longitude: -46.6340,
    phone: '+55 11 99999-1003',
    note: 'Serviços gerais e manutenção preventiva',
  },
  {
    id: '4',
    name: 'Tecpolish',
    address: 'Vila Mariana, São Paulo',
    latitude: -23.5880,
    longitude: -46.6355,
    phone: '+55 11 99999-1004',
    note: 'Polimento e estética automotiva',
  },
  {
    id: 'p1',
    name: 'Oficina do Zé',
    address: 'Bela Vista, São Paulo',
    latitude: -23.5580,
    longitude: -46.6400,
    phone: '+55 11 99999-2001',
    note: 'Oficina parceira - serviços rápidos',
  },
  {
    id: 'p2',
    name: 'AutoPlus',
    address: 'Centro, São Paulo',
    latitude: -23.5490,
    longitude: -46.6350,
    phone: '+55 11 99999-2002',
    note: 'Rede de oficinas credenciadas',
  },
  {
    id: 'p3',
    name: 'CarFix',
    address: 'Consolação, São Paulo',
    latitude: -23.5475,
    longitude: -46.6520,
    phone: '+55 11 99999-2003',
    note: 'Mecânica rápida e diagnósticos',
  },
  {
    id: 'p4',
    name: 'Mecânica Rápida',
    address: 'Vila Buarque, São Paulo',
    latitude: -23.5520,
    longitude: -46.6600,
    phone: '+55 11 99999-2004',
    note: 'Atendimento expresso',
  },
  {
    id: 'm1',
    name: 'Auto Center Butantã',
    address: 'Butantã, São Paulo',
    latitude: -23.5405,
    longitude: -46.7280,
    phone: '+55 11 99999-3001',
    note: 'Revisão completa e injeção eletrônica',
  },
  {
    id: 'm2',
    name: 'Mecânica Vila Sônia',
    address: 'Vila Sônia, São Paulo',
    latitude: -23.5660,
    longitude: -46.7375,
    phone: '+55 11 99999-3002',
    note: 'Freios, suspensão e alinhamento',
  },
  {
    id: 'm3',
    name: 'PowerCar Garage',
    address: 'Jaguaré, São Paulo',
    latitude: -23.5420,
    longitude: -46.7440,
    phone: '+55 11 99999-3003',
    note: 'Performance e preparação de motores',
  },
  {
    id: 'm4',
    name: 'Torque Motors',
    address: 'Vila Leopoldina, São Paulo',
    latitude: -23.5270,
    longitude: -46.7285,
    phone: '+55 11 99999-3004',
    note: 'Diagnóstico avançado e reparos elétricos',
  },
  {
    id: 'm5',
    name: 'SpeedMax Auto',
    address: 'Morumbi, São Paulo',
    latitude: -23.6000,
    longitude: -46.7220,
    phone: '+55 11 99999-3005',
    note: 'Troca de óleo e serviços rápidos',
  },
  {
    id: 'm6',
    name: 'Dr. Motor',
    address: 'Rio Pequeno, São Paulo',
    latitude: -23.5340,
    longitude: -46.7570,
    phone: '+55 11 99999-3006',
    note: 'Mecânica geral e ar-condicionado',
  },
  {
    id: 'm7',
    name: 'Pit Stop Garage',
    address: 'Pinheiros, São Paulo',
    latitude: -23.5665,
    longitude: -46.7010,
    phone: '+55 11 99999-3007',
    note: 'Atendimento rápido e manutenção preventiva',
  },
  {
    id: 'm8',
    name: 'AutoPrime',
    address: 'Cidade Jardim, São Paulo',
    latitude: -23.5850,
    longitude: -46.7135,
    phone: '+55 11 99999-3008',
    note: 'Troca de pneus e balanceamento',
  },
  {
    id: 'm9',
    name: 'FullCar Service',
    address: 'Raposo Tavares, São Paulo',
    latitude: -23.5510,
    longitude: -46.7640,
    phone: '+55 11 99999-3009',
    note: 'Serviços completos e garantia estendida',
  },
  {
    id: 'm10',
    name: 'TopGear Auto Center',
    address: 'Jardim Guedala, São Paulo',
    latitude: -23.5740,
    longitude: -46.7230,
    phone: '+55 11 99999-3010',
    note: 'Reparo de motor e câmbio',
  },
  {
    id: 'm11',
    name: 'Rota 46 Garage',
    address: 'Pinheiros, São Paulo',
    latitude: -23.5632,
    longitude: -46.7085,
    phone: '+55 11 99999-3101',
    note: 'Mecânica completa e revisão rápida',
  },
  {
    id: 'm12',
    name: 'Alto Torque Motors',
    address: 'Vila Madalena, São Paulo',
    latitude: -23.5470,
    longitude: -46.6928,
    phone: '+55 11 99999-3102',
    note: 'Injeção eletrônica e câmbio automático',
  },
  {
    id: 'm13',
    name: 'Oficina Lapa Auto',
    address: 'Lapa, São Paulo',
    latitude: -23.5245,
    longitude: -46.7040,
    phone: '+55 11 99999-3103',
    note: 'Reparos rápidos e alinhamento',
  },
  {
    id: 'm14',
    name: 'MotorPro Service',
    address: 'Jaguaré, São Paulo',
    latitude: -23.5310,
    longitude: -46.7320,
    phone: '+55 11 99999-3104',
    note: 'Diagnóstico avançado e elétrica automotiva',
  },
  {
    id: 'm15',
    name: 'Garage Perdizes',
    address: 'Perdizes, São Paulo',
    latitude: -23.5348,
    longitude: -46.6735,
    phone: '+55 11 99999-3105',
    note: 'Suspensão, embreagem e troca de óleo',
  },
  {
    id: 'm16',
    name: 'AutoLine Express',
    address: 'Água Branca, São Paulo',
    latitude: -23.5230,
    longitude: -46.6830,
    phone: '+55 11 99999-3106',
    note: 'Atendimento expresso e manutenção preventiva',
  },
  {
    id: 'm17',
    name: 'Elite Car Service',
    address: 'Sumaré, São Paulo',
    latitude: -23.5535,
    longitude: -46.6885,
    phone: '+55 11 99999-3107',
    note: 'Serviço premium e revisão geral',
  },
  {
    id: 'm18',
    name: 'Oficina Alfa',
    address: 'Vila Leopoldina, São Paulo',
    latitude: -23.5198,
    longitude: -46.7330,
    phone: '+55 11 99999-3108',
    note: 'Motor, câmbio e escapamento',
  },
  {
    id: 'm19',
    name: 'Centro Automotivo Sumaré',
    address: 'Sumarezinho, São Paulo',
    latitude: -23.5468,
    longitude: -46.7012,
    phone: '+55 11 99999-3109',
    note: 'Troca de pneus e balanceamento',
  },
  {
    id: 'm20',
    name: 'TopAuto Brasil',
    address: 'Pompéia, São Paulo',
    latitude: -23.5305,
    longitude: -46.6880,
    phone: '+55 11 99999-3110',
    note: 'Revisões, alinhamento e freios',
  },
]

// Function to create custom marker icon with wrench logo - all pins are red
const createCustomMarkerIcon = (isSelected: boolean): google.maps.Icon | undefined => {
  if (typeof window === 'undefined' || !window.google?.maps) {
    return undefined
  }
  
  // All pins are red, but selected ones can be slightly brighter
  const color = '#ef4444' // red-500 - always red like sidebar
  const darkColor = isSelected ? '#dc2626' : '#b91c1c' // red-700 for depth
  
  const svg = `
    <svg width="32" height="40" viewBox="0 0 32 40" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad-red" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${darkColor};stop-opacity:1" />
        </linearGradient>
        <filter id="shadow-red" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
          <feOffset dx="0" dy="2" result="offsetblur"/>
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.4"/>
          </feComponentTransfer>
          <feMerge>
            <feMergeNode/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <!-- Drop shadow -->
      <ellipse cx="16" cy="38" rx="5" ry="2" fill="black" opacity="0.2"/>
      <!-- Main pin shape -->
      <path d="M16 0 C7 0 0 7 0 16 C0 25 16 40 16 40 C16 40 32 25 32 16 C32 7 25 0 16 0 Z" 
            fill="url(#grad-red)" 
            stroke="white" 
            stroke-width="2"
            filter="url(#shadow-red)"/>
      <!-- Inner highlight circle -->
      <circle cx="16" cy="16" r="8" fill="white" opacity="0.25"/>
      <!-- White background circle for wrench -->
      <circle cx="16" cy="16" r="7" fill="white" opacity="0.95"/>
      <!-- Wrench icon -->
      <g transform="translate(16, 16)">
        <!-- Wrench shape - open end wrench -->
        <path d="M-4.5,-2.5 L-3,-4 L-1.5,-4 L-0.5,-3 L-0.5,-1.5 L-1.5,-0.5 L-3,-0.5 L-4.5,-2.5 Z" 
              fill="${color}" 
              stroke="white" 
              stroke-width="0.4"/>
        <path d="M4.5,2.5 L3,4 L1.5,4 L0.5,3 L0.5,1.5 L1.5,0.5 L3,0.5 L4.5,2.5 Z" 
              fill="${color}" 
              stroke="white" 
              stroke-width="0.4"/>
        <!-- Handle bar -->
        <rect x="-0.4" y="-3" width="0.8" height="6" fill="${color}" rx="0.2"/>
        <rect x="-0.4" y="3" width="0.8" height="5" fill="${color}" rx="0.2" transform="rotate(45 0 5.5)"/>
        <!-- Center circle (nut/bolt hole) -->
        <circle cx="0" cy="0" r="1" fill="white"/>
      </g>
    </svg>
  `
  
  const encodedSvg = encodeURIComponent(svg)
  
  return {
    url: `data:image/svg+xml;charset=UTF-8,${encodedSvg}`,
    scaledSize: new google.maps.Size(32, 40),
    anchor: new google.maps.Point(16, 40),
  }
}

export default function MapaPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [selectedMechanic, setSelectedMechanic] = useState<string | null>(null)
  const [map, setMap] = useState<google.maps.Map | null>(null)
  const [infoWindowOpen, setInfoWindowOpen] = useState<string | null>(null)

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""

  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: apiKey,
    libraries: ["places"],
  })

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map)
  }, [])

  const onUnmount = useCallback(() => {
    setMap(null)
  }, [])

  const handleMarkerClick = (mechanicId: string) => {
    setSelectedMechanic(mechanicId)
    setInfoWindowOpen(mechanicId)
  }

  const handleMechanicClick = (mechanicId: string) => {
    setSelectedMechanic(mechanicId)
    const mechanic = MOCK_MECHANICS.find((m) => m.id === mechanicId)
    if (mechanic && map) {
      map.setCenter({ lat: mechanic.latitude, lng: mechanic.longitude })
      map.setZoom(15)
      setInfoWindowOpen(mechanicId)
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-auto">
          <div className="p-8 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Mapa de Mecânicas</h1>
              <p className="text-muted-foreground">Localizações de todas as mecânicas cadastradas</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
              {/* Map Container */}
              <Card className="lg:col-span-2 relative overflow-hidden">
                <CardContent className="w-full h-full p-0">
                  {loadError ? (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-muted/50">
                      <div className="text-center space-y-4 p-4">
                        <MapPin className="w-16 h-16 mx-auto text-destructive opacity-50" />
                        <div>
                          <p className="font-semibold text-foreground">Erro ao carregar o mapa</p>
                          <p className="text-sm text-muted-foreground">
                            {apiKey ? "Verifique sua chave da API do Google Maps" : "Configure NEXT_PUBLIC_GOOGLE_MAPS_API_KEY no arquivo .env.local"}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : !isLoaded ? (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-muted/50">
                      <div className="text-center space-y-4 p-4">
                        <MapPin className="w-16 h-16 mx-auto text-primary opacity-50 animate-pulse" />
                        <div>
                          <p className="font-semibold text-foreground">Carregando mapa...</p>
                          <p className="text-sm text-muted-foreground">
                            Aguarde enquanto o mapa é carregado
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <GoogleMap
                      mapContainerStyle={mapContainerStyle}
                      center={center}
                      zoom={12}
                      onLoad={onLoad}
                      onUnmount={onUnmount}
                      options={defaultMapOptions}
                    >
                      {MOCK_MECHANICS.map((mechanic) => (
                        <Marker
                          key={mechanic.id}
                          position={{ lat: mechanic.latitude, lng: mechanic.longitude }}
                          onClick={() => handleMarkerClick(mechanic.id)}
                          icon={isLoaded && window.google?.maps ? createCustomMarkerIcon(selectedMechanic === mechanic.id) : undefined}
                        />
                      ))}
                      {infoWindowOpen !== null && (() => {
                        const mechanic = MOCK_MECHANICS.find((m) => m.id === infoWindowOpen)
                        if (!mechanic) return null
                        return (
                          <InfoWindow
                            position={{ lat: mechanic.latitude, lng: mechanic.longitude }}
                            onCloseClick={() => setInfoWindowOpen(null)}
                          >
                            <div className="p-2 min-w-[200px] bg-white">
                              <h3 className="font-semibold text-sm mb-1 text-black">{mechanic.name}</h3>
                              <p className="text-xs text-gray-700 mb-2">{mechanic.address}</p>
                              <div className="space-y-1 text-xs">
                                <div className="flex items-center gap-1">
                                  <Phone className="w-3 h-3 text-black" />
                                  <span className="text-black">{mechanic.phone}</span>
                                </div>
                                <div className="flex items-start gap-1 mt-2">
                                  <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0 text-black" />
                                  <span className="text-gray-700">{mechanic.note}</span>
                                </div>
                              </div>
                            </div>
                          </InfoWindow>
                        )
                      })()}
                    </GoogleMap>
                  )}
                </CardContent>
              </Card>

              {/* Mechanics List */}
              <div className="space-y-3 overflow-y-auto">
                <p className="font-semibold text-foreground">Mecânicas Cadastradas ({MOCK_MECHANICS.length})</p>
                {MOCK_MECHANICS.map((mechanic) => (
                  <Card
                    key={mechanic.id}
                    className={`cursor-pointer transition ${selectedMechanic === mechanic.id ? "ring-2 ring-primary" : "hover:shadow-md"}`}
                    onClick={() => handleMechanicClick(mechanic.id)}
                  >
                    <CardContent className="p-4">
                      <p className="font-medium text-sm text-foreground">{mechanic.name}</p>
                      <div className="space-y-2 mt-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 flex-shrink-0" />
                          <span>{mechanic.address}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 flex-shrink-0" />
                          <span>{mechanic.phone}</span>
                        </div>
                        <div className="flex items-start gap-2 mt-1">
                          <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{mechanic.note}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
