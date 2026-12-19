/**
 * scripts/add_and_enrich_batch_5_cataluna.cjs
 * ---------------------------------------------------------------------
 * Procesa las 5 empresas solicitadas por el usuario:
 *  A) Enriquecimiento sin duplicar (ya existentes en CRM):
 *     1. PROP-LEAD26-0384 -> Industrial de Celosías S.A. (Tamiluz) (A08894206)
 *     2. PROP-LEAD26-0246 -> Industrial Gradhermetic S.A.E. (A58430828)
 *
 *  B) Alta de 3 empresas nuevas en etapa 'Lead':
 *     3. PROP-LEAD26-SOCIAL26-13 -> Ventanas Uin2 (Ventana Hermética Uin2, S.L.) (B60914983)
 *     4. PROP-LEAD26-SOCIAL26-14 -> Perlum (Fasel & Perlum, S.L.U.) (B17932526)
 *     5. PROP-LEAD26-SOCIAL26-15 -> Mabelux Technic, S.L. (B09629577)
 *
 * Reutiliza scripts/lib/prospectSync.cjs para mantener integridad y formato
 * uniforme en src/data/prospects.json y Supabase PostgreSQL.
 * ---------------------------------------------------------------------
 */

const { syncProspectBatch, enrichExistingProspect } = require('./lib/prospectSync.cjs');

/**
 * Lote de las 3 nuevas empresas verificadas (0% duplicadas en CRM).
 */
const NEW_COMPANIES_BATCH = [
  {
    id: 'PROP-LEAD26-SOCIAL26-13',
    name: 'Ventanas Uin2 (Ventana Hermética Uin2, S.L.)',
    cif: 'B60914983',
    zone: 'Cataluña',
    department: 'Santa Maria de Palautordera (Barcelona)',
    city: 'Santa Maria de Palautordera',
    address: 'C/ Can Balada, 30 (Pol. Ind. Sta. María Park), 08460 Santa Maria de Palautordera (Barcelona)',
    location: [41.6853, 2.4547],
    phone: '+34 938 675 758',
    email: 'sistemas@uin2.com',
    secondaryEmail: 'administracion@uin2.com',
    web: 'https://www.uin2.com',
    website: 'https://www.uin2.com/',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Puertas y Ventanas',
    products: [
      'Ventanas patentadas de lamas giratorias en aluminio extruido con RPT (Línea Clima: uin2.RT / uin2.1)',
      'Sistemas de ventilación natural y control solar en aluminio (Línea Solar: uin2.Stil / uin2.Eco)',
      'Cerramientos técnicos de aluminio para lucernarios, dobles fachadas y tendederos',
      'Perfilería exclusiva de aluminio extruido con cierre hermético vertical'
    ],
    profileType: 'Fabricante de Ventanas Basculantes y de Lamas Giratorias en Aluminio Extruido',
    alloy: '6060-T66 / 6063-T5',
    finish: 'Lacado Qualicoat / Anodizado arquitectónico',
    notes: 'Fabricante e ingeniería en Barcelona con sistema patentado de ventanas herméticas de lamas giratorias en aluminio extruido con RPT. Candidato clave para extrusión de matrices propias de alta precisión. Verificado Dic 2026.',
    certamen: 'Solicitud Directa / Arquitectura 2026',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-SOCIAL26-14',
    name: 'Perlum (Fasel & Perlum, S.L.U.)',
    cif: 'B17932526',
    zone: 'Cataluña',
    department: 'Calonge (Girona)',
    city: 'Calonge',
    address: 'C/ Verema, 19, Polígono Industrial PAEC, 17251 Calonge (Girona)',
    location: [41.8569, 3.0805],
    phone: '+34 972 82 29 69',
    email: 'info@perlum.com',
    secondaryEmail: null,
    web: 'https://perlum.com',
    website: 'https://perlum.com/',
    revenue: null,
    tier: 'Tier 2',
    sector: 'Cerramientos',
    products: [
      'Persianas y mallorquinas de aluminio para profesionales e instaladores',
      'Ventanas y puertas de carpintería de aluminio a medida',
      'Cancelas, vallas y portones exteriores en perfilería de aluminio',
      'Mosquiteras y cerramientos automatizados en aluminio'
    ],
    profileType: 'Fabricante Industrial de Persianas, Cancelas y Cerramientos de Aluminio B2B',
    alloy: '6060-T66 / 6063-T5',
    finish: 'Lacado Qualicoat Seaside / Imitación madera / Anodizado',
    notes: 'Fabricante gerundense enfocado a la venta B2B a profesionales e instaladores de cerramientos, persianas, ventanas y cancelas de aluminio. Alto consumo recurrente de lamas y perfilería lacada. Verificado Dic 2026.',
    certamen: 'Solicitud Directa / Cerramientos 2026',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-SOCIAL26-15',
    name: 'Mabelux Technic, S.L.',
    cif: 'B09629577',
    zone: 'Cataluña',
    department: 'Sant Pol de Mar (Barcelona)',
    city: 'Sant Pol de Mar',
    address: 'C/ Els Gerds, 1 (Zona Industrial Llevant), 08395 Sant Pol de Mar (Barcelona)',
    location: [41.6038, 2.6281],
    phone: '+34 93 760 45 80',
    email: 'info@mabeluxgroup.com',
    secondaryEmail: 'info@mabeluxhome.com',
    web: 'https://mabelux.es',
    website: 'https://mabelux.es',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Perfiles Estructurales Aluminio',
    products: [
      'Curvado industrial de perfiles de aluminio con RPT para arquitectura y muros cortina',
      'Fabricación de ventanas curvadas en aluminio (medio punto, ojivales, ojos de buey Obumat)',
      'Curvado técnico de perfilería de aluminio para industria ferroviaria, automoción y mobiliario urbano',
      'Mamparas de baño y ducha con perfilería de aluminio de fabricación propia'
    ],
    profileType: 'Especialista Industrial en Curvado Técnico de Perfiles de Aluminio y Carpintería Curva',
    alloy: '6060-T4 / 6060-T66 / 6063-T5',
    finish: 'Bruto apto para curvado (T4) / Lacado Qualicoat / Anodizado',
    notes: 'Referente nacional e internacional en curvado técnico de perfiles de aluminio para arquitectura, fachadas y ferrocarril, además de fabricante propio de ojos de buey (Obumat) y mamparas. Demanda específica de aleaciones de aluminio en temple T4/T5 apto para curvado. Verificado Dic 2026.',
    certamen: 'Solicitud Directa / Transformación Industrial 2026',
    pipelineStage: 'Lead'
  }
];

async function main() {
  console.log('--- 1. Enriqueciendo registros existentes sin duplicar (Tamiluz y Gradhermetic) ---');

  // 1A. Enriquecer Tamiluz (PROP-LEAD26-0384)
  const tamiluzJsonPatch = {
    city: 'Barberà del Vallès',
    address: 'Polígono Industrial Santiga, Barberà del Vallès (Barcelona)',
    web: 'https://www.tamiluz.es',
    website: 'https://www.tamiluz.es',
    tier: 'Tier 1',
    b2bTier: 'Tier 1',
    purchasingManager: 'Responsable de Compras y Suministros',
    profileType: 'Fabricante Industrial de Celosías, Lamas y Brise-Soleil de Aluminio Extruido',
    alloy: '6060-T66 / 6063-T5',
    finish: 'Lacado Qualicoat / Anodizado arquitectónico',
    notes: 'Fabricante industrial referente en sistemas de celosías fijas y móviles (series Tamilip), brise-soleil y pérgolas con perfilería técnica de aluminio extruido. Ficha verificada y enriquecida sin duplicar en Dic 2026.'
  };
  const tamiluzSupaPatch = {
    city: tamiluzJsonPatch.city,
    address: tamiluzJsonPatch.address,
    web: tamiluzJsonPatch.web,
    website: tamiluzJsonPatch.website,
    tier: 'Tier 1',
    b2b_tier: 'Tier 1',
    profile_type: tamiluzJsonPatch.profileType,
    alloy: tamiluzJsonPatch.alloy,
    finish: tamiluzJsonPatch.finish,
    notes: tamiluzJsonPatch.notes
  };

  const resTamiluz = await enrichExistingProspect('PROP-LEAD26-0384', tamiluzJsonPatch, tamiluzSupaPatch, {
    appUser: 'antigravity-agent',
    appSource: 'enrich_tamiluz_dic26'
  });
  console.log('Tamiluz enriquecido:', resTamiluz);

  // 1B. Enriquecer Industrial Gradhermetic S.A.E. (PROP-LEAD26-0246) con CIF A58430828 y sede oficial en Terrassa
  const gradJsonPatch = {
    name: 'Industrial Gradhermetic S.A.E.',
    cif: 'A58430828',
    department: 'Terrassa (Barcelona)',
    city: 'Terrassa',
    address: 'Avda. de Béjar, 345, 08226 Terrassa (Barcelona)',
    location: [41.5796, 2.0258],
    lat: 41.5796,
    lng: 2.0258,
    phone: '+34 93 735 44 08',
    email: 'info@gradhermetic.es',
    secondaryEmail: 'contacto@gradhermetic.es',
    tier: 'Tier 1',
    b2bTier: 'Tier 1',
    purchasingManager: 'Responsable de Compras y Aprovisionamiento',
    products: [
      'Celosías arquitectónicas y Brise-Soleil de aluminio extruido (Gradpanel / Serie BS)',
      'Persianas orientables y enrollables de alta seguridad en aluminio (Supergradhermetic)',
      'Falsos techos metálicos y revestimientos lineales de aluminio (Phalsol)',
      'Sistemas de protección solar pasiva para grandes proyectos terciarios y residenciales'
    ],
    profileType: 'Fabricante Histórico de Celosías, Brise-Soleil, Persianas y Techos de Aluminio',
    alloy: '6060-T66 / 6063-T5',
    finish: 'Lacado Qualicoat / Anodizado / Coil Coating',
    notes: 'Sede central y fábrica principal de Industrial Gradhermetic S.A.E. (CIF A58430828) en Avda. de Béjar 345, Terrassa (Barcelona). Tel. adicional: +34 93 849 55 11. Ficha completada y enriquecida sin duplicar en Dic 2026.'
  };
  const gradSupaPatch = {
    name: gradJsonPatch.name,
    cif: gradJsonPatch.cif,
    department: gradJsonPatch.department,
    city: gradJsonPatch.city,
    address: gradJsonPatch.address,
    location: gradJsonPatch.location,
    phone: gradJsonPatch.phone,
    email: gradJsonPatch.email,
    secondary_email: gradJsonPatch.secondaryEmail,
    tier: 'Tier 1',
    b2b_tier: 'Tier 1',
    products: gradJsonPatch.products.join(' | '),
    profile_type: gradJsonPatch.profileType,
    alloy: gradJsonPatch.alloy,
    finish: gradJsonPatch.finish,
    notes: gradJsonPatch.notes
  };

  const resGrad = await enrichExistingProspect('PROP-LEAD26-0246', gradJsonPatch, gradSupaPatch, {
    appUser: 'antigravity-agent',
    appSource: 'enrich_gradhermetic_dic26'
  });
  console.log('Industrial Gradhermetic enriquecido:', resGrad);

  console.log('--- 2. Incorporando las 3 nuevas empresas (Uin2, Perlum y Mabelux Technic) ---');
  const resBatch = await syncProspectBatch(NEW_COMPANIES_BATCH, {
    appUser: 'antigravity-agent',
    appSource: 'direct_batch_uin2_perlum_mabelux'
  });
  console.log('Resultado alta nuevas empresas:', JSON.stringify(resBatch, null, 2));
}

if (require.main === module) {
  main().catch(err => {
    console.error('Error fatal procesando el lote:', err);
    process.exit(1);
  });
}
