/**
 * scripts/add_batch_social_12.cjs
 * ---------------------------------------------------------------------
 * Incorporación aprobada del lote de 12 empresas B2B prospectadas en
 * Redes Sociales (Instagram & LinkedIn) mediante la metodología combinada
 * de Social Selling + agent-lead-finder-instagram:
 *
 *  1. Biosttek (Biosttek Techos, S.L.) - Alzira (Valencia)
 *  2. Alssen (Alssen, S.L.U.) - Finestrat (Alicante)
 *  3. Airclos (European Aluminium Systems, S.L.) - Castellón de la Plana
 *  4. Tecnikor (Tecnikor Techos de Cristal, S.L.) - La Puebla de Alfindén (Zaragoza)
 *  5. Skyline Aluminium (Skyline Partners, S.L.) - Castellar del Vallès (Barcelona)
 *  6. Astrawall Ibérica, S.L. - Noáin (Navarra)
 *  7. Grupo Lesaca (Industrias Leskre, S.L.) - Fene (A Coruña)
 *  8. 3P Grupo (Remo Soluciones Integrales, S.L.) - Villena (Alicante)
 *  9. Meka3 (Mecanizados y Soluciones Meka3, S.L.) - Villalbilla (Madrid)
 * 10. Metal Frame Renovables, S.L. (MFR) - Don Benito (Badajoz)
 * 11. Suports by Solar Steel (Suports Desarrollo y Soluciones, S.L.U.) - Valencia
 * 12. Modular Projects (Construcciones Laminadas, S.L.) - Alicante
 *
 * Reutiliza scripts/lib/prospectSync.cjs para deduplicar por ID, CIF y
 * dominio raíz, asignar pipelineStage: 'Lead' y sincronizar con Supabase.
 * ---------------------------------------------------------------------
 */

const { syncProspectBatch } = require('./lib/prospectSync.cjs');

/**
 * Listado estructurado de los 12 prospectos validados con coordenadas
 * geográficas reales, CIF mercantil, canales oficiales y notas técnicas B2B.
 */
const SOCIAL_APPROVED_BATCH_12 = [
  {
    id: 'PROP-LEAD26-SOCIAL26-01',
    name: 'Biosttek (Biosttek Techos, S.L.)',
    cif: 'B98541444',
    zone: 'Comunidad Valenciana',
    department: 'Alzira (Valencia)',
    city: 'Alzira',
    address: 'Av. dels Drets Humans, nº 8, Polígono Industrial Tis, 46600 Alzira (Valencia)',
    location: [39.1592, -0.4316],
    phone: '+34 962 448 093',
    email: 'info@biosttek.com',
    secondaryEmail: 'agasco@biosttek.com',
    web: 'https://biosttek.com',
    website: 'https://biosttek.com',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Sistemas de Proteccion Solar',
    products: [
      'Pérgolas bioclimáticas de aluminio con lamas orientables motorizadas',
      'Techos móviles y fijos con estructura de perfilería de aluminio',
      'Cerramientos exteriores para hostelería (contract) y residencial',
      'Sistemas de protección solar arquitectónica a medida'
    ],
    profileType: 'Fabricante de Pérgolas Bioclimáticas y Techos de Aluminio',
    alloy: '6060-T66 / 6063-T5',
    finish: 'Lacado Qualicoat Seaside / Anodizado',
    notes: 'Fabricante nacional referente con planta en Alzira (Valencia) y alta actividad en Instagram y LinkedIn (@biosttek). Alto consumo de lamas extruidas y vigas perimetrales de aluminio lacado. Verificado Dic 2026.',
    certamen: 'Prospección Redes Sociales 2026 (IG/LinkedIn)',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-SOCIAL26-02',
    name: 'Alssen (Alssen, S.L.U.)',
    cif: 'B10887529',
    zone: 'Comunidad Valenciana',
    department: 'Finestrat (Alicante)',
    city: 'Finestrat',
    address: 'Carrer Gandia, 2, Local 7, 03509 Finestrat (Alicante)',
    location: [38.5367, -0.1872],
    phone: '+34 965 317 388',
    email: 'info@alssen.es',
    secondaryEmail: null,
    web: 'https://alssen.es',
    website: 'https://alssen.es',
    revenue: null,
    tier: 'Tier 2',
    sector: 'Sistemas de Proteccion Solar',
    products: [
      'Pérgolas bioclimáticas motorizadas de aluminio (Serie APEX)',
      'Estructuras exteriores modulares en aluminio extruido',
      'Lamas orientables de aluminio con canalización pluvial integrada',
      'Complementos de cerramiento perimetral en aluminio'
    ],
    profileType: 'Fabricante de Pérgolas Bioclimáticas y Estructuras de Aluminio',
    alloy: '6060-T66 / 6063-T5',
    finish: 'Lacado Qualicoat Texturado / Seaside',
    notes: 'Productor español en Alicante especializado en pérgolas bioclimáticas motorizadas serie APEX con presencia activa en Instagram y LinkedIn (@alssen). Oportunidad de dual sourcing en matrices de lama y poste estructural. Verificado Dic 2026.',
    certamen: 'Prospección Redes Sociales 2026 (IG/LinkedIn)',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-SOCIAL26-03',
    name: 'Airclos (European Aluminium Systems, S.L.)',
    cif: 'B98672272',
    zone: 'Comunidad Valenciana',
    department: 'Castellón de la Plana (Castellón)',
    city: 'Castellón de la Plana',
    address: 'Avenida Europa, 103, 12006 Castellón de la Plana (Castellón)',
    location: [39.9885, -0.0576],
    phone: '+34 964 260 849',
    email: 'info@airclos.com',
    secondaryEmail: 'lclausell@airclos.com',
    web: 'https://airclos.com',
    website: 'https://airclos.com',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Cerramientos',
    products: [
      'Techos móviles motorizados de aluminio con RPT (Series T5000 / T7000)',
      'Paredes plegables y correderas apilables de aluminio',
      'Guillotinas motorizadas de aluminio para arquitectura y restauración',
      'Sistemas especiales de cerramiento arquitectónico exportados internacionalmente'
    ],
    profileType: 'Ingeniería y Fabricante de Techos Móviles y Sistemas Especiales de Aluminio',
    alloy: '6060-T66 / 6063-T6',
    finish: 'Lacado Qualicoat / Anodizado arquitectónico',
    notes: 'Fabricante e ingeniería castellonense con proyección internacional muy activa en Instagram y LinkedIn (@airclos). Consume perfiles técnicos multicámara de alta precisión dimensional. Verificado Dic 2026.',
    certamen: 'Prospección Redes Sociales 2026 (IG/LinkedIn)',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-SOCIAL26-04',
    name: 'Tecnikor (Tecnikor Techos de Cristal, S.L.)',
    cif: 'B06905954',
    zone: 'Aragon',
    department: 'La Puebla de Alfindén (Zaragoza)',
    city: 'La Puebla de Alfindén',
    address: 'Polígono Industrial Malpica-Alfindén, Calle H, Nº 11, 50171 La Puebla de Alfindén (Zaragoza)',
    location: [41.6368, -0.7654],
    phone: '+34 876 240 361',
    email: 'tecnikor@tecnikor.com',
    secondaryEmail: 'admin@tecnikor.com',
    web: 'https://tecnikor.com',
    website: 'https://tecnikor.com',
    revenue: null,
    tier: 'Tier 2',
    sector: 'Cerramientos',
    products: [
      'Techos móviles panorámicos motorizados y manuales en aluminio',
      'Cerramientos acristalados con guías y travesaños de aluminio extruido',
      'Sistemas para terrazas suministrados a red profesional B2B',
      'Perfilería estructural ligera para cubiertas acristaladas'
    ],
    profileType: 'Fabricante Industrial de Techos Móviles y Cerramientos de Aluminio',
    alloy: '6060-T66 / 6063-T5',
    finish: 'Lacado Qualicoat / Anodizado',
    notes: 'Fabricante industrial en Zaragoza enfocado 100% a canal profesional de instaladores y distribuidores, activo en Instagram y LinkedIn. Demanda recurrente de guías y perfiles portantes de aluminio. Verificado Dic 2026.',
    certamen: 'Prospección Redes Sociales 2026 (IG/LinkedIn)',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-SOCIAL26-05',
    name: 'Skyline Aluminium (Skyline Partners, S.L.)',
    cif: 'B64157845',
    zone: 'Cataluña',
    department: 'Castellar del Vallès (Barcelona)',
    city: 'Castellar del Vallès',
    address: 'Carrer del Berguedà, 43, Local 4 (Pol. Ind. El Pla de la Bruguera), 08211 Castellar del Vallès (Barcelona)',
    location: [41.5972, 2.0958],
    phone: '+34 935 190 000',
    email: 'info@skyline.es',
    secondaryEmail: null,
    web: 'https://skyline.es',
    website: 'https://skyline.es',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Fachadas de Aluminio',
    products: [
      'Muros cortina estructurales y modulares de aluminio',
      'Lucernarios arquitectónicos y cubiertas acristaladas singulares',
      'Fachadas ventiladas y rehabilitación de envolventes corporativas',
      'Carpintería técnica de aluminio para edificación terciaria'
    ],
    profileType: 'Ingeniería, Fabricación e Instalación de Muros Cortina y Fachadas Ligeras',
    alloy: '6060-T66 / 6063-T6',
    finish: 'Lacado Qualicoat / Anodizado arquitectónico',
    notes: 'Más de cuatro décadas de experiencia en ingeniería y ejecución de muros cortina y cerramientos singulares desde Barcelona, con actividad técnica en LinkedIn. Potencial para perfiles especiales bajo plano. Verificado Dic 2026.',
    certamen: 'Prospección Redes Sociales 2026 (LinkedIn)',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-SOCIAL26-06',
    name: 'Astrawall Ibérica, S.L.',
    cif: 'B31384803',
    zone: 'Navarra',
    department: 'Noáin (Navarra)',
    city: 'Noáin',
    address: 'Polígono Industrial Mocholí, Calle Noáin, nº 4, 31110 Noáin (Navarra)',
    location: [42.7689, -1.6305],
    phone: '+34 948 312 850',
    email: 'astrawall@astrawall.com',
    secondaryEmail: null,
    web: 'https://www.astrawall.com',
    website: 'https://www.astrawall.com',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Fachadas de Aluminio',
    products: [
      'Sistemas propios de muros cortina de aluminio',
      'Carpintería exterior industrial de aluminio con RPT',
      'Fachadas ventiladas y envolventes arquitectónicas translúcidas',
      'Montantes y travesaños estructurales de aluminio'
    ],
    profileType: 'Diseño, Fabricación y Montaje de Muros Cortina y Carpintería de Aluminio',
    alloy: '6060-T66 / 6063-T6',
    finish: 'Lacado Qualicoat / Anodizado',
    notes: 'Histórico fachadista navarro con sistemas propios de muro cortina y taller de transformación de aluminio. Presencia profesional en LinkedIn. Candidato idóneo para extrusión bajo matriz propia. Verificado Dic 2026.',
    certamen: 'Prospección Redes Sociales 2026 (LinkedIn)',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-SOCIAL26-07',
    name: 'Grupo Lesaca (Industrias Leskre, S.L.)',
    cif: 'B70344080',
    zone: 'Galicia',
    department: 'Fene (A Coruña)',
    city: 'Fene',
    address: 'Polígono Industrial Vilar do Colo, Calle Rizón, Parcela D1-A, 15500 Fene (A Coruña)',
    location: [43.4526, -8.1583],
    phone: '+34 981 492 930',
    email: 'info@grupolesaca.es',
    secondaryEmail: null,
    web: 'https://grupolesaca.com',
    website: 'https://grupolesaca.com',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Fachadas de Aluminio',
    products: [
      'Muros cortina y fachadas ligeras de aluminio para edificación industrial y terciaria',
      'Fachadas ventiladas con subestructura de aluminio extruido',
      'Carpintería de aluminio de altas prestaciones',
      'Cubiertas y envolventes metálicas integrales'
    ],
    profileType: 'Grupo Industrial de Envolventes, Muros Cortina y Fachadas Ventiladas',
    alloy: '6063-T5 / 6060-T66',
    finish: 'Lacado Qualicoat Seaside / Bruto estructural',
    notes: 'Grupo industrial gallego (Industrias Leskre S.L. B70344080 / Montajes Lesaca S.L. B15076086) activo en LinkedIn ejecutando grandes envolventes, fachadas ventiladas y muros cortina. Verificado Dic 2026.',
    certamen: 'Prospección Redes Sociales 2026 (LinkedIn)',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-SOCIAL26-08',
    name: '3P Grupo (Remo Soluciones Integrales, S.L.)',
    cif: 'B02580215',
    zone: 'Comunidad Valenciana',
    department: 'Villena (Alicante)',
    city: 'Villena',
    address: 'Paraje San Bernabé, 50, 03400 Villena (Alicante)',
    location: [38.6375, -0.8659],
    phone: '+34 966 063 554',
    email: 'info@3pgrupo.es',
    secondaryEmail: null,
    web: 'https://3pgrupo.es',
    website: 'https://3pgrupo.es',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Fachadas de Aluminio',
    products: [
      'Ingeniería y ejecución 360º de fachadas ventiladas con subestructura de aluminio',
      'Muros cortina y carpintería de aluminio arquitectónica',
      'Celosías y revestimientos exteriores en aluminio',
      'Envolventes industriales y corporativas en Levante'
    ],
    profileType: 'Ingeniería y Ejecución de Fachadas Ventiladas y Muros Cortina',
    alloy: '6063-T5 / 6060-T66',
    finish: 'Lacado Qualicoat / Bruto estructural (perfiles T, L, Omega)',
    notes: 'Ingeniería y constructora de envolventes en Villena (Alicante) muy activa en LinkedIn e Instagram. Tel. móvil: +34 650 54 73 68. Alto consumo potencial de subestructura de aluminio para fachada ventilada. Verificado Dic 2026.',
    certamen: 'Prospección Redes Sociales 2026 (IG/LinkedIn)',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-SOCIAL26-09',
    name: 'Meka3 (Mecanizados y Soluciones Meka3, S.L.)',
    cif: 'B87870077',
    zone: 'Comunidad de Madrid',
    department: 'Villalbilla (Madrid)',
    city: 'Villalbilla',
    address: 'Calle Blasco de Garay, 23-25 (Polígono Industrial Los Bordales), 28810 Villalbilla (Madrid)',
    location: [40.4335, -3.3071],
    phone: '+34 918 846 472',
    email: 'info@meka3.com',
    secondaryEmail: null,
    web: 'https://meka3.com',
    website: 'https://meka3.com',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Perfiles Estructurales Aluminio',
    products: [
      'Mecanizado CNC industrial de barras y perfiles de aluminio extruido',
      'Fabricación y ensamblaje de kits de muros cortina y fachadas modulares para terceros',
      'Transformación de perfilería técnica de aluminio para arquitectura e industria',
      'Corte de precisión y punzonado de perfiles estructurales'
    ],
    profileType: 'Centro Industrial de Mecanizado CNC y Transformación de Perfiles de Aluminio',
    alloy: '6060-T66 / 6063-T6 / 6082-T6',
    finish: 'Bruto de extrusión / Lacado Qualicoat / Anodizado',
    notes: 'Centro industrial en Madrid especializado en mecanizado CNC de perfilería de aluminio y prefabricación de muros cortina para grandes fachadistas. Activo en LinkedIn. Consumidor directo de barras extruidas. Verificado Dic 2026.',
    certamen: 'Prospección Redes Sociales 2026 (LinkedIn)',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-SOCIAL26-10',
    name: 'Metal Frame Renovables, S.L. (MFR)',
    cif: 'B06754634',
    zone: 'Extremadura',
    department: 'Don Benito (Badajoz)',
    city: 'Don Benito',
    address: 'Calle Pedregales, 16, 06400 Don Benito (Badajoz)',
    location: [38.9542, -5.8617],
    phone: '+34 924 290 111',
    email: 'info@mfrenovables.com',
    secondaryEmail: null,
    web: 'https://mfrenovables.com',
    website: 'https://mfrenovables.com',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Estructuras Solares',
    products: [
      'Estructuras solares fotovoltaicas en aluminio para cubiertas industriales y residenciales',
      'Carriles portantes, grapas y triángulos de aluminio extruido',
      'Marquesinas fotovoltaicas y estructuras a medida',
      'Sistemas de fijación solar certificados para mercado ibérico'
    ],
    profileType: 'Fabricante Industrial de Estructuras Fotovoltaicas en Aluminio y Acero',
    alloy: '6063-T6 / 6005A-T6 / 6082-T6',
    finish: 'Bruto estructural / Anodizado solar',
    notes: 'Fabricante extremeño galardonado por crecimiento industrial con fuerte actividad corporativa en LinkedIn. Tel. secundario: +34 613 006 138. Gran volumen potencial en carril solar y grapa de aluminio. Verificado Dic 2026.',
    certamen: 'Prospección Redes Sociales 2026 (LinkedIn)',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-SOCIAL26-11',
    name: 'Suports by Solar Steel (Suports Desarrollo y Soluciones, S.L.U.)',
    cif: 'B97725097',
    zone: 'Comunidad Valenciana',
    department: 'Valencia (Valencia)',
    city: 'Valencia',
    address: 'Calle Profesor Beltrán Báguena, 4, Edificio Trade Center I - Of. 312E, 46009 Valencia',
    location: [39.4806, -0.3881],
    phone: '+34 985 128 200',
    email: 'sales@suports.es',
    secondaryEmail: null,
    web: 'https://suports.es',
    website: 'https://suports.es',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Estructuras Solares',
    products: [
      'Sistemas de estructuras de aluminio para cubiertas fotovoltaicas inclinadas y planas',
      'Perfiles carril y fijaciones de aluminio para generación distribuida',
      'Soportes lastrados y coplanares de alta resistencia mecánica',
      'Soluciones solares industriales respaldadas por Gonvarri Industries'
    ],
    profileType: 'Fabricante y Proveedor de Estructuras Fotovoltaicas de Cubierta',
    alloy: '6005A-T6 / 6063-T6',
    finish: 'Bruto estructural / Anodizado',
    notes: 'Marca especializada en estructuras solares para cubierta y generación distribuida vinculada a Solar Steel (Gonvarri), con sede societaria en Valencia y actividad continua en LinkedIn. Verificado Dic 2026.',
    certamen: 'Prospección Redes Sociales 2026 (LinkedIn)',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-SOCIAL26-12',
    name: 'Modular Projects (Construcciones Laminadas, S.L.)',
    cif: 'B42582593',
    zone: 'Comunidad Valenciana',
    department: 'Alicante (Alicante)',
    city: 'Alicante',
    address: 'Calle Segura, 6, Bajo D, 03004 Alicante',
    location: [38.3479, -0.4883],
    phone: '+34 657 156 065',
    email: 'clientes@modularprojects.es',
    secondaryEmail: null,
    web: 'https://modularprojects.es',
    website: 'https://modularprojects.es',
    revenue: null,
    tier: 'Tier 2',
    sector: 'Construcción Modular',
    products: [
      'Viviendas modulares industrializadas residenciales y terciarias',
      'Cerramientos exteriores y grandes ventanales de aluminio con RPT',
      'Rematería arquitectónica y celosías de aluminio en fachada modular',
      'Proyectos modulares llave en mano de alta eficiencia energética'
    ],
    profileType: 'Arquitectura y Construcción Modular Industrializada',
    alloy: '6060-T66 / 6063-T5',
    finish: 'Lacado Qualicoat / Texturado',
    notes: 'Firma alicantina pionera en arquitectura modular residencial con presencia activa de obras en Instagram y LinkedIn. Integración de carpintería exterior y remates de aluminio RPT. Verificado Dic 2026.',
    certamen: 'Prospección Redes Sociales 2026 (IG/LinkedIn)',
    pipelineStage: 'Lead'
  }
];

async function main() {
  console.log('--- Iniciando incorporación del lote Redes Sociales (12 empresas) ---');
  try {
    const result = await syncProspectBatch(SOCIAL_APPROVED_BATCH_12, {
      appUser: 'antigravity-agent',
      appSource: 'social_media_skill_batch_12'
    });

    console.log('Resultado de la sincronización:', JSON.stringify(result, null, 2));
  } catch (err) {
    console.error('Error fatal incorporando el lote de redes sociales:', err);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}
