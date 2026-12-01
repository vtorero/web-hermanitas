import { Product, StoreSettings } from '../types/hardware';

export const INITIAL_STORE_SETTINGS: StoreSettings = {
  storeName: 'Las Hermanitas',
  tagline: 'Ferretería y Materiales de Construcción',
  whatsappNumber: '5491145678901', // Clean international format for wa.me links
  phone: '(011) 4567-8901 / 8902',
  email: 'ventas@ferreterialashermanitas.com',
  address: 'Av. Industrial 1450 (esq. Los Fresnos)',
  zone: 'Polo Comercial e Industrial, San Martín',
  scheduleWeekday: 'Lunes a Viernes: 07:30 a 18:30 (Corrido)',
  scheduleSaturday: 'Sábados: 08:00 a 14:00',
  currencySymbol: '$',
  deliveryMinAmount: 15000,
  noticeBanner: 'Las Hermanitas · Despacho directo a obra en 24h · Cotizaciones y pedidos por WhatsApp',
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    name: 'Taladro Percutor Inalámbrico 20V Max Brushless',
    sku: 'DCD796D2-B2',
    category: 'Herramientas Eléctricas',
    brand: 'DeWalt',
    price: 189900,
    currency: '$',
    unit: 'kit',
    stock: 14,
    minStockAlert: 4,
    description: 'Motor sin escobillas Brushless de alto rendimiento. Mandril metálico de 13mm autoajustable con 2 velocidades mecánicas y luz LED integrada.',
    features: [
      'Motor Brushless con 57% más de tiempo de ejecución',
      'Mandril metálico de 1/2 pulgada (13 mm) con trinquete',
      '2 velocidades mecánicas: 0-550 y 0-2000 RPM',
      'Incluye 2 baterías XR 20V 5.0Ah, cargador rápido y maletín'
    ],
    specs: {
      'Potencia': '20V Max Litio',
      'Mandril': '13 mm (1/2")',
      'Torque Máximo': '70 Nm',
      'Golpes por Minuto': '0 - 34.000 GPM',
      'Garantía': '3 años oficial DeWalt'
    },
    image: '/src/assets/images/prod_taladro_percutor_1794414555370.jpg',
    featured: true,
    badge: 'Más Vendido'
  },
  {
    id: 'prod-02',
    name: 'Amoladora Angular Industrial 4-1/2" 840W',
    sku: 'M9507B',
    category: 'Herramientas Eléctricas',
    brand: 'Makita',
    price: 84500,
    currency: '$',
    unit: 'unid.',
    stock: 9,
    minStockAlert: 3,
    description: 'Amoladora angular diseñada para trabajo pesado y continuo en corte de metales, desbaste y albañilería. Motor sellado contra polvo abrasivo.',
    features: [
      'Motor robusto de 840W protegido contra limaduras',
      'Interruptor deslizante ergonómico con traba',
      'Guarda protectora ajustable sin herramientas',
      'Carcasa de engranajes metálica para disipación de calor'
    ],
    specs: {
      'Potencia': '840W',
      'Diámetro de Disco': '115 mm (4-1/2")',
      'Velocidad': '11.000 RPM',
      'Rosca del Eje': 'M14 x 2',
      'Peso': '2.0 kg'
    },
    image: '/src/assets/images/prod_amoladora_disco_1794414556665.jpg',
    featured: true,
    badge: 'Uso Industrial'
  },
  {
    id: 'prod-03',
    name: 'Juego de Herramientas Mecánicas y Bocallaves 94 Pzas',
    sku: 'TITAN-94CRV',
    category: 'Herramientas Manuales',
    brand: 'Titan Pro',
    price: 129000,
    currency: '$',
    unit: 'juego',
    stock: 18,
    minStockAlert: 5,
    description: 'Set completo en cromo vanadio forjado templado con terminación satinada mate. Incluye criques de 1/2" y 1/4" de 72 dientes en maletín de alto impacto.',
    features: [
      'Acero Cromo Vanadio (Cr-V) de máxima resistencia a la torsión',
      'Criques 72 dientes con botón de expulsión rápida',
      'Bocallaves métricas cortas, largas y puntas Torx, Allen y Philips',
      'Maletín termoformado con trabas de acero reforzado'
    ],
    specs: {
      'Cantidad': '94 piezas',
      'Encastres': '1/2" y 1/4"',
      'Material': 'Acero Cromo-Vanadio 50BV30',
      'Dureza': 'HRC 45-51',
      'Garantía': 'De por vida contra defectos de fabricación'
    },
    image: '/src/assets/images/prod_caja_herramientas_1794414557121.jpg',
    featured: true,
    badge: 'Recomendado'
  },
  {
    id: 'prod-04',
    name: 'Kit de Seguridad Industrial Certificado (Casco, Antiparra, Guantes, Respirador)',
    sku: 'EPP-PRO-04',
    category: 'Seguridad Industrial (EPP)',
    brand: '3M / Las Hermanitas',
    price: 38200,
    currency: '$',
    unit: 'kit',
    stock: 25,
    minStockAlert: 8,
    description: 'Pack de protección personal homologado para obras de construcción, herrería y talleres. Cumple normativas IRAM y ANSI Z87.1.',
    features: [
      'Casco dieléctrico de polietileno con arnés cremallera 4 puntos',
      'Antiparras de policarbonato envolvente con filtro UV y antiempañante',
      'Respirador con doble filtro para partículas y vapores orgánicos',
      'Guantes de cuero vaqueta y descarne con costuras de Kevlar'
    ],
    specs: {
      'Norma Casco': 'IRAM 3620 Tipo 1 Clase B',
      'Norma Ocular': 'ANSI Z87.1 / EN 166',
      'Filtros': '3M 2097 P100 reemplazables',
      'Talle Guantes': 'Universal 9 / 10'
    },
    image: '/src/assets/images/prod_epp_seguridad_1794414557477.jpg',
    featured: true,
    badge: 'Norma IRAM'
  },
  {
    id: 'prod-05',
    name: 'Rotomartillo Combinado SDS Plus 800W 2.7 Joules',
    sku: 'GBH-2-26-DRE',
    category: 'Herramientas Eléctricas',
    brand: 'Bosch',
    price: 215000,
    currency: '$',
    unit: 'unid.',
    stock: 7,
    minStockAlert: 2,
    description: 'El clásico de la construcción para perforación con impacto en hormigón, mampostería y cincelado. Embrague de seguridad integrado.',
    features: [
      '3 modos: Perforación simple, con percusión y solo cincelado',
      'Portaherramientas SDS-Plus para cambio rápido de mecha',
      'Bloqueo de giro para cincelar en distintas posiciones',
      'Embrague de seguridad que protege al operario'
    ],
    specs: {
      'Potencia': '800W',
      'Energía de Impacto': '2.7 Joules',
      'Capacidad Hormigón': '4 - 26 mm',
      'Peso': '2.7 kg'
    },
    image: '/src/assets/images/prod_taladro_percutor_1794414555370.jpg',
    featured: false
  },
  {
    id: 'prod-06',
    name: 'Sierra Circular 7-1/4" (184mm) 1800W con Freno Eléctrico',
    sku: 'DWE575-AR',
    category: 'Herramientas Eléctricas',
    brand: 'DeWalt',
    price: 165000,
    currency: '$',
    unit: 'unid.',
    stock: 5,
    minStockAlert: 2,
    description: 'Sierra circular ligera y compacta con base de aluminio presurizado. Sopladora de polvo integrada para mantener despejada la línea de corte.',
    features: [
      'Capacidad de biselado a 57 grados con topes prefijados a 22.5 y 45',
      'Zapata de aleación liviana para máxima estabilidad',
      'Profundidad de corte de 65 mm a 90 grados',
      'Incluye disco de carburo de tungsteno de 24 dientes'
    ],
    specs: {
      'Potencia': '1800W',
      'Diámetro de Hoja': '7-1/4" (184 mm)',
      'Velocidad sin Carga': '5200 RPM',
      'Profundidad 90°': '65 mm'
    },
    image: '/src/assets/images/prod_amoladora_disco_1794414556665.jpg',
    featured: false
  },
  {
    id: 'prod-07',
    name: 'Nivel Láser Autonivelante 360° Haz Verde 3 Líneas',
    sku: 'DCE089D1G',
    category: 'Herramientas Manuales',
    brand: 'DeWalt',
    price: 320000,
    currency: '$',
    unit: 'kit',
    stock: 3,
    minStockAlert: 2,
    description: 'Proyecta 3 líneas de 360° simultáneas o independientes con haz verde 4 veces más visible que el rojo tradicional. Rango de hasta 30m.',
    features: [
      'Haz verde ultra brillante de alta visibilidad diurna',
      'Bloqueo pendular para transporte seguro',
      'Base magnética giratoria para perfilería de yeso y columnas',
      'Batería recargable 12V Ion-Litio incluida'
    ],
    specs: {
      'Alcance': '30 m (50m con detector)',
      'Precisión': '± 0.3 mm / m',
      'Roscas de Trípode': '1/4" y 5/8"',
      'Protección': 'IP65 contra agua y polvo'
    },
    image: '/src/assets/images/prod_caja_herramientas_1794414557121.jpg',
    featured: true,
    badge: 'Láser Verde'
  },
  {
    id: 'prod-08',
    name: 'Juego de Destornilladores Aislados 1000V FatMax (6 Pzas)',
    sku: 'ST-65980-V',
    category: 'Herramientas Manuales',
    brand: 'Stanley',
    price: 26400,
    currency: '$',
    unit: 'juego',
    stock: 22,
    minStockAlert: 6,
    description: 'Herramientas certificadas individualmente a 10.000V y probadas para trabajo bajo tensión hasta 1.000V conforme norma IEC 60900.',
    features: [
      'Aislación de poliamida moldeada directamente sobre la varilla',
      'Puntas planas y Philips de precisión magnetizadas',
      'Mango bimaterial ergonómico antideslizante',
      'Probados bajo ensayo de impacto y frío'
    ],
    specs: {
      'Piezas': '6 destornilladores (3 Planos + 3 Philips)',
      'Aislación Máxima': '1.000V AC / 1.500V DC',
      'Norma': 'IEC 60900 / VDE GS',
      'Acero': 'Silicio-Cromo-Vanadio'
    },
    image: '/src/assets/images/prod_caja_herramientas_1794414557121.jpg',
    featured: false
  },
  {
    id: 'prod-09',
    name: 'Bomba Periférica de Agua 1/2 HP con Turbina de Bronce',
    sku: 'QB-60-VULC',
    category: 'Jardinería y Bombas',
    brand: 'Pedrollo Pumps',
    price: 68500,
    currency: '$',
    unit: 'unid.',
    stock: 11,
    minStockAlert: 3,
    description: 'Ideal para elevación de agua a tanques elevados, riego por aspersión o llenado de reservorios. Turbina de latón antiaferramiento.',
    features: [
      'Cuerpo de fundición de hierro con tratamiento anticorrosión',
      'Eje de acero inoxidable y sello mecánico de grafito cerámico',
      'Protector térmico incorporado en el bobinado',
      'Bajo consumo y marcha sumamente silenciosa'
    ],
    specs: {
      'Potencia': '0.5 HP (370 Watts)',
      'Caudal Máximo': '2.100 Litros / hora',
      'Altura Máxima': '35 metros',
      'Conexión': '1" hembra aspiración / descarga'
    },
    image: '/src/assets/images/prod_amoladora_disco_1794414556665.jpg',
    featured: false
  },
  {
    id: 'prod-10',
    name: 'Válvula Esférica de Bronce Paso Total 1" PN25',
    sku: 'GEN-VAL-01',
    category: 'Plomería y Fontanería',
    brand: 'Genebre',
    price: 14200,
    currency: '$',
    unit: 'unid.',
    stock: 45,
    minStockAlert: 10,
    description: 'Válvula de bola para instalaciones de agua fría, caliente y aire comprimido. Palanca de acero inoxidable con funda de vinilo azul.',
    features: [
      'Cuerpo de latón forjado niquelado según UNE-EN 12165',
      'Asientos de PTFE de alta estanqueidad',
      'Extremos rosca gas hembra-hembra según ISO 228/1',
      'Presión nominal de trabajo 25 bar (360 psi)'
    ],
    specs: {
      'Medida': '1 pulgada',
      'Presión Nominal': 'PN 25 bar',
      'Rango Temperatura': '-20°C a +110°C',
      'Material': 'Bronce / Latón CW617N'
    },
    image: '/src/assets/images/prod_amoladora_disco_1794414556665.jpg',
    featured: false
  },
  {
    id: 'prod-11',
    name: 'Tubería PVC Presión 25mm (3/4") x 6m PN10',
    sku: 'TUB-PVC-25',
    category: 'Plomería y Fontanería',
    brand: 'Tigre',
    price: 7800,
    currency: '$',
    unit: 'tira 6m',
    stock: 80,
    minStockAlert: 20,
    description: 'Caño de PVC virgen soldado con solvente para conducción de agua potable a presión. Alta resistencia al sarro y a la corrosión.',
    features: [
      'Pared uniforme con excelente resistencia mecánica',
      'Extremo con campana para unión soldable rápida',
      'No altera sabor ni olor del agua potable',
      'Apto para instalaciones residenciales y comerciales'
    ],
    specs: {
      'Diámetro': '25 mm (3/4")',
      'Longitud': '6 metros',
      'Clase': 'PN 10 bar a 20°C',
      'Material': 'Policloruro de vinilo (PVC)'
    },
    image: '/src/assets/images/prod_amoladora_disco_1794414556665.jpg',
    featured: false
  },
  {
    id: 'prod-12',
    name: 'Interruptor Termomagnético Bipolar 2x25A Curva C',
    sku: 'ACTI9-2X25',
    category: 'Electricidad e Iluminación',
    brand: 'Schneider Electric',
    price: 18900,
    currency: '$',
    unit: 'unid.',
    stock: 35,
    minStockAlert: 8,
    description: 'Disyuntor termomagnético para montaje en riel DIN. Protege circuitos contra sobrecargas y cortocircuitos en tableros eléctricos.',
    features: [
      'Capacidad de ruptura de 4.5 kA según norma IEC 60898',
      'Indicador de disparo VisiTrip exclusivo en el frente',
      'Borne de conexión con jaula aislada de alta seguridad',
      'Montaje directo sobre riel DIN simétrico de 35mm'
    ],
    specs: {
      'Polos': '2 Polos (Bipolar)',
      'Corriente Nominal': '25 Amperes',
      'Curva': 'Curva C (cargas estándar)',
      'Tensión Nominal': '230/400V AC'
    },
    image: '/src/assets/images/prod_epp_seguridad_1794414557477.jpg',
    featured: false
  },
  {
    id: 'prod-13',
    name: 'Rollo Cable Unipolar Normalizado 4mm² (100 Metros)',
    sku: 'CAB-4MM-AZ',
    category: 'Electricidad e Iluminación',
    brand: 'Prysmian / Fonseca',
    price: 76500,
    currency: '$',
    unit: 'rollo',
    stock: 12,
    minStockAlert: 4,
    description: 'Conductor de cobre electrolítico de temple blando, aislado con PVC ecológico antillama y deslizante. Colores normalizados: Celeste, Marrón, Verde/Amarillo.',
    features: [
      'Cobre 99.9% de pureza certificado IRAM 2183',
      'Compuesto no propagante de llama y autoextinguible',
      'Excelente flexibilidad para fácil enhebrado por cañería',
      'Tensión de aislación 450/750V'
    ],
    specs: {
      'Sección': '4.0 mm²',
      'Largo': '100 metros',
      'Norma': 'IRAM NM 247-3',
      'Temperatura Máx': '70°C en servicio continuo'
    },
    image: '/src/assets/images/prod_taladro_percutor_1794414555370.jpg',
    featured: false
  },
  {
    id: 'prod-14',
    name: 'Proyector Reflector LED Industrial 100W IP65 6500K',
    sku: 'REF-LED-100W',
    category: 'Electricidad e Iluminación',
    brand: 'Philips',
    price: 34500,
    currency: '$',
    unit: 'unid.',
    stock: 16,
    minStockAlert: 4,
    description: 'Iluminación exterior potente para fachadas, patios de maniobras, obras y galpones. Carcasa de aluminio inyectado y vidrio templado.',
    features: [
      'Rendimiento lumínico de 10.000 lúmenes reales',
      'Grado de protección IP65 totalmente apto intemperie',
      'Encendido instantáneo y ahorro energético del 85%',
      'Soporte metálico basculante de 180°'
    ],
    specs: {
      'Potencia': '100 Watts',
      'Flujo Lumínico': '10.000 lm',
      'Temperatura Color': '6500K (Luz Fría)',
      'Vida Útil': '30.000 horas'
    },
    image: '/src/assets/images/prod_caja_herramientas_1794414557121.jpg',
    featured: false
  },
  {
    id: 'prod-15',
    name: 'Pintura Látex Lavable Interior / Exterior Super Acrílico 20L',
    sku: 'LATEX-ACR-20',
    category: 'Pinturas y Acabados',
    brand: 'Sherwin Williams',
    price: 89000,
    currency: '$',
    unit: 'balde 20L',
    stock: 15,
    minStockAlert: 3,
    description: 'Látex mate formulado con polímeros acrílicos y aditivos antihongo de acción prolongada. Gran poder cubritivo y resistencia al frote húmedo.',
    features: [
      'Acabado mate aterciopelado de alta blancura',
      'Poder cubritivo excepcional en 2 manos',
      'Fórmula con fungicidas que previenen moho y verdín',
      'Apto para entonar con entonadores universales'
    ],
    specs: {
      'Volumen': '20 Litros',
      'Rendimiento': '12 a 14 m² por litro por mano',
      'Secado al Tacto': '1 hora (Repintado 4 horas)',
      'Dilución': 'Agua hasta un 10%'
    },
    image: '/src/assets/images/prod_epp_seguridad_1794414557477.jpg',
    featured: true,
    badge: 'Alto Rendimiento'
  },
  {
    id: 'prod-16',
    name: 'Sellador Poliuretánico Sikaflex-1A Plus 300ml Cartucho',
    sku: 'SIKA-1A-PLUS',
    category: 'Pinturas y Acabados',
    brand: 'Sika',
    price: 9900,
    currency: '$',
    unit: 'cartucho',
    stock: 50,
    minStockAlert: 12,
    description: 'Sellador elástico mono-componente a base de poliuretano que cura con la humedad atmosférica. Especial para grietas, fisuras y juntas de dilatación.',
    features: [
      'Capacidad de movimiento del 25% (±25%)',
      'Excelente adherencia sobre hormigón, ladrillo, metal y madera',
      'Pintable una vez curado totalmente',
      'Resistente a la intemperie y al envejecimiento'
    ],
    specs: {
      'Contenido': '300 ml (380 g)',
      'Colores': 'Gris / Blanco / Negro',
      'Base Química': 'Poliuretano de curado por humedad',
      'Dureza Shore A': '35 aprox.'
    },
    image: '/src/assets/images/prod_amoladora_disco_1794414556665.jpg',
    featured: false
  },
  {
    id: 'prod-17',
    name: 'Caja Tornillos Autoperforantes T1 Punta Mecha 8x1/2" (1.000 Unid)',
    sku: 'TOR-T1-1000',
    category: 'Construcción y Fijaciones',
    brand: 'Truper / Las Hermanitas',
    price: 15600,
    currency: '$',
    unit: 'caja 1000u',
    stock: 28,
    minStockAlert: 5,
    description: 'Tornillos con cabeza extraplana (T1) y punta mecha cincada para unión de perfiles de construcción en seco (Steel Framing y Durlock).',
    features: [
      'Punta mecha templada que perfora chapa galvanizada sin pretaladro',
      'Cincado brillante electrolítico contra la corrosión',
      'Cabeza extraplana que no deforma la placa de yeso',
      'Ranura Philips N° 2 de inserción precisa'
    ],
    specs: {
      'Medida': 'N° 8 x 1/2 pulgada (4.2 x 13 mm)',
      'Cantidad': '1.000 unidades por caja',
      'Material': 'Acero al carbono templado SAE 1022',
      'Recubrimiento': 'Cincado electrolítico'
    },
    image: '/src/assets/images/prod_caja_herramientas_1794414557121.jpg',
    featured: false
  },
  {
    id: 'prod-18',
    name: 'Cerradura de Embutir de Seguridad Cilindro Euro 60mm',
    sku: 'YALE-60-SEC',
    category: 'Construcción y Fijaciones',
    brand: 'Yale',
    price: 31200,
    currency: '$',
    unit: 'unid.',
    stock: 19,
    minStockAlert: 4,
    description: 'Cerradura para puertas principales o de ingreso de madera y metal. Cerrojo de 4 pernos macizos de acero giratorios anticorte.',
    features: [
      '4 pernos cilíndricos de acero niquelado de 14mm',
      'Cilindro europerfil de 70mm con 5 llaves multipunto',
      'Pestillo reversible de latón accionado con manija y llave',
      'Frente y contrafrente de acero inoxidable mate'
    ],
    specs: {
      'Entrada': '60 mm',
      'Entre Ejes': '85 mm',
      'Llaves': '5 llaves computarizadas con tarjeta de seguridad',
      'Garantía': '5 años'
    },
    image: '/src/assets/images/prod_caja_herramientas_1794414557121.jpg',
    featured: false
  },
  {
    id: 'prod-19',
    name: 'Soldadora Inverter Compacta 200A MMA / TIG Lift',
    sku: 'TOTAL-200-INV',
    category: 'Herramientas Eléctricas',
    brand: 'Total Tools',
    price: 198000,
    currency: '$',
    unit: 'kit',
    stock: 6,
    minStockAlert: 2,
    description: 'Equipo de soldadura de última generación con tecnología IGBT. Ultra liviana (solo 3.8kg) con control digital de corriente y display LED.',
    features: [
      'Funciones Hot Start, Arc Force y Anti-Stick automáticas',
      'Solda electrodos rutilicos, básicos y celulósicos hasta 4.0mm',
      'Ventilación forzada con sensor de sobrecalentamiento',
      'Incluye pinza porta-electrodo, pinza de masa y piqueta'
    ],
    specs: {
      'Rango Corriente': '15 - 200 Amperes',
      'Ciclo de Trabajo': '60% a 200A',
      'Electrodo': '1.6 mm a 4.0 mm',
      'Peso': '3.8 kg'
    },
    image: '/src/assets/images/prod_amoladora_disco_1794414556665.jpg',
    featured: true,
    badge: 'Tecnología IGBT'
  },
  {
    id: 'prod-20',
    name: 'Escalera Articulada Multipropósito de Aluminio 4x3 (12 Peldaños)',
    sku: 'ESC-4X3-ALU',
    category: 'Construcción y Fijaciones',
    brand: 'Truper Pro',
    price: 145000,
    currency: '$',
    unit: 'unid.',
    stock: 4,
    minStockAlert: 2,
    description: 'Escalera plegable de aleación de aluminio reforzada. Se transforma en 8 posiciones distintas: tijera, extendida recta, andamio o escuadra.',
    features: [
      'Bisagras de acero galvanizado con traba automática multiposición',
      'Peldaños cuadrados estriados antideslizantes de 30x30mm',
      'Barras estabilizadoras en ambos extremos con tacos de goma',
      'Carga máxima de trabajo 150 kg (Norma EN 131)'
    ],
    specs: {
      'Altura Extendida': '3.70 metros',
      'Altura Tijera': '1.80 metros',
      'Capacidad de Carga': '150 kg',
      'Peso': '11.5 kg'
    },
    image: '/src/assets/images/prod_epp_seguridad_1794414557477.jpg',
    featured: false
  }
];
