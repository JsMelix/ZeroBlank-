import { jsPDF } from 'jspdf';

// Helper to wrap text with absolute predictability
const wrapText = (doc: jsPDF, text: string, width: number): string[] => {
  return doc.splitTextToSize(text, width);
};

export const generatePitchDeckPDF = () => {
  // Create a brand-new PDF in landscape A4 [297mm x 210mm]
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const totalPages = 16;

  // Exact Brand Colors from the CSS Theme
  const rgbPrimary = [246, 220, 18];    // #F6DC12 Bright Bold Yellow
  const rgbCharcoal = [33, 27, 2];      // #211B02 Brand Dark Brown / Charcoal
  const rgbGrayPill = [245, 245, 240];  // Light gray/white offset for inner frames
  const rgbRedWarning = [239, 68, 68];  // Soft red warning accents
  const rgbGreenActive = [16, 185, 129]; // Clean green positive accents
  const rgbBlueLink = [59, 130, 246];    // Standard blue links

  // Draw simulated Stellar Orbit Logo
  const drawStellarLogoOnPDF = (x: number, y: number, size: number) => {
    doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setLineWidth(0.8);
    // Outer target/orbit circles
    doc.circle(x + size/2, y + size/2, size/3, 'S');
    // Intersection lines
    doc.line(x, y + size/2, x + size, y + size/2);
    doc.line(x + size/2, y, x + size/2, y + size);
    // Core center star node
    doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.circle(x + size/2, y + size/2, 1.5, 'F');
  };

  // Drawing an elegant Checkmark
  const drawCheckmark = (x: number, y: number, size = 3) => {
    doc.setDrawColor(rgbGreenActive[0], rgbGreenActive[1], rgbGreenActive[2]);
    doc.setLineWidth(0.8);
    doc.line(x, y + size/2, x + size/3, y + size);
    doc.line(x + size/3, y + size, x + size, y);
  };

  // Drawing an elegant Cross (X)
  const drawCross = (x: number, y: number, size = 3) => {
    doc.setDrawColor(rgbRedWarning[0], rgbRedWarning[1], rgbRedWarning[2]);
    doc.setLineWidth(0.8);
    doc.line(x, y, x + size, y + size);
    doc.line(x + size, y, x, y + size);
  };

  // Draw an elegant Shield Icon
  const drawShieldIcon = (x: number, y: number, size = 12) => {
    doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setFillColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
    doc.setLineWidth(0.8);
    
    // Custom shield shape points
    const originX = x + size / 2;
    doc.line(x, y + size * 0.3, originX, y); // Top L point to center
    doc.line(originX, y, x + size, y + size * 0.3); // Top center to R
    doc.line(x + size, y + size * 0.3, x + size, y + size * 0.7); // Right vertical
    doc.line(x + size, y + size * 0.7, originX, y + size); // Bottom curve R
    doc.line(originX, y + size, x, y + size * 0.7); // Bottom curve L
    doc.line(x, y + size * 0.7, x, y + size * 0.3); // Left vertical

    // Draw a small checkmark in shield
    doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.line(x + size * 0.35, y + size * 0.55, x + size * 0.5, y + size * 0.7);
    doc.line(x + size * 0.5, y + size * 0.7, x + size * 0.75, y + size * 0.35);
  };

  // Modern brutalist 3D rounded card generator
  const drawBrutalistCard = (
    x: number, 
    y: number, 
    w: number, 
    h: number, 
    fillColor = [255, 255, 255], 
    radius = 4
  ) => {
    // 1. Draw offset dark 3D shadow block
    doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.roundedRect(x + 2, y + 2, w, h, radius, radius, 'F');

    // 2. Overlap the front card in solid color + bold border line
    doc.setFillColor(fillColor[0], fillColor[1], fillColor[2]);
    doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setLineWidth(0.8);
    doc.roundedRect(x, y, w, h, radius, radius, 'FD');
  };

  // Draw technical layout grid crosses (Subtle pattern)
  const drawBlueprintGrid = () => {
    doc.setDrawColor(230, 204, 10); // Very light contrast yellow
    doc.setLineWidth(0.15);
    for (let gx = 15; gx < 280; gx += 18) {
      for (let gy = 15; gy < 190; gy += 18) {
        doc.line(gx - 1, gy, gx + 1, gy);
        doc.line(gx, gy - 1, gx, gy + 1);
      }
    }
  };

  // Base background and outer frame matching presentation exactly
  const drawSlideBase = (slideIndex: number, title: string, category: string) => {
    // Fill full canvas background with brand yellow
    doc.setFillColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
    doc.rect(0, 0, 297, 210, 'F');

    // Draw the monumental outer brutalist offset frame
    // Offset background shadow
    doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.roundedRect(12, 12, 273, 186, 6, 6, 'F');

    // Main inner slide box
    doc.setFillColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
    doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setLineWidth(1.4);
    doc.roundedRect(10, 10, 273, 186, 6, 6, 'FD');

    // Subtle architect grid overlay for high quality texture
    drawBlueprintGrid();

    // Draw corner Stellar decoration stamps
    drawStellarLogoOnPDF(14, 14, 10);
    drawStellarLogoOnPDF(268, 180, 10);

    // Slide Category / Indicator on Top Left
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setFontSize(8.5);
    doc.text(category.toUpperCase(), 28, 20);

    // Slide tracker pill on Top Right
    doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.roundedRect(230, 14, 43, 7, 2, 2, 'F');
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7.5);
    doc.text(`SLIDE ${slideIndex + 1} DE ${totalPages}`, 251.5, 19, { align: 'center' });

    // Inner slide principal title
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setFontSize(19);
    doc.text(title.toUpperCase(), 18, 38);

    // Small underlining tag line
    doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setLineWidth(1);
    doc.line(18, 41, 55, 41);
  };

  // Standard elegant footers on each slide
  const drawFooter = () => {
    doc.setFont('Helvetica', 'Oblique');
    doc.setTextColor(50, 40, 10);
    doc.setFontSize(8);
    doc.text('Zeroblanqueo Pitch Deck Oficial - Amigos de la Carga Cripto y las Leyes', 18, 190);
    doc.text('DIAN & Soroban Integración de Costos PMP • 2026', 212, 190);
  };

  // ============================================
  // PAGINA 1: PORTADA
  // ============================================
  doc.setFillColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.rect(0, 0, 297, 210, 'F');

  // Monumental Outer Brutalist border
  doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.roundedRect(12, 12, 273, 186, 6, 6, 'F');

  doc.setFillColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setLineWidth(2);
  doc.roundedRect(10, 10, 273, 186, 6, 6, 'FD');

  drawBlueprintGrid();

  // Decorative Orbit lines
  drawStellarLogoOnPDF(18, 18, 16);
  drawStellarLogoOnPDF(18, 172, 16);
  drawStellarLogoOnPDF(258, 18, 16);
  drawStellarLogoOnPDF(258, 172, 16);

  // Big Brutalist central presentation title card
  drawBrutalistCard(38, 38, 221, 134, [255, 255, 255], 6);

  // Diagonal brutalist design accents in the title card
  doc.setDrawColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.setLineWidth(3);
  doc.line(38, 38, 55, 38);
  doc.line(38, 38, 38, 55);
  doc.line(259, 172, 242, 172);
  doc.line(259, 172, 259, 155);

  // Big brand typography
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(54);
  doc.text('Zeroblanqueo', 148.5, 82, { align: 'center' });

  // Elegant slogan indicator box with shadow look
  doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.rect(58, 96, 181, 13, 'F');

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.setFontSize(11.5);
  doc.text('“AMIGOS DEL ECOSISTEMA CRIPTO Y LAS LEYES”', 148.5, 104.5, { align: 'center' });

  // Purpose descriptive
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(14.5);
  doc.text('Solución inteligente para cumplimiento tributario en Colombia', 148.5, 131, { align: 'center' });

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(110, 110, 110);
  doc.setFontSize(9.5);
  doc.text('PRESENTACIÓN EJECUTIVA • PROTOCOLO STELLAR & DIAN COMPLIANCE • 2026', 148.5, 154, { align: 'center' });


  // ============================================
  // PAGINA 2: EL GRAN DESAFÍO FISCAL
  // ============================================
  doc.addPage();
  drawSlideBase(1, 'El Gran Desafío Fiscal', '01 / El Problema Inmediato');

  // L-Column Info Card
  drawBrutalistCard(18, 52, 118, 125, [255, 255, 255]);
  
  // Custom Red Warning Dot
  doc.setFillColor(rgbRedWarning[0], rgbRedWarning[1], rgbRedWarning[2]);
  doc.circle(26, 61.5, 3, 'F');

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(13);
  doc.text('Invertir es fácil, reportar es una pesadilla.', 32, 64);

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(9.5);
  const problemDesc = wrapText(doc, 'Los exchanges y billeteras digitales no están diseñados para las normas de tributación fiscal en Colombia. No expiden certificados unificados de retención de patrimonio, omiten el cálculo del valor histórico promedio ponderado (PMP/FIFO) y no integran la TRM diaria oficial de pesos (COP).\n\nEste enorme vacío operativo empuja a miles de contribuyentes e inversionistas activos hacia el abismo de las auditorías de patrimonio o catastróficas penalidades por inexactitud.', 110);
  doc.text(problemDesc, 22, 75);

  // R-Column: Chaos Flow comparison
  drawBrutalistCard(144, 52, 134, 125, [255, 255, 255]);

  // Red Header Warning Pill
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(rgbRedWarning[0], rgbRedWarning[1], rgbRedWarning[2]);
  doc.setLineWidth(0.6);
  doc.roundedRect(148, 57, 126, 9, 2, 2, 'FD');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(185, 28, 28);
  doc.setFontSize(8.5);
  doc.text('ESTADO CAÓTICO ACTUAL', 211, 63, { align: 'center' });

  // Draw list with custom vector indicators
  let listY = 74;
  const chaosItems = [
    'Múltiples exchanges con APIs fragmentadas',
    'Desoriente total de comisiones de red exentas',
    'Costo promedio de adquisición erróneo',
    'Riesgo latente de sanciones por la DIAN'
  ];
  chaosItems.forEach(item => {
    drawCross(150, listY - 2.5, 2.5);
    doc.setFont('Helvetica', 'Regular');
    doc.setTextColor(50, 50, 50);
    doc.setFontSize(8.5);
    doc.text(item, 155, listY);
    listY += 8;
  });

  // Big Arrow divider
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(140, 140, 140);
  doc.text('↓ REPORTADO MANUAL EN EXCEL DISPERSO ↓', 211, 114, { align: 'center' });

  // Bold brand active solver
  doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.roundedRect(148, 121, 126, 48, 3, 3, 'F');

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.setFontSize(9.5);
  doc.text('✔ SOLUCIÓN AUTOMÁTICA ZEROBLANQUEO', 154, 132);

  // Active solution list
  let solY = 141;
  const solItems = [
    'Conciliación inteligente on-chain Stellar',
    'Tasación oficial TRM de adquisición',
    'Informes certificados listos para el contador'
  ];
  solItems.forEach(item => {
    drawCheckmark(154, solY - 2, 2);
    doc.setFont('Helvetica', 'Regular');
    doc.setTextColor(240, 240, 240);
    doc.setFontSize(8);
    doc.text(item, 160, solY);
    solY += 8;
  });

  drawFooter();


  // ============================================
  // PAGINA 3: NUESTRO NORTE ESTRATÉGICO
  // ============================================
  doc.addPage();
  drawSlideBase(2, 'Nuestro Norte Estratégico', '02 / Visión de Futuro');

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(12);
  doc.text('Trazando la ruta lógica hacia un ecosistema cripto totalmente legal y formalizado:', 18, 48);

  // Triple Pillar Grid side-by-side
  const pillars = [
    {
      title: 'MISIÓN',
      theme: [255, 255, 255],
      label: 'CONCILIAR EN COLOMBIA',
      icon: '★',
      desc: 'Facilitar de manera definitiva el cumplimiento tributario en el territorio nacional mediante software que automatiza la trazabilidad forense de activos y monedas estables, traduciendo eventos cripto complejos a balances fiscales en COP.'
    },
    {
      title: 'VISIÓN',
      theme: [255, 255, 255],
      label: 'ESTÁNDAR LATAM',
      icon: '👁',
      desc: 'Formarnos como el estándar indiscutible de conciliación tributaria web3 en Latinoamérica, integrando redes rápidas de valor como el protocolo Stellar para convertir el rebalanceo de carteras en una experiencia rápida y exenta de contingencia.'
    },
    {
      title: 'VALOR NÚCLEO',
      theme: [255, 253, 220], // Light highlight cream
      label: 'CERTEZA ABSOLUTA',
      icon: '✔',
      desc: 'Unificar la robustez del registro inmutable con las últimas resoluciones del Estatuto Tributario, entregándole al inversionista y a su contador una armadura de consistencia jurídica ante la DIAN o entidades crediticias.'
    }
  ];

  let pillarX = 18;
  pillars.forEach((p) => {
    drawBrutalistCard(pillarX, 54, 78, 122, p.theme);

    // Decorative Icon Circle
    doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.circle(pillarX + 12, 67, 4.5, 'F');
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
    doc.setFontSize(10);
    doc.text(p.icon, pillarX + 10.5, 70.5);

    // Pill Category label
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(80, 80, 80);
    doc.setFontSize(7.5);
    doc.text(p.label, pillarX + 22, 69);

    // Title
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setFontSize(12);
    doc.text(p.title, pillarX + 8, 84);

    // Line under title
    doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setLineWidth(0.8);
    doc.line(pillarX + 8, 88, pillarX + 30, 88);

    // Description text
    doc.setFont('Helvetica', 'Regular');
    doc.setTextColor(55, 55, 55);
    doc.setFontSize(8.5);
    const wrappedPillarDesc = wrapText(doc, p.desc, 64);
    doc.text(wrappedPillarDesc, pillarX + 8, 96);

    pillarX += 90;
  });

  drawFooter();


  // ============================================
  // PAGINA 4: OBLIGACIONES Y DIAN
  // ============================================
  doc.addPage();
  drawSlideBase(3, 'Declarar es un Deber', '03 / Obligaciones y Cumplimiento');

  // L-Card: Focus dialog
  drawBrutalistCard(18, 52, 145, 125, [255, 255, 255]);
  
  // Custom Red alert icon
  doc.setFillColor(254, 226, 226);
  doc.setDrawColor(rgbRedWarning[0], rgbRedWarning[1], rgbRedWarning[2]);
  doc.setLineWidth(0.5);
  doc.circle(26, 61, 3.5, 'FD');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(153, 27, 27);
  doc.setFontSize(8);
  doc.text('!', 25.5, 63.5);

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(12.5);
  doc.text('¿Tus ganancias de cripto bajo el radar fiscal?', 32, 64);

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(50, 50, 50);
  doc.setFontSize(9.5);
  const dianExplanatory = wrapText(doc, 'La Dirección de Impuestos y Aduanas Nacionales (DIAN) ha fortalecido de manera exponencial su cruce automático de información exógena bancaria y fiscal. Los flujos de capital fiat de rampas de salida (retiradas a cuentas bancarias) sin la debida correspondencia de costes de adquisición pueden desatar cargos graves por activos omitidos o incremento inmaterial del patrimonio injustificado.', 135);
  doc.text(dianExplanatory, 22, 74);

  // Soft warning rectangle
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(248, 113, 113);
  doc.setLineWidth(0.5);
  doc.roundedRect(22, 116, 137, 50, 2, 2, 'FD');

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(153, 27, 27);
  doc.setFontSize(8.5);
  doc.text('PUNTOS CLAVE DE FISCALIZACIÓN EXÓGENA EN COLOMBIA:', 26, 123);

  // Checklist exogena
  let exoY = 132;
  const exoBullets = [
    'COSTO PROMEDIO ADMITIDO: Sin soporte de TRM diaria oficial, declararás costo base cero.',
    'OMISIÓN DE INFORMACIÓN: Ocultar los swaps DEX atrae sanciones de hasta el 160% de cuota.',
    'CRUCE BANCARIO DIRECTO: Los bancos locales informan cualquier depósito P2P en segundos.',
    'RENTAS NO LABORALES: Tus utilidades netas consolidan obligatoriamente en tu base celular.'
  ];
  exoBullets.forEach(b => {
    drawCross(26, exoY - 2, 2);
    doc.setFont('Helvetica', 'Regular');
    doc.setTextColor(33, 33, 33);
    doc.setFontSize(7.5);
    doc.text(b, 31, exoY);
    exoY += 8;
  });

  // R-Card: Shield Certificate box
  drawBrutalistCard(174, 52, 104, 125, rgbCharcoal);

  // Draw a vector Shield icon on PDF
  drawShieldIcon(180, 58, 12);

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.setFontSize(11);
  doc.text('NORMA LEGAL', 196, 64);
  doc.text('ESTATUTO TRIB.', 196, 69);

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(220, 220, 220);
  doc.setFontSize(8.5);
  const legalArticle = wrapText(doc, 'Zeroblanqueo traduce la procedencia lícita de tus carteras aplicando rigurosamente los Artículos 261, 269 y 272 del Estatuto Tributario colombiano para formalización pacífica de bienes inmateriales.\n\nGenera de inmediato un anexo detallado compatible con el Formulario 210 para personas naturales.', 92);
  doc.text(legalArticle, 180, 84);

  // Yellow badge capsule
  doc.setFillColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.roundedRect(180, 144, 92, 22, 3, 3, 'F');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(9);
  doc.text('100% DIAN COMPLIANT', 226, 153, { align: 'center' });
  doc.setFont('Helvetica', 'Regular');
  doc.setFontSize(7.5);
  doc.text('Sintonizado con reforma vigente.', 226, 160, { align: 'center' });

  drawFooter();


  // ============================================
  // PAGINA 5: LA REALIDAD DEL TRADER EN COLOMBIA
  // ============================================
  doc.addPage();
  drawSlideBase(4, 'La Realidad del Trader en Colombia', '04 / Laberinto Operativo');

  // L-Card (The Chaos)
  drawBrutalistCard(18, 52, 124, 125, [255, 255, 255]);
  doc.setFillColor(254, 226, 226);
  doc.roundedRect(18, 52, 124, 10, 0, 0, 'F');
  doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.line(18, 62, 142, 62);

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(185, 28, 28);
  doc.setFontSize(9);
  doc.text('⚠ CAOS TRADICIONAL DEL TRADING', 24, 59);

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(60, 60, 60);
  doc.setFontSize(8.5);
  let chaosY = 72;
  const chaosBullets = [
    '• Swaps constantes de activos que multiplican los reportes de transacciones.',
    '• Movimientos sin trazabilidad entre cuentas frías que parecen retiros ficticios.',
    '• Olvido continuo de comisiones de gas / red redundando en pérdidas imposibles de certificar.',
    '• Monedas estables liquidadas bajo cotización plana de TRM general anual inexacta para la DIAN.',
    '• Alerta continua ante el radar de control bancario por flujos inexplicados de depósitos.'
  ];
  chaosBullets.forEach(b => {
    const wrappedB = wrapText(doc, b, 114);
    doc.text(wrappedB, 24, chaosY);
    chaosY += 21;
  });

  // R-Card (The Rescue)
  drawBrutalistCard(152, 52, 126, 125, [255, 255, 255]);
  doc.setFillColor(209, 250, 229);
  doc.roundedRect(152, 52, 126, 10, 0, 0, 'F');
  doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.line(152, 62, 278, 62);

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(6, 95, 70);
  doc.setFontSize(9);
  doc.text('✔ CONCILIACIÓN CON ZEROBLANQUEO', 158, 59);

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(60, 60, 60);
  doc.setFontSize(8.5);
  let cleanY = 72;
  const cleanBullets = [
    '✔ Unificación automática de blockchains en una única línea temporal limpia.',
    '✔ Cálculo preciso e inmutable de promedio ponderado real de obtención de bienes.',
    '✔ Deducción garantista de spreads de corretaje y comisiones mineras operativas.',
    '✔ Conversión de carteras a pesos diarios con TRM oficial de la DIAN el día exacto.',
    '✔ Trazabilidad transparente lista para documentar ante entidades crediticias.'
  ];
  cleanBullets.forEach(b => {
    const wrappedB = wrapText(doc, b, 114);
    doc.text(wrappedB, 158, cleanY);
    cleanY += 21;
  });

  drawFooter();


  // ============================================
  // PAGINA 6: PRESENTAMOS ZEROBLANQUEO (HI-FI DASHBOARD RENDERING)
  // ============================================
  doc.addPage();
  drawSlideBase(5, 'Presentamos Zeroblanqueo', '05 / La Solución Inteligente');

  // L-Card Solution
  drawBrutalistCard(18, 52, 106, 125, [255, 255, 255]);

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(13);
  doc.text('Soporte Inmediato', 22, 64);

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(55, 55, 55);
  doc.setFontSize(9);
  const solFeatureText = wrapText(doc, 'Zeroblanqueo es la primera plataforma de analítica y conciliación tributaria concebida especialmente para traders de activos digitales en Colombia.\n\nEstandarizamos el historial unificando transacciones sin importar en qué exchange o wallet se originaron, traduciendo registros blockchain caóticos a un anexo contable detallado en pesos (COP) con TRM diaria oficial para que tu contador trabaje con total rapidez y certeza de datos.', 98);
  doc.text(solFeatureText, 22, 73);

  // Soft gray summary values
  doc.setFillColor(rgbGrayPill[0], rgbGrayPill[1], rgbGrayPill[2]);
  doc.roundedRect(22, 138, 98, 30, 2, 2, 'F');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(8);
  doc.text('SOPORTE DE CUMPLIMIENTO:', 26, 144);
  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(70, 70, 70);
  doc.setFontSize(7.5);
  doc.text('• Reportes prellenados directos para el Formulario 210.', 26, 152);
  doc.text('• Trazador integral on-chain con firmas criptográficas de sello.', 26, 160);

  // R-Card: Beautiful simulated browser frame mimicking DashboardMockup.tsx perfectly!
  drawBrutalistCard(132, 52, 146, 125, [30, 26, 6]);

  // Simulated browser frame header
  doc.setFillColor(16, 14, 3);
  doc.roundedRect(132, 52, 146, 10, 3, 3, 'F');
  // Cover lower round corners of the brower top-bar
  doc.rect(132, 58, 146, 4, 'F');
  doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setLineWidth(0.8);
  doc.line(132, 62, 278, 62);

  // Three browser dots (window controls)
  doc.setFillColor(239, 68, 68); doc.circle(138, 57, 1.2, 'F'); // Red
  doc.setFillColor(245, 158, 11); doc.circle(142, 57, 1.2, 'F'); // Orange
  doc.setFillColor(16, 185, 129); doc.circle(146, 57, 1.2, 'F'); // Green

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(209, 189, 84);
  doc.setFontSize(7);
  doc.text('zeroblanqueo_secure_api_v3', 152, 59.5);

  // Status Badge right corner
  doc.setFillColor(37, 32, 9);
  doc.roundedRect(234, 55, 40, 5, 1.5, 1.5, 'F');
  doc.setFillColor(52, 211, 153);
  doc.circle(237.5, 57.5, 0.8, 'F'); // Green pulse
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(245, 219, 75);
  doc.setFontSize(5.5);
  doc.text('DIAN 2026 COMPLIANT', 241, 58.7);

  // Inside layout: 2 Columns
  // Col 1: Simple summary card (w: 52, left side of browser)
  doc.setFillColor(42, 36, 9);
  doc.roundedRect(137, 68, 42, 35, 2, 2, 'F');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(213, 195, 101);
  doc.setFontSize(6.5);
  doc.text('BALANCE CONSOLIDADO', 141, 75);
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(253, 235, 135);
  doc.setFontSize(13);
  doc.text('$42,514.80 USDC', 141, 86);
  // Trend indicator
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(34, 197, 94);
  doc.setFontSize(6.5);
  doc.text('▲ +14.8% este mes', 141, 94);

  // Sub card 2: Motor Inteligente list
  doc.setFillColor(42, 36, 9, 0.4);
  doc.roundedRect(137, 108, 42, 38, 2, 2, 'F');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(253, 235, 135);
  doc.setFontSize(7.5);
  doc.text('Motor Zeroblanqueo', 141, 116);
  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(213, 195, 101);
  doc.setFontSize(6.5);
  doc.text('• Trazabilidad total on-chain', 141, 124);
  doc.text('• Cálculo automático FIFO', 141, 131);
  doc.text('• Sintonizado exógena DIAN', 141, 138);

  // Col 2: Recent Transactions Table (w: 88, right side of browser)
  doc.setFillColor(42, 36, 9, 0.5);
  doc.roundedRect(184, 68, 89, 78, 2.5, 2.5, 'F');
  
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(253, 235, 135);
  doc.setFontSize(8);
  doc.text('Transacciones Importadas Recientes', 189, 76);

  // Inner lines for table
  doc.setDrawColor(77, 64, 14, 0.3);
  doc.setLineWidth(0.4);
  doc.line(184, 80, 273, 80);

  // Dummy rows
  const txs = [
    { type: 'T', asset: 'BTC / USDT', amnt: '+0.045 BTC', stat: 'Verificado', val: '+$420.00' },
    { type: 'S', asset: 'ETH / SOL', amnt: '12.4 SOL', stat: 'Calculado', val: '+$185.00' },
    { type: 'F', asset: 'Binance -> Ledger', amnt: '-0.25 ETH', stat: 'Asociado', val: 'N/A' }
  ];

  let txY = 88;
  txs.forEach(t => {
    // Circle symbol representing type
    doc.setFillColor(16, 14, 3);
    doc.circle(192, txY - 2, 3.2, 'F');
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(253, 235, 135);
    doc.setFontSize(6.5);
    doc.text(t.type, 191.2, txY - 0.7);

    // Asset and Type labeling
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7.5);
    doc.text(t.asset, 198, txY - 2.5);
    doc.setFont('Helvetica', 'Regular');
    doc.setTextColor(175, 158, 78);
    doc.setFontSize(6);
    doc.text(t.type === 'T' ? 'Trade Sincronizado' : t.type === 'S' ? 'Swap Interno' : 'Transferencia Externa', 198, txY + 2);

    // Quantity / Status
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(253, 235, 135);
    doc.setFontSize(7);
    doc.text(t.amnt, 246, txY - 2.5, { align: 'right' });
    doc.setFont('Helvetica', 'Regular');
    doc.setTextColor(52, 211, 153);
    doc.setFontSize(6);
    doc.text('● ' + t.stat, 246, txY + 2, { align: 'right' });

    // PnL Value
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(52, 211, 153);
    doc.setFontSize(7);
    doc.text(t.val, 270, txY - 1, { align: 'right' });

    txY += 15;
  });

  // Footer sync bar of the browser
  doc.setFillColor(54, 46, 11, 0.5);
  doc.roundedRect(137, 152, 136, 18, 1.5, 1.5, 'F');
  doc.setFillColor(253, 235, 135);
  doc.circle(143, 161, 1.2, 'F'); // Rotating pulse
  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(213, 195, 101);
  doc.setFontSize(7.5);
  doc.text('Sincronizando de forma segura 4 wallets más en segundo plano...', 148, 163.5);

  drawFooter();


  // ============================================
  // PAGINA 7: UN MERCADO EN CRECIMIENTO (BENTO GRID + CHART)
  // ============================================
  doc.addPage();
  drawSlideBase(6, 'Un Mercado en Crecimiento', '06 / Tracción de Mercado');

  // L-Card: Colombia context
  drawBrutalistCard(18, 52, 114, 125, [255, 255, 255]);
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(13);
  doc.text('Colombia: Top 20 Adopción Global', 22, 64);

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(50, 50, 50);
  doc.setFontSize(9.5);
  const marketOpportunity = wrapText(doc, 'La adopción de activos digitales y monedas estables en Colombia experimenta una aceleración monumental. El país se posesiona sistemáticamente entre los mayores mercados activos de Sudamérica, procesando millones de transacciones de volumen de forma anual.\n\nEste enorme dinamismo on-chain se estrella directamente contra un muro normativo férreo: la DIAN está endureciendo la fiscalización exógena obligando a la formalización tributaria de dichos saldos representativos, haciendo de la propuesta de Zeroblanqueo un estándar indispensable.', 106);
  doc.text(marketOpportunity, 22, 74);

  // R-Card: Bento Hotspots & Technical Growth Graph!
  drawBrutalistCard(138, 52, 140, 125, [255, 255, 255]);

  // Bento sub card 1: Users stats
  doc.setFillColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.roundedRect(142, 56, 62, 33, 2, 2, 'F');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(11);
  doc.text('+5.5 MILLONES', 145, 66);
  doc.setFont('Helvetica', 'Regular');
  doc.setFontSize(7.5);
  doc.text('De cuentas activas en exchanges.', 145, 73);
  doc.setFont('Helvetica', 'Oblique');
  doc.setFontSize(6.5);
  doc.text('Crecimiento anual del 35%.', 145, 81);

  // Bento sub card 2: Volume stats
  doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.roundedRect(210, 56, 64, 33, 2, 2, 'F');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.setFontSize(11);
  doc.text('$44.200 MILLONES', 213, 66);
  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(240, 240, 240);
  doc.setFontSize(7.5);
  doc.text('De USD procesados al año.', 213, 73);
  doc.setFont('Helvetica', 'Oblique');
  doc.setTextColor(190, 190, 190);
  doc.setFontSize(6.5);
  doc.text('Sujeto a informes exógenos.', 213, 81);

  // Bento sub card 3: Regional Hotspots
  doc.setFillColor(rgbGrayPill[0], rgbGrayPill[1], rgbGrayPill[2]);
  doc.roundedRect(142, 94, 132, 26, 2, 2, 'F');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(8);
  doc.text('SITIOS DE MAYOR ADOPCIÓN (COLOMBIA):', 145, 101);
  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(60, 60, 60);
  doc.setFontSize(7);
  doc.text('Bogotá D.C. (Finanzas & Retail) - 42%   •   Medellín (Nómadas & Tech) - 28%   •   Cali / Remesas - 18%', 145, 110);

  // Bento sub card 4: Stylized Line Chart tracking adoption from 2021 to 2026
  doc.setFillColor(rgbGrayPill[0], rgbGrayPill[1], rgbGrayPill[2]);
  doc.roundedRect(142, 125, 132, 47, 2, 2, 'F');
  
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(8);
  doc.text('Carga Exógena de Cuentas Indexadas (Tendencia)', 146, 132);

  // Draw chart axes
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.4);
  doc.line(152, 163, 266, 163); // X axis
  doc.line(152, 136, 152, 163); // Y axis

  // Draw Y Labels
  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(130, 130, 130);
  doc.setFontSize(5.5);
  doc.text('3M', 146, 142);
  doc.text('1M', 146, 152);
  doc.text('0', 146, 162);

  // Draw trend lines (Vector rendering of data points)
  const chartPoints = [
    { x: 156, y: 161, yr: '21' },
    { x: 176, y: 155, yr: '22' },
    { x: 196, y: 151, yr: '23' },
    { x: 216, y: 146, yr: '24' },
    { x: 236, y: 139, yr: '25' },
    { x: 256, y: 137, yr: '26' }
  ];

  doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setLineWidth(1);
  for (let pi = 0; pi < chartPoints.length - 1; pi++) {
    doc.line(chartPoints[pi].x, chartPoints[pi].y, chartPoints[pi + 1].x, chartPoints[pi + 1].y);
  }

  // Draw nodes & year labels
  chartPoints.forEach(p => {
    doc.setFillColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
    doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setLineWidth(0.6);
    doc.circle(p.x, p.y, 1.2, 'FD');

    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(110, 110, 110);
    doc.setFontSize(6);
    doc.text(p.yr, p.x, 167, { align: 'center' });
  });

  drawFooter();


  // ============================================
  // PAGINA 8: CÓMO TRANSFORMAMOS TUS DATOS (THE COMPILATOR STEP CARDS)
  // ============================================
  doc.addPage();
  drawSlideBase(7, 'Cómo Transformamos tus Datos', '07 / El Compilador Fiscal');

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(12);
  doc.text('Un puente técnico y ágil que decodifica flujos de blockchains y DEXs en cuatro fases:', 18, 48);

  const stepsData = [
    {
      num: '01',
      title: 'EXTRACT',
      label: 'EXTRACCIÓN DIRECTA',
      desc: 'Nuestros conectores sincronizan llaves públicas, archivos de balances de exchanges u operaciones de Stellar Node de modo pasivo y seguro sin comprometer claves privadas.'
    },
    {
      num: '02',
      title: 'NORMALIZE',
      label: 'ESTANDARIZACIÓN',
      desc: 'Clasificamos swaps, tarifas mineras, transfers multi-wallet y aportes de stablecoins cronológicamente, descartando la doble tributación de transacciones intermediadas.'
    },
    {
      num: '03',
      title: 'VALUATE',
      label: 'INDEXACIÓN DE COP',
      desc: 'Calculamos el valor base diario aplicando la TRM oficial de la DIAN el día exacto del suceso, construyendo la serie para deducir el costo base promedio real (PMP).'
    },
    {
      num: '04',
      title: 'CERTIFY',
      label: 'ANEXO DE RENTA',
      desc: 'Generamos reportes contables legibles listos para el Formulario 210, firmados criptográficamente para validar la procedencia legal de tu revalorización cripto.'
    }
  ];

  let stepX = 18;
  stepsData.forEach((s) => {
    drawBrutalistCard(stepX, 54, 58, 122, [255, 255, 255]);

    // Red step tag pill representing active system node
    doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.roundedRect(stepX, 54, 12, 8, 1.5, 1.5, 'F');
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
    doc.setFontSize(7.5);
    doc.text(s.num, stepX + 6, 59.5, { align: 'center' });

    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(90, 90, 90);
    doc.setFontSize(7);
    doc.text(s.label, stepX + 15, 60);

    // Title
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setFontSize(11);
    doc.text(s.title, stepX + 6, 74);

    // Cute divider line
    doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setLineWidth(0.7);
    doc.line(stepX + 6, 78, stepX + 22, 78);

    // Description wrap
    doc.setFont('Helvetica', 'Regular');
    doc.setTextColor(60, 60, 60);
    doc.setFontSize(8.2);
    const wrappedStepDesc = wrapText(doc, s.desc, 46);
    doc.text(wrappedStepDesc, stepX + 6, 86);

    stepX += 66;
  });

  drawFooter();


  // ============================================
  // PAGINA 9: EL VALOR DE LA AUTOMATIZACIÓN (DETAILED HIGH-CONTRAST B2B TABLE)
  // ============================================
  doc.addPage();
  drawSlideBase(8, 'El Valor de la Automatización', '08 / Comparativa de Métodos');

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(11.5);
  doc.text('Anatomía técnica: comparativa de conciliación tradicional frente al método Zeroblanqueo:', 18, 48);

  // Full screen Card containment
  drawBrutalistCard(18, 54, 261, 123, [255, 255, 255]);

  // Headers column
  const startY = 54;
  const colWidths = [50, 105, 106];
  const rowH = 18;

  // Header background block in deep charcoal
  doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.roundedRect(18, startY, 261, 10, 0, 0, 'F');

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8.5);
  doc.text('CRITERIO TÉCNICO', 22, startY + 6.5);
  doc.text('CONCILIACIÓN MANUAL / EXCEL TRADICIONAL', 18 + colWidths[0] + 4, startY + 6.5);
  doc.text('MÉDOTO AUTOMÁTICO DE ZEROBLANQUEO', 18 + colWidths[0] + colWidths[1] + 4, startY + 6.5);

  const rows = [
    {
      criterio: "Tiempo de Carga",
      manual: "Días o semanas tipeando CSVs exógenos. Satura al contador de transacciones complejas.",
      digital: "Segundos. Descarga el ledger unificado en COP con el histórico listo para declarar."
    },
    {
      criterio: "Ahorro de Costos",
      manual: "Exclusión involuntaria de spreads de trading y comisiones gas pagando impuestos de más.",
      digital: "Costeo milimétrico de base imponible deducible de forma exacta, reduciendo el impuesto real."
    },
    {
      criterio: "TRM de Respaldo",
      manual: "Tasa general aproximada de fin de año, rechazada por reguladores exógenos de la DIAN.",
      digital: "Soporte legal con base de datos TRM oficial del Banco de la República diaria por operación."
    },
    {
      criterio: "Cero Error Humano",
      manual: "Extremadamente alto. Pérdida o mala digitación de swaps intermedios que alteran el patrimonio.",
      digital: "Margen de error nulo. Conexión automatizada que firma y concatena las operaciones de red."
    },
    {
      criterio: "Paz Mental Legal",
      manual: "Riesgos de auditoría por patrimonio injustificado y omisión involuntaria ante cruces bancarios.",
      digital: "Blindaje técnico completo de procedencia lícita garantizado ante cualquier requerimiento general."
    }
  ];

  let currentY = startY + 10;
  rows.forEach((row, idx) => {
    // Alternating rows backgrounds
    if (idx % 2 === 0) {
      doc.setFillColor(250, 250, 245);
    } else {
      doc.setFillColor(255, 255, 255);
    }
    doc.rect(18, currentY, 261, rowH, 'F');

    // Solid Divider line
    doc.setDrawColor(215, 215, 210);
    doc.setLineWidth(0.3);
    doc.line(18, currentY + rowH, 279, currentY + rowH);

    // Criterio label
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setFontSize(8.5);
    doc.text(row.criterio, 22, currentY + 11);

    // Manual column text
    doc.setFont('Helvetica', 'Regular');
    doc.setTextColor(80, 80, 80);
    doc.setFontSize(8);
    const wrapManual = wrapText(doc, row.manual, colWidths[1] - 8);
    doc.text(wrapManual, 18 + colWidths[0] + 4, currentY + 6.5);

    // Digital column text in crisp bold green
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(rgbGreenActive[0], rgbGreenActive[1], rgbGreenActive[2]);
    doc.setFontSize(8);
    const wrapDigital = wrapText(doc, row.digital, colWidths[2] - 8);
    doc.text(wrapDigital, 18 + colWidths[0] + colWidths[1] + 4, currentY + 6.5);

    currentY += rowH;
  });

  drawFooter();


  // ============================================
  // PAGINA 10: SEGURIDAD JURÍDICA TOTAL
  // ============================================
  doc.addPage();
  drawSlideBase(9, 'Seguridad Jurídica Total', '09 / Certeza y Blindaje');

  // L-Card: Giant Metric Box with deep brutalist drop contrast
  drawBrutalistCard(18, 52, 118, 125, rgbCharcoal);

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.text('CUMPLIMIENTO COLOMBIA', 24, 66);

  // Big bold "100%"
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.setFontSize(56);
  doc.text('100%', 77, 116, { align: 'center' });

  // Yellow compliance capsule
  doc.setFillColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.roundedRect(26, 131, 102, 11, 2.5, 2.5, 'F');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(8.5);
  doc.text('CONGRUENTE CON LA DIAN', 77, 138.5, { align: 'center' });

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(190, 190, 190);
  doc.setFontSize(7.5);
  doc.text('Anexo estructurado listo para conciliar.', 77, 153, { align: 'center' });
  doc.text('Compatible con auditoría forense bancaria.', 77, 159, { align: 'center' });

  // R-Card: Legal context
  drawBrutalistCard(144, 52, 134, 125, [255, 255, 255]);
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(13);
  doc.text('Tranquilidad Fiscal para el Inversionista', 148, 64);

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(50, 50, 50);
  doc.setFontSize(9.5);
  const legalFidelityText = wrapText(doc, 'La seguridad en ecosistemas de activos digitales no se limita solo a la protección criptográfica de tus llaves o frases semilla, sino al blindaje legal de tus retiros bancarios. Zeroblanqueo trabaja estrechamente con consultores y tributaristas locales para asegurar que las conciliaciones cumplan meticulosamente con las directrices vigentes.\n\nEsto te brinda una capa irrompible de procedencia lícita garantizada para responder pacíficamente ante revisiones exógenas o solicitudes bancarias.', 124);
  doc.text(legalFidelityText, 148, 74);

  // Soft Green checkbox bar
  doc.setFillColor(209, 250, 229);
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(0.5);
  doc.roundedRect(148, 136, 126, 32, 2, 2, 'FD');

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(6, 95, 70);
  doc.setFontSize(8);
  doc.text('✔ DICTAMEN DE CONSISTENCIA DE PROCEDENCIA DE FONDOS', 152, 144);
  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(5, 150, 105);
  doc.setFontSize(7.5);
  doc.text('Soportamos detalladamente cada transición on-chain para evitar', 152, 152);
  doc.text('duplicidades e irregularidades ante reguladores bancarios oficiales.', 152, 159);

  drawFooter();


  // ============================================
  // PAGINA 11: EL AUGE DEL REPORTE DIGITAL (PROGRESS BARS WITH PILLS)
  // ============================================
  doc.addPage();
  drawSlideBase(10, 'El Auge del Reporte Digital', '10 / Tendencias y Fiscalización');

  // L-Card: Quote layout
  drawBrutalistCard(18, 52, 118, 125, [255, 255, 255]);
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(11.5);
  doc.text('La Convergencia de Fuerza Fiscal', 22, 64);

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(55, 55, 55);
  doc.setFontSize(9.5);
  const quotesSlogans = wrapText(doc, 'La digitalización regulatoria global es un camino sin retorno. Iniciativas impulsadas por la OCDE como el CARF (Crypto-Asset Reporting Framework) y el endurecimiento continuo de la directiva de información exógena por parte de la DIAN están eliminando las áreas grises.\n\nEstar debidamente preparados con reportes unificados sólidos garantiza un deudor patrimonial exento de litigios o sanciones sorpresivas de alta gravedad.', 110);
  doc.text(quotesSlogans, 22, 73);

  // Decorative yellow underline quote block
  doc.setFillColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2], 0.15);
  doc.roundedRect(22, 142, 110, 24, 2, 2, 'F');
  doc.setFont('Helvetica', 'Oblique');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(8.5);
  doc.text('"La regularización proactiva genera credibilidad tributaria.', 26, 151);
  doc.text('Zeroblanqueo es el aliado indiscutible en este sendero."', 26, 158);

  // R-Card: Premium progress indicators
  drawBrutalistCard(144, 52, 134, 125, [255, 255, 255]);
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(10.5);
  doc.text('PRESIÓN REGULATORIA Y CRECIMIENTO EN DATOS', 148, 64);

  // Progress Bar 1: Users Latam
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(80, 80, 80);
  doc.setFontSize(8);
  doc.text('1. Adopción de Activos Digitales (Usuarios Latam) ', 148, 77);
  // Capsule
  doc.setFillColor(rgbGrayPill[0], rgbGrayPill[1], rgbGrayPill[2]);
  doc.roundedRect(148, 81, 106, 5, 1.5, 1.5, 'F');
  doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.roundedRect(148, 81, 84, 5, 1.5, 1.5, 'F'); // 80%
  // Pill badge
  doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.roundedRect(258, 79, 16, 7, 1.5, 1.5, 'F');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(6.5);
  doc.text('80%', 266, 84, { align: 'center' });

  // Progress Bar 2: DIAN pressure
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(80, 80, 80);
  doc.setFontSize(8);
  doc.text('2. Fiscalización y Fuerza Exógena de la DIAN', 148, 102);
  // Capsule
  doc.setFillColor(rgbGrayPill[0], rgbGrayPill[1], rgbGrayPill[2]);
  doc.roundedRect(148, 106, 106, 5, 1.5, 1.5, 'F');
  doc.setFillColor(rgbRedWarning[0], rgbRedWarning[1], rgbRedWarning[2]);
  doc.roundedRect(148, 106, 100, 5, 1.5, 1.5, 'F'); // 95%
  // Pill badge
  doc.setFillColor(rgbRedWarning[0], rgbRedWarning[1], rgbRedWarning[2]);
  doc.roundedRect(258, 104, 16, 7, 1.5, 1.5, 'F');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(6.5);
  doc.text('95%', 266, 109, { align: 'center' });

  // Progress Bar 3: Global standards
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(80, 80, 80);
  doc.setFontSize(8);
  doc.text('3. Estándar de Reporte (OCDE) ', 148, 127);
  // Capsule
  doc.setFillColor(rgbGrayPill[0], rgbGrayPill[1], rgbGrayPill[2]);
  doc.roundedRect(148, 131, 106, 5, 1.5, 1.5, 'F');
  doc.setFillColor(rgbGreenActive[0], rgbGreenActive[1], rgbGreenActive[2]);
  doc.roundedRect(148, 131, 74, 5, 1.5, 1.5, 'F'); // 70%
  // Pill badge
  doc.setFillColor(rgbGreenActive[0], rgbGreenActive[1], rgbGreenActive[2]);
  doc.roundedRect(258, 129, 16, 7, 1.5, 1.5, 'F');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(6.5);
  doc.text('70%', 266, 134, { align: 'center' });

  // Status Indicator
  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(100, 100, 100);
  doc.setFontSize(8);
  doc.text('Supervisión activa obligatoria para carteras web3 y rampas fiat a partir de 2026.', 148, 154);

  drawFooter();


  // ============================================
  // PAGINA 12: LA ALTERNATIVA INTELIGENTE (SIMULATOR CARD)
  // ============================================
  doc.addPage();
  drawSlideBase(11, 'La Alternativa Inteligente', '11 / Simulador de Costo');

  // L-Card: The Quote block
  drawBrutalistCard(18, 52, 118, 125, [255, 255, 255]);
  doc.setFont('Helvetica', 'Oblique');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(18);
  doc.text('“', 22, 69);
  
  doc.setFont('Helvetica', 'Bold');
  doc.setFontSize(14);
  const coreVisionMain = wrapText(doc, 'Imagina nunca más perderte entre cientos de transacciones exógenas y Excel caóticos.', 108);
  doc.text(coreVisionMain, 28, 70);

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(100, 100, 90);
  doc.setFontSize(10);
  doc.text('El futuro del ecosistema cripto en Colombia es plenamente legal y simple con Zeroblanqueo.', 28, 120);

  // R-Card: Live interactive Simulator card represented in PDF
  drawBrutalistCard(144, 52, 134, 125, [255, 253, 230]); // Highlight frame card
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(11.5);
  doc.text('Simulador de Costos y Sanción potencial:', 148, 64);

  // Setup inputs labels
  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(70, 70, 70);
  doc.setFontSize(8.5);
  doc.text('• Transacciones Cripto en el año: 300 tx', 148, 76);
  doc.text('• ¿Declaró balances con TRM correcta?: OMITIDAS / PARCIAL', 148, 83);
  doc.text('• Valor Estimado de Activos Omitidos: $80.000.000 COP', 148, 90);

  // Separation line
  doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setLineWidth(0.6);
  doc.line(148, 96, 272, 96);

  // Calculated Block 1: Sanción
  doc.setFillColor(rgbRedWarning[0], rgbRedWarning[1], rgbRedWarning[2]);
  doc.roundedRect(148, 102, 122, 26, 2.5, 2.5, 'F');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.text('SANCIÓN POTENCIAL DE LA DIAN (POR REQUERIMIENTO):', 152, 110);
  doc.setFont('Helvetica', 'Bold');
  doc.setFontSize(14);
  doc.text('$12,800,000 COP', 152, 122);

  // Calculated Block 2: Zero costo
  doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.roundedRect(148, 134, 122, 26, 2.5, 2.5, 'F');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.setFontSize(8);
  doc.text('COSTE DE LICENCIA ANUAL ZEROBLANQUEO:', 152, 142);
  doc.setFont('Helvetica', 'Bold');
  doc.setFontSize(14);
  doc.text('$149,000 COP', 152, 154);

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(110, 110, 110);
  doc.setFontSize(7.5);
  doc.text('Protección garantizada ante contingencias con un ahorro impositivo enorme.', 148, 168);

  drawFooter();


  // ============================================
  // PAGINA 13: ECOSISTEMA DE MONETIZACIÓN (PRICING STRATEGY)
  // ============================================
  doc.addPage();
  drawSlideBase(12, 'Ecosistema de Monetización', '12 / Modelo de Negocio SaaS & API');

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(11.5);
  doc.text('Sostenibilidad multicanal en pesos colombianos para capturar el valor de todo el mercado:', 18, 48);

  const pricingPlans = [
    {
      scope: 'B2C / INDIVIDUAL',
      pillColor: [rgbGrayPill[0], rgbGrayPill[1], rgbGrayPill[2]],
      title: 'Traders & Holders',
      price: '$119.000 COP',
      period: 'Por Reporte Generado',
      bullets: [
        'Admite hasta 5.000 tx en el año',
        'Consolidación multiactivos',
        'Generador de anexo prellenado',
        'Asesoría técnica básica'
      ]
    },
    {
      scope: 'B2B / RECURRENTE',
      pillColor: [224, 242, 254], // Light blue highlight
      title: 'Contadores & Firmas',
      price: '$189.000 COP',
      period: '/mes (Hasta 15 Clientes)',
      bullets: [
        'Panel multi-cliente centralizado',
        'Ingesta rápida de billeteras',
        'Asignación automática de TRM',
        'Ahorro de hasta 95% en tiempos'
      ]
    },
    {
      scope: 'B2B2C / CUSTOM API',
      pillColor: [209, 250, 229], // Light green highlight
      title: 'Exchanges & APIs',
      price: '$50 COP',
      period: 'Por Consulta API / RevShare',
      bullets: [
        'Motor fiscal embedded directo',
        'API de conciliación Stellar nativa',
        'RevShare del 30% con exchanges',
        'Máxima escalabilidad y rapidez'
      ]
    }
  ];

  let planX = 18;
  pricingPlans.forEach((p) => {
    drawBrutalistCard(planX, 54, 78, 122, [255, 255, 255]);

    // Header top pill scope
    doc.setFillColor(p.pillColor[0], p.pillColor[1], p.pillColor[2]);
    doc.roundedRect(planX, 54, 78, 9, 0, 0, 'F');
    doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.line(planX, 63, planX + 78, 63);

    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setFontSize(7.5);
    doc.text(p.scope, planX + 39, 60, { align: 'center' });

    // Plan Title
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setFontSize(11);
    doc.text(p.title, planX + 6, 75);

    // Price tag
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setFontSize(14);
    doc.text(p.price, planX + 6, 88);
    doc.setFont('Helvetica', 'Regular');
    doc.setFontSize(8);
    doc.text(p.period, planX + 6, 93);

    // Short separator line
    doc.setDrawColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
    doc.setLineWidth(1.2);
    doc.line(planX + 6, 97, planX + 36, 97);

    // Plans list
    let listY = 105;
    p.bullets.forEach(b => {
      drawCheckmark(planX + 6, listY - 2, 2);
      doc.setFont('Helvetica', 'Regular');
      doc.setTextColor(60, 60, 60);
      doc.setFontSize(7.5);
      doc.text(b, planX + 11, listY);
      listY += 8;
    });

    planX += 90;
  });

  drawFooter();


  // ============================================
  // PAGINA 14: CONECTANDO STELLAR A LA DIAN (TECHNICAL ARCHITECTURE FLOWCHART)
  // ============================================
  doc.addPage();
  drawSlideBase(13, 'Conectando Stellar a la DIAN', '13 / Integración de Vanguardia');

  // L-Card: Detailed technical specifications of Horizon and Soroban integration
  drawBrutalistCard(18, 52, 118, 125, [255, 255, 255]);
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(13);
  doc.text('Conector de Ledger e Ingesta de Datos', 22, 64);

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(50, 50, 50);
  doc.setFontSize(9.5);
  const stellarTechDetail = wrapText(doc, 'La integración con el ecosistema Stellar permite a Zeroblanqueo auditar on-chain de forma pasiva las monedas estables (USDC / vCOP peso digital) y transacciones inteligentes basadas en Soroban.\n\nLeemos las transferencias del registro Horizon y le asignamos de inmediato la cotización oficial de TRM de pesos, eliminando la pesada y confusa digitación manual y asegurando el soporte idóneo ante el estricto cruce de datos financieros de la DIAN.', 110);
  doc.text(stellarTechDetail, 22, 74);

  // Highlight blue badge
  doc.setFillColor(239, 246, 255);
  doc.setDrawColor(59, 130, 246);
  doc.setLineWidth(0.5);
  doc.roundedRect(22, 142, 110, 24, 2, 2, 'FD');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(29, 78, 216);
  doc.setFontSize(8.5);
  doc.text('✔ TOTAL COMPATIBLE CON STELLAR HORIZON APIS', 26, 149);
  doc.setFont('Helvetica', 'Regular');
  doc.setFontSize(7.5);
  doc.text('Lectura cronológica segura de saldos liquidados en la DEX.', 26, 156);

  // R-Card: Beautiful Architecture flow chart represented graphically like a network schema
  drawBrutalistCard(144, 52, 134, 125, rgbCharcoal);
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.setFontSize(12);
  doc.text('DIAGRAMA DE ARQUITECTURA FISCAL (ETL):', 150, 65);

  // Step box 1 on diagram
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setLineWidth(0.6);
  doc.roundedRect(150, 74, 122, 18, 2, 2, 'FD');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(8);
  doc.text('[1] EVENTOS STELLAR ON-CHAIN (vCOP / USDC / XLM)', 154, 81);
  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(80, 80, 80);
  doc.setFontSize(7);
  doc.text('Horizon API indexa transferencias del ledger Stellar inmutable.', 154, 88);

  // Vertical connect line with anchor port on both sides
  doc.setDrawColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.setLineWidth(1.2);
  doc.line(211, 92, 211, 102);
  // Ports
  doc.setFillColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.circle(211, 92, 1.2, 'F');
  doc.circle(211, 102, 1.2, 'F');

  // Step box 2 on diagram
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(150, 102, 122, 18, 2, 2, 'FD');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(8);
  doc.text('[2] ZEROBLANQUEO COMPILADOR DE COSTO COMPENSADO', 154, 109);
  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(80, 80, 80);
  doc.setFontSize(7);
  doc.text('Unifica spreads, descuenta comisiones de gas y asigna TRM en COP.', 154, 116);

  // Vertical connect line 2
  doc.setDrawColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.line(211, 120, 211, 130);
  doc.circle(211, 120, 1.2, 'F');
  doc.circle(211, 130, 1.2, 'F');

  // Step box 3 on diagram highlighted in emerald green
  doc.setFillColor(209, 250, 229);
  doc.roundedRect(150, 130, 122, 18, 2, 2, 'FD');
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(6, 95, 70);
  doc.setFontSize(8);
  doc.text('[3] EMISIÓN DE ANEXO DE CONTABILIDAD COMPLETADO', 154, 137);
  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(5, 120, 85);
  doc.setFontSize(7);
  doc.text('Formularios DIAN prellenados y cuadre de caja transparente.', 154, 144);

  // Technical note at bottom
  doc.setFont('Helvetica', 'Oblique');
  doc.setTextColor(190, 190, 190);
  doc.setFontSize(7.5);
  doc.text('Auditoría robusta y exenta de contingencia de patrimonio en un clic.', 150, 164);

  drawFooter();


  // ============================================
  // PAGINA 15: TRAZABILIDAD DE SALDOSY COSTOS (VECTOR TIMELINE DISCOVERY SLIDE)
  // ============================================
  doc.addPage();
  drawSlideBase(14, 'Trazabilidad de Saldos y Costos', '14 / Seguimiento de Activos');

  // L-Card: Descriptive textual
  drawBrutalistCard(18, 52, 118, 125, [255, 255, 255]);
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(13);
  doc.text('Evolución de Capital Libre de Errores', 22, 64);

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(50, 50, 50);
  doc.setFontSize(9.5);
  const tracebackDescription = wrapText(doc, '¿Por qué los contadores tradicionales fallan recurrentemente en criptomonedas? Porque cometen el error habitual de computar transferencias e intercambios intermedios (swaps) en billeteras como ventas plenas de patrimonio, duplicando de forma ficticia el impuesto devengable.\n\nZeroblanqueo trata tu portafolio como un puente ininterrumpido: el costo original del activo persiste a lo largo de las transiciones off-chain hasta que se liquide efectivamente la rampa de salida fiat de capital a cuentas bancarias comunes, deduciendo las pérdidas.', 110);
  doc.text(tracebackDescription, 22, 74);

  // R-Card: Vertical flow timeline step-by-step case study
  drawBrutalistCard(144, 52, 134, 125, [255, 255, 255]);
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(10.5);
  doc.text('CASO DE ESTUDIO CONSOLIDADO (SOPORTE LEGAL):', 148, 64);

  // Draw continuous central vertical timeline axis line
  doc.setDrawColor(210, 210, 210);
  doc.setLineWidth(0.8);
  doc.line(154, 76, 154, 150);

  // Chrono steps array
  const timelineSteps = [
    {
      step: '1',
      title: 'Fondeo fiat seguro a monedero',
      desc: 'Ingreso: $3.900.000 COP cambiado a 1.000 USDC Stellar.',
      pnl: 'Costo Base',
      color: rgbCharcoal
    },
    {
      step: '2',
      title: 'Swaps continuos de activos DEX',
      desc: 'Intercambio: XLM con revalorización latente. ($4.20M COP)',
      pnl: 'Intermedio',
      color: rgbCharcoal
    },
    {
      step: '3',
      title: 'Deducción de comisiones operativas',
      desc: 'Deducción total de fees de red ($15.000 COP) de la utilidad.',
      pnl: 'Deducción',
      color: rgbCharcoal
    },
    {
      step: '4',
      title: 'Rampa final a pesos COP liquida',
      desc: 'Utilidad gravada exacta reportada: $285.000 COP sin multas.',
      pnl: 'Éxito',
      color: rgbGreenActive
    }
  ];

  let timelineY = 74;
  timelineSteps.forEach(ts => {
    // Solid step circle node
    doc.setFillColor(ts.color[0], ts.color[1], ts.color[2]);
    doc.circle(154, timelineY, 3, 'F');

    // Number label inside node
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(6.5);
    doc.text(ts.step, 154, timelineY + 1, { align: 'center' });

    // Step Title
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
    doc.setFontSize(8.5);
    doc.text(ts.title, 162, timelineY - 1);

    // Step pill category
    doc.setFillColor(ts.color === rgbGreenActive ? 209 : 243, ts.color === rgbGreenActive ? 250 : 244, ts.color === rgbGreenActive ? 229 : 246);
    doc.roundedRect(242, timelineY - 3.5, 30, 5, 1, 1, 'F');
    doc.setFont('Helvetica', 'Bold');
    doc.setTextColor(ts.color === rgbGreenActive ? 6 : 80, ts.color === rgbGreenActive ? 95 : 80, ts.color === rgbGreenActive ? 70 : 80);
    doc.setFontSize(6);
    doc.text(ts.pnl, 257, timelineY, { align: 'center' });

    // Step Description text
    doc.setFont('Helvetica', 'Regular');
    doc.setTextColor(80, 80, 80);
    doc.setFontSize(7.5);
    doc.text(ts.desc, 162, timelineY + 4);

    timelineY += 25;
  });

  drawFooter();


  // ============================================
  // PAGINA 16: CONTACTO Y CIERRE
  // ============================================
  doc.addPage();
  doc.setFillColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.rect(0, 0, 297, 210, 'F');

  // Monumental Outer border
  doc.setFillColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.roundedRect(12, 12, 273, 186, 6, 6, 'F');

  doc.setFillColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.setDrawColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setLineWidth(2);
  doc.roundedRect(10, 10, 273, 186, 6, 6, 'FD');

  drawBlueprintGrid();

  // Technical Stamps on Cierre
  drawStellarLogoOnPDF(18, 18, 16);
  drawStellarLogoOnPDF(18, 172, 16);
  drawStellarLogoOnPDF(258, 18, 16);
  drawStellarLogoOnPDF(258, 172, 16);

  // Center Presentation Cierre Box card
  drawBrutalistCard(38, 38, 221, 134, [255, 255, 255], 6);

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(40);
  doc.text('Zeroblanqueo', 148.5, 72, { align: 'center' });

  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(13);
  doc.text('Únete hoy a la revolución lícita del ecosistema web3 en Colombia.', 148.5, 87, { align: 'center' });

  // Line separation
  doc.setDrawColor(rgbPrimary[0], rgbPrimary[1], rgbPrimary[2]);
  doc.setLineWidth(1.5);
  doc.line(100, 94, 197, 94);

  // Founders listed
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(10.5);
  doc.text('EQUIPO FUNDADOR:', 148.5, 108, { align: 'center' });

  doc.setFont('Helvetica', 'Regular');
  doc.setTextColor(60, 60, 60);
  doc.setFontSize(9.5);
  doc.text('Ariel R (CEO & Co-founder)   •   Sebas M (CTO & Co-founder)', 148.5, 118, { align: 'center' });
  doc.text('Pedro P (Blockchain Lead)   •   Yeison B (Crypto Operations)   •   Dianna M (Tax & Legal Advisor)', 148.5, 126, { align: 'center' });

  // Contact details box
  doc.setFillColor(243, 244, 246);
  doc.roundedRect(68, 136, 161, 26, 2.5, 2.5, 'F');
  
  doc.setFont('Helvetica', 'Bold');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(9);
  doc.text('¿Deseas agendar un demo técnico de inyección de wallets?', 148.5, 144, { align: 'center' });
  doc.setFont('Helvetica', 'Regular');
  doc.setFontSize(8.5);
  doc.text('Soporte Tributario: tributari@zeroblanqueo.co   •   Apis de red: dev@zeroblanqueo.co', 148.5, 153, { align: 'center' });

  // Legal copyrights
  doc.setFont('Helvetica', 'Oblique');
  doc.setTextColor(rgbCharcoal[0], rgbCharcoal[1], rgbCharcoal[2]);
  doc.setFontSize(8.5);
  doc.text('Zeroblanqueo © 2026 • Bogotá, Colombia', 148.5, 185, { align: 'center' });

  // Output saving the final beautiful presentation
  doc.save('Zeroblanqueo_Pitch_Deck_Oficial.pdf');
};
