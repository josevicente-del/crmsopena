/**
 * scripts/add_batch_infoconstruccion_3.cjs
 * ---------------------------------------------------------------------
 * Incorporación aprobada de las 3 empresas de >20 trabajadores
 * seleccionadas del directorio InfoConstrucción (b=aluminio):
 *  1. Rico Aluminium (Taller Rico Navarcles, S.L.) - Navarcles (Barcelona)
 *  2. Curvat, S.A. - Martorelles (Barcelona)
 *  3. VBH Iberia, S.L. (antigua VBH-Malum, S.L.) - Abrera (Barcelona)
 *
 * Reutiliza scripts/lib/prospectSync.cjs para deduplicar por ID, CIF y
 * dominio raíz, asignar pipelineStage: 'Lead' y sincronizar con Supabase.
 * ---------------------------------------------------------------------
 */

const { syncProspectBatch } = require('./lib/prospectSync.cjs');

const INFOCONSTRUCCION_APPROVED_3 = [
  {
    id: 'PROP-LEAD26-INFOCONST-01',
    name: 'Rico Aluminium (Taller Rico Navarcles, S.L.)',
    cif: 'B62751573',
    zone: 'Cataluña',
    department: 'Navarcles (Barcelona)',
    city: 'Navarcles',
    address: 'Carrer Pla del Cos, 3, 08270 Navarcles (Barcelona)',
    location: [41.7517, 1.9038],
    phone: '+34 938 270 482',
    email: 'info@ricoaluminium.com',
    secondaryEmail: null,
    web: 'https://ricoaluminium.com',
    website: 'https://ricoaluminium.com',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Fachadas de Aluminio',
    products: [
      'Fabricación industrial de fachadas ligeras y muros cortina de aluminio',
      'Puertas y ventanas de aluminio con rotura de puente térmico (RPT)',
      'Cerramientos arquitectónicos de altas prestaciones desde 1992',
      'Carpintería técnica de aluminio para edificación residencial y terciaria'
    ],
    profileType: 'Fabricante Industrial de Ventanas, Puertas y Muros Cortina de Aluminio',
    alloy: '6060-T66 / 6063-T5',
    finish: 'Lacado Qualicoat / Anodizado arquitectónico',
    notes: 'Fabricante industrial en Navarcles (Barcelona) fundado en 1992 con plantilla comprobada de 20-49 trabajadores. Especialista en muros cortina y carpintería exterior de aluminio RPT. Localizado en InfoConstrucción (>20 empleados). Verificado Dic 2026.',
    certamen: 'InfoConstrucción (>20 empleados) 2026',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-INFOCONST-02',
    name: 'Curvat, S.A.',
    cif: 'A08866097',
    zone: 'Cataluña',
    department: 'Martorelles (Barcelona)',
    city: 'Martorelles',
    address: 'Polígono Industrial Martorelles, Calle Can Fenosa, 2-4, 08107 Martorelles (Barcelona)',
    location: [41.5318, 2.2285],
    phone: '+34 93 570 60 14',
    email: 'curvat@curvat.es',
    secondaryEmail: null,
    web: 'https://www.curvat.es',
    website: 'https://www.curvat.es',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Perfiles Estructurales Aluminio',
    products: [
      'Curvado industrial de perfiles y tubos de aluminio, acero inoxidable y acero',
      'Corte láser 2D/3D y mecanizado de perfilería metálica y de aluminio',
      'Fabricación de estructuras metálicas y de aluminio bajo plano',
      'Soluciones técnicas curvadas para arquitectura, transporte e industria'
    ],
    profileType: 'Taller Industrial de Curvado de Perfiles/Tubos y Estructuras de Aluminio',
    alloy: '6060-T4 / 6063-T5 / 6082-T6',
    finish: 'Bruto industrial apto para curvado / Anodizado / Lacado',
    notes: 'Industria metalúrgica en Martorelles (Barcelona) con ~27 empleados comprobados en eInforma. Especialista en curvado técnico de perfiles y tubos de aluminio y estructuras bajo plano. Localizado en InfoConstrucción (>20 empleados). Verificado Dic 2026.',
    certamen: 'InfoConstrucción (>20 empleados) 2026',
    pipelineStage: 'Lead'
  },
  {
    id: 'PROP-LEAD26-INFOCONST-03',
    name: 'VBH Iberia, S.L. (VBH-Malum)',
    cif: 'B60869062',
    zone: 'Cataluña',
    department: 'Abrera (Barcelona)',
    city: 'Abrera',
    address: 'Calle Francesc Layret, 10, 08630 Abrera (Barcelona)',
    location: [41.5194, 1.9008],
    phone: '+34 936 473 470',
    email: 'info@vbh.com.es',
    secondaryEmail: null,
    web: 'https://www.vbh.com.es',
    website: 'https://www.vbh.com.es',
    revenue: null,
    tier: 'Tier 1',
    sector: 'Distribucion de Aluminio y Metales',
    products: [
      'Suministro técnico B2B de herrajes, accesorios y perfiles complementarios para aluminio',
      'Componentes de montaje e instalación para fabricantes de ventanas y puertas',
      'Soluciones de estanqueidad y cierre para carpintería exterior de aluminio',
      'Distribución nacional para talleres industriales de cerramientos'
    ],
    profileType: 'Distribuidor Técnico B2B de Componentes y Accesorios para Carpintería de Aluminio',
    alloy: '6060-T66 / 6063-T5',
    finish: 'Lacado Qualicoat / Anodizado',
    notes: 'Filial española del grupo VBH (anteriormente VBH-Malum, S.L.) con sede central en Abrera (Barcelona) y ~22 trabajadores comprobados en eInforma. Localizado en InfoConstrucción (>20 empleados). Verificado Dic 2026.',
    certamen: 'InfoConstrucción (>20 empleados) 2026',
    pipelineStage: 'Lead'
  }
];

async function main() {
  console.log('--- Iniciando incorporación de 3 empresas de InfoConstrucción (>20 empleados) ---');
  try {
    const result = await syncProspectBatch(INFOCONSTRUCCION_APPROVED_3, {
      appUser: 'antigravity-agent',
      appSource: 'infoconstruccion_top20_batch_3'
    });
    console.log('Resultado de la sincronización:', JSON.stringify(result, null, 2));
  } catch (err) {
    console.error('Error fatal incorporando el lote:', err);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}
