// ============================================================
// WareX Mock Data — Hardcoded inventory, users, requests, etc.
// ============================================================

// DEMO ACCOUNTS - Each has unique company, profile, and credentials
export const DEMO_ACCOUNTS = [
  // BUYER ACCOUNT
  {
    id: 'USR-BUYER-001',
    name: 'Rohit Karmakar',
    company: 'Future Techniques Pvt Ltd',
    email: 'rohit@futuretechniques.np',
    phone: '+977-9841234567',
    vatNumber: 'VAT-2081-123456',
    password: '123456',
    code: 'WX-B-001',
    partyCode: 'WX-B-001',
    role: 'member',
    mode: 'buyer',
    plan: 'Pro',
    planCycle: 'monthly',
    planExpiry: '2025-12-31',
    joinedDate: '2024-03-15',
    avatar: 'RP',
    industry: 'Manufacturing',
    address: 'Kathmandu, Nepal',
  },
  // SELLER ACCOUNT
  {
    id: 'USR-SELLER-001',
    name: 'Himal Sharma',
    company: 'Himal Parts & Components',
    email: 'himal@himalparts.np',
    phone: '+977-9847654321',
    vatNumber: 'VAT-2081-654321',
    password: '123456',
    code: 'WX-S-001',
    partyCode: 'WX-S-001',
    role: 'member',
    mode: 'seller',
    plan: 'Pro',
    planCycle: 'annual',
    planExpiry: '2025-12-31',
    joinedDate: '2024-01-10',
    avatar: 'HS',
    industry: 'Industrial Supplies',
    address: 'Bhaktapur, Nepal',
  },
  // REVIEWER / SUPPORT ACCOUNT
  {
    id: 'USR-REVIEWER-001',
    name: 'Sanjay Thapa',
    company: 'WareX Support Team',
    email: 'sanjay@warex.np',
    phone: '+977-9810000001',
    vatNumber: 'VAT-2081-888888',
    password: '123456',
    code: 'WX-REV',
    partyCode: 'WX-REV',
    role: 'reviewer',
    mode: 'reviewer',
    plan: 'Pro',
    planCycle: 'quarterly',
    planExpiry: '2025-12-31',
    joinedDate: '2024-05-20',
    avatar: 'ST',
    industry: 'Platform Operations',
    address: 'Kathmandu, Nepal',
  },
  // ADMIN ACCOUNT - Separate dedicated admin with special credentials
  {
    id: 'USR-ADMIN-001',
    name: 'Admin WareX',
    company: 'WareX Platform',
    email: 'admin@warex.com.np',
    phone: '+977-9810000000',
    username: 'admin@warex.com.np',
    password: 'warex@admin',
    code: 'WX-ADM',
    partyCode: 'WX-ADM',
    role: 'admin',
    mode: 'admin',
    plan: 'Enterprise',
    planCycle: 'annual',
    joinedDate: '2023-01-01',
    avatar: 'WX',
    industry: 'Platform Admin',
    address: 'Kathmandu, Nepal',
  },
];

export const INVENTORY_ITEMS = [
  // SIEMENS - Germany
  { id: 'WX-1001', name: 'Siemens S7-1200 PLC Module', oem: '6ES7214-1AG40-0XB0', make: 'Siemens', manufacturer: 'Siemens Germany', condition: 'Used But In Good Condition', year: 2021, bidPrice: 142000, status: 'LIVE', sellerCode: 'WX-S-001', description: 'S7-1200 CPU 1214C, 14 DI, 10 DO. Fully functional, tested.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2024-11-10', approvedDate: '2024-11-11', imageColor: '#1a3a5c' },
  { id: 'WX-1002', name: 'Siemens Soft Starter 3RW40', oem: '3RW4024-1BB04', make: 'Siemens', manufacturer: 'Siemens Germany', condition: 'Brand New', year: 2023, bidPrice: 78000, status: 'LIVE', sellerCode: 'WX-S-002', description: 'Soft starter 24kW, 45A rated. LED display, network ready.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2024-11-14', approvedDate: '2024-11-14', imageColor: '#2d4a2d' },
  { id: 'WX-1002B', name: 'Siemens CONTACTOR 3RT2015', oem: '3RT2015-1AF01', make: 'Siemens', manufacturer: 'Siemens Germany', condition: 'Brand New', year: 2024, bidPrice: 8500, status: 'LIVE', sellerCode: 'WX-S-002', description: 'Power contactor, 4kW rated, 230V coil.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2024-11-14', approvedDate: '2024-11-14', imageColor: '#1a3a5c' },

  // ABB - Sweden  
  { id: 'WX-1003', name: 'ABB AC Motor 15kW', oem: 'M2BAX160MLA4', make: 'ABB', manufacturer: 'ABB Sweden', condition: 'Used But In Good Condition', year: 2018, bidPrice: 87500, status: 'LIVE', sellerCode: 'WX-S-003', description: '15kW 4-pole motor, IE3 efficiency, rewound and tested.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2024-10-25', approvedDate: '2024-10-26', imageColor: '#3a2d5c' },
  { id: 'WX-1004', name: 'ABB Frequency Drive ACS355', oem: 'ACS355-03E-12A4-4', make: 'ABB', manufacturer: 'ABB Sweden', condition: 'Used But In Good Condition', year: 2020, bidPrice: 156000, status: 'LIVE', sellerCode: 'WX-S-001', description: '12A rated VFD, 400V 3-phase input, IP54 enclosure.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2024-11-01', approvedDate: '2024-11-02', imageColor: '#1a4a6e' },
  { id: 'WX-1004B', name: 'ABB AC Motor 30kW IE3', oem: 'M3BP280SMC-2', make: 'ABB', manufacturer: 'ABB Sweden', condition: 'Brand New', year: 2024, bidPrice: 245000, status: 'LIVE', sellerCode: 'WX-S-003', description: '30kW 2-pole premium efficiency motor, factory fresh.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2024-11-13', approvedDate: '2024-11-13', imageColor: '#1a4a6e' },

  // SKF - Sweden
  { id: 'WX-1005', name: 'SKF Deep Groove Ball Bearing', oem: '6205-2RS1', make: 'SKF', manufacturer: 'SKF Sweden', condition: 'Brand New', year: 2023, bidPrice: 4200, status: 'LIVE', sellerCode: 'WX-S-004', description: 'Double sealed bearing, 25mm bore, high-speed rated.', eta: 'Same Day', availability: 'In Stock', submittedDate: '2024-11-12', approvedDate: '2024-11-13', imageColor: '#6e1a1a' },
  { id: 'WX-1006', name: 'SKF Cylindrical Roller Bearing', oem: 'NU205E-TVP2', make: 'SKF', manufacturer: 'SKF Sweden', condition: 'Used But In Good Condition', year: 2021, bidPrice: 5800, status: 'LIVE', sellerCode: 'WX-S-002', description: 'Single row roller bearing, refurbished condition.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2024-09-20', approvedDate: '2024-09-21', imageColor: '#4a1a6e' },
  { id: 'WX-1006B', name: 'SKF Ball Bearing 6309-2RS1', oem: '6309-2RS1', make: 'SKF', manufacturer: 'SKF Sweden', condition: 'Unused', year: 2023, bidPrice: 6900, status: 'LIVE', sellerCode: 'WX-S-004', description: 'Open box bearing, never used, box only slightly damaged.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2024-11-09', approvedDate: '2024-11-10', imageColor: '#6e1a1a' },

  // FAG (Schaeffler) - Germany
  { id: 'WX-1007', name: 'FAG Tapered Roller Bearing', oem: '32210-A-2RS1-XL', make: 'FAG', manufacturer: 'Schaeffler Germany', condition: 'Brand New', year: 2023, bidPrice: 12500, status: 'LIVE', sellerCode: 'WX-S-005', description: 'Premium tapered roller bearing, preloaded. Precision grade.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2024-11-03', approvedDate: '2024-11-04', imageColor: '#1a6e5c' },
  { id: 'WX-1008', name: 'FAG Angular Ball Bearing', oem: '7210B-ACC', make: 'FAG', manufacturer: 'Schaeffler Germany', condition: 'Used But In Good Condition', year: 2020, bidPrice: 8900, status: 'LIVE', sellerCode: 'WX-S-003', description: 'Angular contact, high precision spindle bearing.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2024-10-10', approvedDate: '2024-10-11', imageColor: '#6e2d1a' },

  // WEG - Brazil
  { id: 'WX-1009', name: 'WEG W22 Electric Motor 7.5kW', oem: 'W22-7.5-HP-4-IE3', make: 'WEG', manufacturer: 'WEG Brazil', condition: 'Brand New', year: 2023, bidPrice: 52000, status: 'LIVE', sellerCode: 'WX-S-001', description: '7.5kW 1450 RPM, IE3 efficiency, premium performance.', eta: 'Same Day', availability: 'In Stock', submittedDate: '2024-11-13', approvedDate: '2024-11-13', imageColor: '#1a5c6e', application: ['Steam'] },
  { id: 'WX-1010', name: 'WEG Cast Iron Motor 30kW', oem: 'WEG-30-HP-1800RPM-TEFC', make: 'WEG', manufacturer: 'WEG Brazil', condition: 'Used But In Good Condition', year: 2019, bidPrice: 185000, status: 'LIVE', sellerCode: 'WX-S-002', description: '30kW motor, TEFC housing, industrial duty rated.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2024-09-15', approvedDate: '2024-09-16', imageColor: '#5c1a3a' },

  // Bosch Rexroth - Germany
  { id: 'WX-1011', name: 'Bosch Rexroth Hydraulic Pump', oem: 'A10VSO28DFR1-31R-PKC62', make: 'Bosch Rexroth', manufacturer: 'Bosch Germany', condition: 'Used But In Good Condition', year: 2020, bidPrice: 124000, status: 'LIVE', sellerCode: 'WX-S-003', description: 'Piston pump, 28cc displacement, tested condition.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2024-10-10', approvedDate: '2024-10-11', imageColor: '#2d5c1a', application: ['Hydraulic', 'Oil'] },
  { id: 'WX-1012', name: 'Bosch Rexroth Proportional Valve', oem: 'NG10-4/3-NG-6-WEH-24VDC', make: 'Bosch Rexroth', manufacturer: 'Bosch Germany', condition: 'Brand New', year: 2023, bidPrice: 89000, status: 'LIVE', sellerCode: 'WX-S-004', description: 'NG10 proportional directional valve, 24VDC solenoid.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2024-11-05', approvedDate: '2024-11-06', imageColor: '#1a3a6e', application: ['Hydraulic'] },

  // Parker - USA
  { id: 'WX-1013', name: 'Parker Hydraulic Cylinder', oem: '2H-250PSI-4B-12', make: 'Parker', manufacturer: 'Parker USA', condition: 'Brand New', year: 2023, bidPrice: 58000, status: 'LIVE', sellerCode: 'WX-S-005', description: '4" bore, 12" stroke, 250 PSI rated. Complete assembly.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2024-11-03', approvedDate: '2024-11-04', imageColor: '#1a6e4a', application: ['Hydraulic'] },
  { id: 'WX-1014', name: 'Parker Hydraulic Filter Element', oem: 'PFC3115-10', make: 'Parker', manufacturer: 'Parker USA', condition: 'Brand New', year: 2023, bidPrice: 3200, status: 'LIVE', sellerCode: 'WX-S-001', description: 'High-flow spin-on cartridge filter, ISO 15/13/10 rated.', eta: 'Same Day', availability: 'In Stock', submittedDate: '2024-11-14', approvedDate: '2024-11-14', imageColor: '#6e4a1a' },

  // Caterpillar - USA
  { id: 'WX-1015', name: 'Caterpillar Excavator Bucket Tooth', oem: 'CAT-AX220', make: 'Caterpillar', manufacturer: 'Caterpillar USA', condition: 'Brand New', year: 2023, bidPrice: 6800, status: 'LIVE', sellerCode: 'WX-S-002', description: 'Heavy-duty excavator tooth, 200 piece box. OEM quality.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2024-09-25', approvedDate: '2024-09-26', imageColor: '#1a1a6e' },
  { id: 'WX-1016', name: 'Caterpillar Engine Oil Filter', oem: '1R0762', make: 'Caterpillar', manufacturer: 'Caterpillar USA', condition: 'Brand New', year: 2023, bidPrice: 2400, status: 'LIVE', sellerCode: 'WX-S-003', description: 'Heavy-duty spin-on oil filter for CAT engines.', eta: 'Same Day', availability: 'In Stock', submittedDate: '2024-11-12', approvedDate: '2024-11-12', imageColor: '#6e1a1a' },

  // Grundfos - Denmark
  { id: 'WX-1017', name: 'Grundfos Centrifugal Pump CR32', oem: 'CR32-2-2FSWSC', make: 'Grundfos', manufacturer: 'Grundfos Denmark', condition: 'Used But In Good Condition', year: 2020, bidPrice: 178000, status: 'LIVE', sellerCode: 'WX-S-004', description: 'Multistage pump, 32m³/h, stainless construction, overhauled.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2024-10-05', approvedDate: '2024-10-07', imageColor: '#1a5c6e', application: ['Water'] },
  { id: 'WX-1018', name: 'Grundfos Submersible Pump 5kW', oem: 'SP5A-20', make: 'Grundfos', manufacturer: 'Grundfos Denmark', condition: 'Brand New', year: 2023, bidPrice: 125000, status: 'LIVE', sellerCode: 'WX-S-005', description: 'Submersible borehole pump, 5kW power, 20m³/h delivery.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2024-11-09', approvedDate: '2024-11-10', imageColor: '#2d1a5c', application: ['Water'] },

  // KSB - Germany
  { id: 'WX-1019', name: 'KSB Etanorm Pump 65', oem: 'ETANORM65-160-1.1/4', make: 'KSB', manufacturer: 'KSB Germany', condition: 'Brand New', year: 2023, bidPrice: 134000, status: 'LIVE', sellerCode: 'WX-S-001', description: 'Etanorm single-stage centrifugal pump, DN65 inlet, fresh stock.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2024-11-14', approvedDate: '2024-11-14', imageColor: '#6e4a1a', application: ['Water'] },
  { id: 'WX-1020', name: 'KSB Submersible Wastewater Pump', oem: 'AMA-DRAINER505TE', make: 'KSB', manufacturer: 'KSB Germany', condition: 'Used But In Good Condition', year: 2020, bidPrice: 45000, status: 'LIVE', sellerCode: 'WX-S-002', description: 'Submersible wastewater pump, reconditioned, tested.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2024-10-20', approvedDate: '2024-10-22', imageColor: '#2d5c1a', application: ['Water'] },

  // SEW-Eurodrive - Germany
  { id: 'WX-1021', name: 'SEW-Eurodrive Gearbox R57', oem: 'R57DT90L4', make: 'SEW-Eurodrive', manufacturer: 'SEW Germany', condition: 'Used But In Good Condition', year: 2017, bidPrice: 95000, status: 'LIVE', sellerCode: 'WX-S-003', description: 'Helical gearbox, 27.64:1 ratio, fully reconditioned.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2024-10-20', approvedDate: '2024-10-22', imageColor: '#5c1a3a' },
  { id: 'WX-1022', name: 'SEW-Eurodrive Motor/Gearbox Unit', oem: 'MOTOX-3-1.1/2-4', make: 'SEW-Eurodrive', manufacturer: 'SEW Germany', condition: 'Used But In Good Condition', year: 2019, bidPrice: 165000, status: 'LIVE', sellerCode: 'WX-S-004', description: '1.1kW motor + gearbox, 4-pole, ready to install.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2024-09-10', approvedDate: '2024-09-11', imageColor: '#1a3a6e' },

  // Omron - Japan
  { id: 'WX-1023', name: 'Omron Proximity Sensor E2B', oem: 'E2B-M18KS08-WP-C1', make: 'Omron', manufacturer: 'Omron Japan', condition: 'Brand New', year: 2024, bidPrice: 3800, status: 'LIVE', sellerCode: 'WX-S-005', description: 'M18 inductive sensor, 8mm range, PNP output, IP67 rated.', eta: 'Same Day', availability: 'In Stock', submittedDate: '2024-11-13', approvedDate: '2024-11-13', imageColor: '#1a6e5c', application: ['Pneumatic'] },
  { id: 'WX-1024', name: 'Omron Limit Switch D4B', oem: 'D4B-1131N', make: 'Omron', manufacturer: 'Omron Japan', condition: 'Brand New', year: 2023, bidPrice: 2100, status: 'LIVE', sellerCode: 'WX-S-001', description: 'Heavy-duty limit switch, roller-type, SPDT contact.', eta: 'Same Day', availability: 'In Stock', submittedDate: '2024-11-14', approvedDate: '2024-11-14', imageColor: '#6e1a4a' },

  // SICK - Germany
  { id: 'WX-1025', name: 'SICK Safety Light Curtain C4000', oem: 'C40E-0903AA010', make: 'SICK', manufacturer: 'SICK Germany', condition: 'Used But In Good Condition', year: 2021, bidPrice: 42000, status: 'LIVE', sellerCode: 'WX-S-002', description: 'Safety light curtain, 900mm range, 30mm resolution, Type 4.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2024-11-12', approvedDate: '2024-11-13', imageColor: '#2d1a5c' },
  { id: 'WX-1026', name: 'SICK Laser Distance Sensor TIM781', oem: 'TIM781S-2050001', make: 'SICK', manufacturer: 'SICK Germany', condition: 'Brand New', year: 2023, bidPrice: 98000, status: 'LIVE', sellerCode: 'WX-S-003', description: '2D LiDAR scanner, 25m range, Ethernet interface, mounting bracket.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2024-11-05', approvedDate: '2024-11-06', imageColor: '#1a5c6e' },

  // Pepperl+Fuchs - Germany
  { id: 'WX-1027', name: 'Pepperl+Fuchs Ultrasonic Sensor', oem: 'UB500-18GM75-E5-V1', make: 'Pepperl+Fuchs', manufacturer: 'Pepperl+Fuchs Germany', condition: 'Used But In Good Condition', year: 2020, bidPrice: 18500, status: 'LIVE', sellerCode: 'WX-S-004', description: 'Ultrasonic distance sensor, 500mm range, 4-20mA output, calibrated.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2024-10-25', approvedDate: '2024-10-27', imageColor: '#4a1a6e' },
  { id: 'WX-1028', name: 'Pepperl+Fuchs Inductive Sensor NBN', oem: 'NBN-APPO-0J', make: 'Pepperl+Fuchs', manufacturer: 'Pepperl+Fuchs Germany', condition: 'Brand New', year: 2023, bidPrice: 4200, status: 'LIVE', sellerCode: 'WX-S-005', description: 'M12 connector, 4mm range, IP67 sealed, 2-wire connection.', eta: 'Same Day', availability: 'In Stock', submittedDate: '2024-11-14', approvedDate: '2024-11-14', imageColor: '#6e1a1a' },

  // Additional items for better variety
  { id: 'WX-1029', name: 'Schneider Electric ALTIVAR Drive', oem: 'ATV340U30N4E', make: 'Schneider', manufacturer: 'Schneider France', condition: 'Brand New', year: 2024, bidPrice: 76500, status: 'LIVE', sellerCode: 'WX-S-001', description: '30kW variable frequency drive, compact design, ethernet ready.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2024-11-14', approvedDate: '2024-11-14', imageColor: '#1a3a5c', application: ['Compressed Air', 'Pneumatic'] },
  { id: 'WX-1030', name: 'Atlas Copco Air Compressor Pump', oem: 'ACO1930-1.5', make: 'Atlas Copco', manufacturer: 'Atlas Copco Sweden', condition: 'Used But In Good Condition', year: 2019, bidPrice: 285000, status: 'LIVE', sellerCode: 'WX-S-002', description: 'Screw pump unit, 1.5m³/min, fully serviced, low hours.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2024-10-30', approvedDate: '2024-11-01', imageColor: '#2d5c1a', application: ['Compressed Air'] },
  { id: 'WX-1031', name: 'Danfoss Hydraulic Motor', oem: 'OMSS-200-CCW', make: 'Danfoss', manufacturer: 'Danfoss Denmark', condition: 'Used But In Good Condition', year: 2021, bidPrice: 67500, status: 'LIVE', sellerCode: 'WX-S-003', description: 'Bent axis motor, 200cc displacement, tested and ready.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2024-11-08', approvedDate: '2024-11-09', imageColor: '#4a1a6e', application: ['Hydraulic'] },
  { id: 'WX-1032', name: 'Eaton Vickers Directional Valve', oem: '4/3-CETOP-NG10-24VDC', make: 'Eaton Vickers', manufacturer: 'Eaton USA', condition: 'Brand New', year: 2023, bidPrice: 52000, status: 'LIVE', sellerCode: 'WX-S-004', description: 'CETOP manifold mounted, manual/solenoid operation.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2024-11-13', approvedDate: '2024-11-13', imageColor: '#1a6e4a' },
  { id: 'WX-1033', name: 'Rexnord Timing Belt Drive', oem: 'RXN-T10-500-50', make: 'Rexnord', manufacturer: 'Rexnord USA', condition: 'Unused', year: 2023, bidPrice: 18900, status: 'LIVE', sellerCode: 'WX-S-005', description: 'Double-sided timing belt pulley system, new in opened box.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2024-11-11', approvedDate: '2024-11-12', imageColor: '#5c1a3a' },

  { id: 'WX-2001', name: 'Thermax Shell & Tube Heat Exchanger 150kW', oem: 'THX-HE-150-SS316', make: 'Thermax', manufacturer: 'Thermax India', condition: 'Brand New', year: 2024, bidPrice: 485000, status: 'LIVE', sellerCode: 'WX-S-002', application: ['Steam', 'Thermic Fluid'], description: 'Shell & tube heat exchanger 150kW, SS316 construction, TEMA standard, pressure tested.', eta: '7+ Days', availability: 'Available on Order', submittedDate: '2025-01-10', approvedDate: '2025-01-11', imageColor: '#1a3a5c', category: 'Heat Exchangers' },
  { id: 'WX-2002', name: 'Alfa Laval Plate Heat Exchanger M6-FG', oem: 'M6-FG-40H-316', make: 'Alfa Laval', manufacturer: 'Alfa Laval Sweden', condition: 'Used But In Good Condition', year: 2021, bidPrice: 325000, status: 'LIVE', sellerCode: 'WX-S-003', application: ['Steam', 'Water'], description: 'Plate heat exchanger M6 series, 40 plates, SS316 gaskets, inspected and cleaned.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2025-01-08', approvedDate: '2025-01-09', imageColor: '#2d4a2d', category: 'Heat Exchangers' },
  { id: 'WX-2003', name: 'Grundfos CR10-12 Multistage Pump', oem: 'CR10-12-A-FJ-A-E', make: 'Grundfos', manufacturer: 'Grundfos Denmark', condition: 'Brand New', year: 2024, bidPrice: 210000, status: 'LIVE', sellerCode: 'WX-S-001', application: ['Water'], description: 'Vertical multistage centrifugal pump, 10 m³/h, 12 stages, SS impellers, IE3 motor.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2025-01-12', approvedDate: '2025-01-12', imageColor: '#1a5c6e', category: 'Pumps' },
  { id: 'WX-2004', name: 'Kirloskar Star-2 Centrifugal Pump 15HP', oem: 'STAR-2-15HP-4P-3PH', make: 'Kirloskar', manufacturer: 'Kirloskar India', condition: 'Brand New', year: 2024, bidPrice: 89000, status: 'LIVE', sellerCode: 'WX-S-004', application: ['Water'], description: 'Single stage centrifugal pump 15HP, CI body, bronze impeller, gland packed.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2025-01-14', approvedDate: '2025-01-14', imageColor: '#3a2d5c', category: 'Pumps' },
  { id: 'WX-2005', name: 'Atlas Copco GA37 Screw Compressor 37kW', oem: 'GA37-13P-TM-FF-400V', make: 'Atlas Copco', manufacturer: 'Atlas Copco Sweden', condition: 'Used But In Good Condition', year: 2019, bidPrice: 1850000, status: 'LIVE', sellerCode: 'WX-S-005', application: ['Compressed Air'], description: 'Rotary screw air compressor 37kW, 13 bar, full-feature with dryer, 3200 hrs only.', eta: '7+ Days', availability: 'In Stock', submittedDate: '2024-12-20', approvedDate: '2024-12-21', imageColor: '#2d5c1a', category: 'Air Compressors' },
  { id: 'WX-2006', name: 'Ingersoll Rand R37i Rotary Screw Compressor', oem: 'R37i-200-3P-460V', make: 'Ingersoll Rand', manufacturer: 'Ingersoll Rand USA', condition: 'Brand New', year: 2024, bidPrice: 2250000, status: 'LIVE', sellerCode: 'WX-S-001', application: ['Compressed Air'], description: 'R-Series rotary screw compressor 37kW, integrated dryer, Intellisys controller.', eta: '7+ Days', availability: 'Available on Order', submittedDate: '2025-01-05', approvedDate: '2025-01-06', imageColor: '#1a3a5c', category: 'Air Compressors' },
  { id: 'WX-2007', name: 'Elgi EN11 Screw Compressor 11kW', oem: 'EN11-100-3PH-50Hz', make: 'Elgi', manufacturer: 'Elgi India', condition: 'Brand New', year: 2024, bidPrice: 420000, status: 'LIVE', sellerCode: 'WX-S-002', application: ['Compressed Air'], description: 'Energy efficient screw compressor, direct drive, 1.2 m³/min at 10 bar, low noise.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2025-01-11', approvedDate: '2025-01-11', imageColor: '#5c1a3a', category: 'Air Compressors' },
  { id: 'WX-2008', name: 'Chicago Pneumatics CP20 Refrigerated Air Dryer', oem: 'CP-AD-20-230V-50Hz', make: 'Chicago Pneumatics', manufacturer: 'CP USA', condition: 'Brand New', year: 2024, bidPrice: 95000, status: 'LIVE', sellerCode: 'WX-S-003', application: ['Compressed Air'], description: 'Refrigerated air dryer 20 m³/min capacity, dewpoint +3°C, auto drain, R134a refrigerant.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2025-01-09', approvedDate: '2025-01-10', imageColor: '#1a6e4a', category: 'Air Dryers' },
  { id: 'WX-2009', name: 'Thermax D-Type Package Boiler 2TPH', oem: 'PKG-D2TPH-NG-8.5K', make: 'Thermax', manufacturer: 'Thermax India', condition: 'Used But In Good Condition', year: 2018, bidPrice: 3200000, status: 'LIVE', sellerCode: 'WX-S-004', application: ['Steam'], description: 'D-Type package boiler 2 tons/hr, NG fired, 8.5 kg/cm² pressure, IBR certified, recently inspected.', eta: '7+ Days', availability: 'In Stock', submittedDate: '2024-12-15', approvedDate: '2024-12-17', imageColor: '#6e1a1a', category: 'Boilers' },
  { id: 'WX-2010', name: 'Endress+Hauser Promag 10H Electromagnetic Flowmeter', oem: '10H25-AB0A1AA0AAAA', make: 'Endress+Hauser', manufacturer: 'Endress+Hauser Germany', condition: 'Brand New', year: 2024, bidPrice: 145000, status: 'LIVE', sellerCode: 'WX-S-005', application: ['Flow Measurement', 'Water'], description: 'Electromagnetic flowmeter DN25, 4-20mA output, Modbus RTU, SS304 electrodes, IP67.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2025-01-13', approvedDate: '2025-01-13', imageColor: '#1a3a5c', category: 'Instrumentation' },
  { id: 'WX-2011', name: 'Rosemount 3051 Pressure Transmitter', oem: '3051CD3A22A1BB4M5', make: 'Rosemount/Emerson', manufacturer: 'Emerson USA', condition: 'Unused', year: 2023, bidPrice: 78000, status: 'LIVE', sellerCode: 'WX-S-001', application: ['Pressure Measurement'], description: 'Rosemount 3051CD differential pressure transmitter, HART 7, 0-100 inH2O range, SS diaphragm.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2025-01-02', approvedDate: '2025-01-03', imageColor: '#2d4a2d', category: 'Instrumentation' },
  { id: 'WX-2012', name: 'Honeywell ST800 Smart Pressure Transmitter', oem: 'STD830-E1H-00000-GD', make: 'Honeywell', manufacturer: 'Honeywell USA', condition: 'Brand New', year: 2024, bidPrice: 92000, status: 'LIVE', sellerCode: 'WX-S-002', application: ['Pressure Measurement', 'Steam'], description: 'SmartLine pressure transmitter, 0-600 psig, 4-20mA HART, LCD display, SS wetted parts.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2025-01-07', approvedDate: '2025-01-08', imageColor: '#4a1a6e', category: 'Instrumentation' },
  { id: 'WX-2013', name: 'Forbes Marshall FM-DP11 Steam Trap', oem: 'FM-DP11-3/4-BSP-15K', make: 'Forbes Marshall', manufacturer: 'Forbes Marshall India', condition: 'Brand New', year: 2024, bidPrice: 18500, status: 'LIVE', sellerCode: 'WX-S-003', application: ['Steam'], description: 'Disc piston steam trap 3/4" BSP, 15 kg/cm², SS body, max 200°C, horizontal/vertical installation.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2025-01-14', approvedDate: '2025-01-14', imageColor: '#1a6e5c', category: 'Steam Fittings' },
  { id: 'WX-2014', name: 'Uniklinger Ball Float Steam Trap DN25', oem: 'UKLBF-25-16K-SS', make: 'Uniklinger', manufacturer: 'Uniklinger India', condition: 'Brand New', year: 2024, bidPrice: 12800, status: 'LIVE', sellerCode: 'WX-S-004', application: ['Steam'], description: 'Ball float thermostatic steam trap DN25, 16 kg/cm², stainless steel internals, IBR approved.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2025-01-12', approvedDate: '2025-01-12', imageColor: '#6e4a1a', category: 'Steam Fittings' },
  { id: 'WX-2015', name: 'Zoloto Butterfly Valve 100mm PN16', oem: '1072B-100-PN16-CI', make: 'Zoloto', manufacturer: 'Zoloto India', condition: 'Brand New', year: 2024, bidPrice: 8500, status: 'LIVE', sellerCode: 'WX-S-005', application: ['Water', 'Oil'], description: 'Double flanged butterfly valve DN100 PN16, CI body, SS disc, EPDM seat, hand lever operated.', eta: 'Same Day', availability: 'In Stock', submittedDate: '2025-01-14', approvedDate: '2025-01-14', imageColor: '#1a3a5c', category: 'Valves' },
  { id: 'WX-2016', name: 'KSB ISORIA Butterfly Valve DN150 PN16', oem: 'ISORIA25-150-PN16-GGG', make: 'KSB', manufacturer: 'KSB Germany', condition: 'Brand New', year: 2024, bidPrice: 34000, status: 'LIVE', sellerCode: 'WX-S-001', application: ['Water'], description: 'Concentric butterfly valve DN150 PN16, GGG40 body, SS316 disc, NBR liner, wafer type.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2025-01-10', approvedDate: '2025-01-10', imageColor: '#2d5c1a', category: 'Valves' },
  { id: 'WX-2017', name: 'Ion Exchange INDION 850 Ion Exchange Resin 25L', oem: 'INDION-850-SB-25L', make: 'Ion Exchange', manufacturer: 'Ion Exchange India', condition: 'Brand New', year: 2024, bidPrice: 15000, status: 'LIVE', sellerCode: 'WX-S-002', application: ['Water'], description: 'Strong base anion exchange resin, Type II, gel type, 25L drum, DM plant application.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2025-01-13', approvedDate: '2025-01-13', imageColor: '#5c1a3a', category: 'Water Treatment Plant' },
  { id: 'WX-2018', name: 'Wilo Stratos PICO Circulator Pump 25/0.5-8', oem: '2089366-PICO-25-0.5-8', make: 'Wilo', manufacturer: 'Wilo Germany', condition: 'Brand New', year: 2024, bidPrice: 52000, status: 'LIVE', sellerCode: 'WX-S-003', application: ['Water', 'Thermic Fluid'], description: 'High efficiency EC motor circulator, DN25, 0.5-8m head, auto-adapt mode, energy class A.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2025-01-08', approvedDate: '2025-01-09', imageColor: '#1a6e4a', category: 'Pumps' },
  { id: 'WX-2019', name: 'ABB ACS880 Variable Frequency Drive 75kW', oem: 'ACS880-01-145A-3+B056', make: 'ABB', manufacturer: 'ABB Sweden', condition: 'Brand New', year: 2024, bidPrice: 485000, status: 'LIVE', sellerCode: 'WX-S-004', application: ['Compressed Air', 'Water'], description: 'ACS880 industrial drive 75kW 400V, IP21, built-in EMC filter, STO safety function, Fieldbus.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2025-01-06', approvedDate: '2025-01-07', imageColor: '#1a4a6e', category: 'VFD' },
  { id: 'WX-2020', name: 'Siemens SINAMICS G120 VFD 22kW', oem: '6SL3224-0BE32-2UA0-G120', make: 'Siemens', manufacturer: 'Siemens Germany', condition: 'Used But In Good Condition', year: 2020, bidPrice: 165000, status: 'LIVE', sellerCode: 'WX-S-005', application: ['Water', 'Compressed Air'], description: 'SINAMICS G120 PM240-2 power module 22kW, Control Unit CU250S-2, PROFINET, tested.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2024-12-28', approvedDate: '2024-12-29', imageColor: '#1a3a5c', category: 'VFD' },
  { id: 'WX-2021', name: 'Hitachi J300 VFD 5.5kW', oem: 'J300-055LFF-50Hz', make: 'Hitachi', manufacturer: 'Hitachi Japan', condition: 'Brand New', year: 2024, bidPrice: 42000, status: 'LIVE', sellerCode: 'WX-S-001', application: ['Compressed Air'], description: 'Hitachi J300 general purpose inverter 5.5kW 400V 3-phase, PID control, Modbus RTU.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2025-01-14', approvedDate: '2025-01-14', imageColor: '#3a2d5c', category: 'VFD' },
  { id: 'WX-2022', name: 'Siemens 3VL MCCB 400A 3-Pole', oem: '3VL5740-2DC36-0AA0-3P', make: 'Siemens', manufacturer: 'Siemens Germany', condition: 'Brand New', year: 2024, bidPrice: 28000, status: 'LIVE', sellerCode: 'WX-S-002', application: ['Compressed Air'], description: '3VL moulded case circuit breaker 400A 3-pole, TMD trip unit, 55kA breaking capacity.', eta: '24 Hours', availability: 'In Stock', submittedDate: '2025-01-11', approvedDate: '2025-01-11', imageColor: '#1a3a5c', category: 'Switch Gears' },
  { id: 'WX-2023', name: 'ABB SACE Emax2 ACB 1600A', oem: 'E2B-1600-PR123/P-LSI-W-MP', make: 'ABB', manufacturer: 'ABB Sweden', condition: 'Used But In Good Condition', year: 2019, bidPrice: 185000, status: 'LIVE', sellerCode: 'WX-S-003', application: ['Compressed Air'], description: 'Air circuit breaker 1600A 3-pole, PR123/P release, withdrawable type, 65kA, tested.', eta: '7+ Days', availability: 'In Stock', submittedDate: '2024-12-10', approvedDate: '2024-12-11', imageColor: '#1a4a6e', category: 'Switch Gears' },
  { id: 'WX-2024', name: 'Kelvion NH Dry Cooler 100kW', oem: 'NHDC-100-4R-2F-3600', make: 'Kelvion', manufacturer: 'Kelvion Germany', condition: 'Brand New', year: 2024, bidPrice: 420000, status: 'LIVE', sellerCode: 'WX-S-004', application: ['Thermic Fluid', 'Water'], description: 'Dry air cooler 100kW, 4 rows, 2 fans 1.8kW each, SS316 headers, MCHE coil, IP54 motors.', eta: '7+ Days', availability: 'Available on Order', submittedDate: '2025-01-04', approvedDate: '2025-01-05', imageColor: '#1a5c6e', category: 'Heat Exchangers' },
  { id: 'WX-2025', name: 'Tyco BFII Fire Safe Butterfly Valve 6"', oem: 'BFII-6-150-WCBF-FS', make: 'Tyco', manufacturer: 'Tyco USA', condition: 'Brand New', year: 2024, bidPrice: 24500, status: 'LIVE', sellerCode: 'WX-S-005', application: ['Oil', 'Water'], description: 'Fire safe certified butterfly valve 6" ANSI 150, WCB body, SS316 disc, graphite seat.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2025-01-09', approvedDate: '2025-01-10', imageColor: '#6e1a1a', category: 'Valves' },
  { id: 'WX-2026', name: 'Parker P1 Hydraulic Power Unit 15kW', oem: 'P1-15KW-40L-350B-3PH', make: 'Parker', manufacturer: 'Parker USA', condition: 'Brand New', year: 2024, bidPrice: 340000, status: 'LIVE', sellerCode: 'WX-S-001', application: ['Hydraulic'], description: 'Hydraulic power unit 15kW, 40L tank, 350 bar max, gear pump, pressure & flow control valve.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2025-01-07', approvedDate: '2025-01-08', imageColor: '#1a6e4a', category: 'Spares' },
  { id: 'WX-2027', name: 'Flowserve IDURCO Pump Mark 3', oem: 'MK3-2K3X2-10-C-SS316', make: 'Flowserve', manufacturer: 'Flowserve USA', condition: 'Used But In Good Condition', year: 2018, bidPrice: 290000, status: 'LIVE', sellerCode: 'WX-S-002', application: ['Oil', 'Chemicals'], description: 'ANSI chemical process pump Mark 3, 2x3-10, SS316 construction, mechanical seal, overhauled.', eta: '7+ Days', availability: 'In Stock', submittedDate: '2024-11-25', approvedDate: '2024-11-26', imageColor: '#4a1a6e', category: 'Pumps' },
  { id: 'WX-2028', name: 'Armstrong 4380 Float & Thermostatic Steam Trap 3/4"', oem: '4380-3/4-150-SS', make: 'Armstrong', manufacturer: 'Armstrong Canada', condition: 'Brand New', year: 2024, bidPrice: 9800, status: 'LIVE', sellerCode: 'WX-S-003', application: ['Steam'], description: 'F&T steam trap 3/4" 150 psi, SS internal, stainless steel strainer screen, vertical/horizontal install.', eta: 'Same Day', availability: 'In Stock', submittedDate: '2025-01-14', approvedDate: '2025-01-14', imageColor: '#1a5c6e', category: 'Steam Fittings' },
  { id: 'WX-2029', name: 'GEA Ecoflex PHE Plate Pack T20-BFG', oem: 'T20BFG60H-316-EPDM', make: 'GEA', manufacturer: 'GEA Germany', condition: 'Unused', year: 2022, bidPrice: 195000, status: 'LIVE', sellerCode: 'WX-S-004', application: ['Thermic Fluid', 'Water'], description: 'Plate pack 60 plates T20-BFG, SS316, EPDM gaskets, never installed, original packaging.', eta: '3–5 Days', availability: 'In Stock', submittedDate: '2024-12-18', approvedDate: '2024-12-19', imageColor: '#2d1a5c', category: 'Heat Exchangers' },
  { id: 'WX-2030', name: 'Baumer EX120 Temperature Transmitter', oem: 'EX120-F100.C10A5.TER', make: 'Baumer', manufacturer: 'Baumer Germany', condition: 'Brand New', year: 2024, bidPrice: 32000, status: 'LIVE', sellerCode: 'WX-S-005', application: ['Temperature Measurement', 'Steam'], description: 'Temperature transmitter Pt100, 4-20mA, -50 to +400°C, head-mount, SS316 thermowell.', eta: '48 Hours', availability: 'In Stock', submittedDate: '2025-01-13', approvedDate: '2025-01-13', imageColor: '#5c1a3a', category: 'Instrumentation' },
];

export const SELLER_LISTINGS = INVENTORY_ITEMS.filter(i => i.sellerCode === 'WX-S-001');

export const BUYER_REQUESTS = [
  {
    id: 'REQ-2201',
    buyerCode: 'WX-B-001',
    description: 'Need SKF 6205 bearing or equivalent for cement mill motor. Quantity: 4 units.',
    urgency: 'Urgent',
    status: 'Quote Sent',
    preferredEta: '24 Hours',
    date: '2024-11-14',
    matchedItem: 'WX-1001',
    quoteValue: 18200,
  },
  {
    id: 'REQ-2202',
    buyerCode: 'WX-B-001',
    description: 'Siemens PLC S7-1200 series CPU module. Must be genuine. Qty: 1.',
    urgency: 'High',
    status: 'Matched',
    preferredEta: '48 Hours',
    date: '2024-11-12',
    matchedItem: 'WX-1004',
    quoteValue: null,
  },
  {
    id: 'REQ-2203',
    buyerCode: 'WX-B-001',
    description: 'Looking for ABB or WEG electric motor 15kW 4-pole IE3 class.',
    urgency: 'Normal',
    status: 'Pending',
    preferredEta: '3–5 Days',
    date: '2024-11-10',
    matchedItem: null,
    quoteValue: null,
  },
  {
    id: 'REQ-2204',
    buyerCode: 'WX-B-001',
    description: 'Grundfos or equivalent centrifugal pump 30-40 m³/h capacity.',
    urgency: 'High',
    status: 'Accepted',
    preferredEta: '3–5 Days',
    date: '2024-11-05',
    matchedItem: 'WX-1008',
    quoteValue: 192000,
  },
  {
    id: 'REQ-2205',
    buyerCode: 'WX-B-001',
    description: 'Omron proximity sensors M18, PNP type. Need 10 units for conveyor automation.',
    urgency: 'Normal',
    status: 'Pending',
    preferredEta: '24 Hours',
    date: '2024-11-13',
    matchedItem: null,
    quoteValue: null,
  },
];

export const ALL_BUYER_REQUESTS = [
  ...BUYER_REQUESTS,
  {
    id: 'REQ-2210',
    buyerCode: 'WX-B-003',
    description: 'FAG cylindrical roller bearing NU205 for textile mill main shaft.',
    urgency: 'High',
    status: 'Pending',
    preferredEta: '48 Hours',
    date: '2024-11-14',
    matchedItem: null,
    quoteValue: null,
  },
  {
    id: 'REQ-2211',
    buyerCode: 'WX-B-007',
    description: 'Allen Bradley CompactLogix PLC L33 series. Any condition acceptable.',
    urgency: 'Urgent',
    status: 'Quote Sent',
    preferredEta: '24 Hours',
    date: '2024-11-13',
    matchedItem: 'WX-1005',
    quoteValue: 245000,
  },
  {
    id: 'REQ-2212',
    buyerCode: 'WX-B-012',
    description: 'Parker hydraulic cylinder 4" bore 12" stroke series 2H.',
    urgency: 'Normal',
    status: 'Matched',
    preferredEta: '3–5 Days',
    date: '2024-11-11',
    matchedItem: 'WX-1012',
    quoteValue: null,
  },
  {
    id: 'REQ-2213',
    buyerCode: 'WX-B-019',
    description: 'SEW-Eurodrive gearbox ratio 28:1 or nearest, output shaft 52 RPM.',
    urgency: 'High',
    status: 'Pending',
    preferredEta: '3–5 Days',
    date: '2024-11-09',
    matchedItem: null,
    quoteValue: null,
  },
];

export const ALL_MEMBERS = [
  { id: 'USR-001', code: 'WX-B-001', initials: 'RS', email: 'r****@****.com', role: 'Buyer', plan: 'Pro', status: 'Active', joinedDate: '2024-03-15' },
  { id: 'USR-002', code: 'WX-S-001', initials: 'AT', email: 'a****@****.com', role: 'Seller', plan: 'Pro', status: 'Active', joinedDate: '2024-01-10' },
  { id: 'USR-003', code: 'WX-B-003', initials: 'PM', email: 'p****@****.com', role: 'Buyer', plan: 'Basic', status: 'Active', joinedDate: '2024-04-22' },
  { id: 'USR-004', code: 'WX-S-002', initials: 'BK', email: 'b****@****.com', role: 'Seller', plan: 'Enterprise', status: 'Active', joinedDate: '2023-12-01' },
  { id: 'USR-005', code: 'WX-B-007', initials: 'NK', email: 'n****@****.com', role: 'Buyer', plan: 'Pro', status: 'Active', joinedDate: '2024-05-18' },
  { id: 'USR-006', code: 'WX-S-003', initials: 'SP', email: 's****@****.com', role: 'Seller', plan: 'Pro', status: 'Suspended', joinedDate: '2024-02-09' },
  { id: 'USR-007', code: 'WX-B-012', initials: 'RR', email: 'r****@****.com', role: 'Buyer', plan: 'Enterprise', status: 'Active', joinedDate: '2023-11-30' },
  { id: 'USR-008', code: 'WX-S-004', initials: 'MG', email: 'm****@****.com', role: 'Seller', plan: 'Basic', status: 'Active', joinedDate: '2024-06-14' },
  { id: 'USR-009', code: 'WX-B-019', initials: 'DB', email: 'd****@****.com', role: 'Buyer', plan: 'Basic', status: 'Active', joinedDate: '2024-07-01' },
  { id: 'USR-010', code: 'WX-S-005', initials: 'LT', email: 'l****@****.com', role: 'Seller', plan: 'Pro', status: 'Active', joinedDate: '2024-08-15' },
];

export const DEALS_PIPELINE = [
  { id: 'DEAL-001', reqId: 'REQ-2201', buyerCode: 'WX-B-001', sellerCode: 'WX-S-001', value: 18200, stage: 'Quote Sent', item: 'SKF Bearing 6205' },
  { id: 'DEAL-002', reqId: 'REQ-2204', buyerCode: 'WX-B-001', sellerCode: 'WX-S-003', value: 192000, stage: 'Quote Accepted', item: 'Grundfos CR32 Pump' },
  { id: 'DEAL-003', reqId: 'REQ-2211', buyerCode: 'WX-B-007', sellerCode: 'WX-S-004', value: 245000, stage: 'In Transit', item: 'Allen Bradley PLC L33' },
  { id: 'DEAL-004', reqId: 'REQ-2212', buyerCode: 'WX-B-012', sellerCode: 'WX-S-005', value: 61740, stage: 'Delivered', item: 'Parker Hydraulic Cylinder' },
  { id: 'DEAL-005', reqId: 'REQ-2199', buyerCode: 'WX-B-003', sellerCode: 'WX-S-002', value: 98000, stage: 'Completed', item: 'ABB Motor 15kW' },
  { id: 'DEAL-006', reqId: 'REQ-2198', buyerCode: 'WX-B-019', sellerCode: 'WX-S-001', value: 43600, stage: 'Completed', item: 'WEG Motor 7.5kW' },
  { id: 'DEAL-007', reqId: 'REQ-2220', buyerCode: 'WX-B-005', sellerCode: 'WX-S-002', value: 485000, stage: 'Quote Sent', item: 'Thermax Heat Exchanger 150kW' },
  { id: 'DEAL-008', reqId: 'REQ-2221', buyerCode: 'WX-B-011', sellerCode: 'WX-S-005', value: 1850000, stage: 'Negotiating', item: 'Atlas Copco GA37 Compressor' },
  { id: 'DEAL-009', reqId: 'REQ-2222', buyerCode: 'WX-B-008', sellerCode: 'WX-S-001', value: 2250000, stage: 'Order Confirmed', item: 'Ingersoll Rand R37i Compressor' },
  { id: 'DEAL-010', reqId: 'REQ-2223', buyerCode: 'WX-B-014', sellerCode: 'WX-S-004', value: 3200000, stage: 'In Transit', item: 'Thermax Boiler 2TPH' },
  { id: 'DEAL-011', reqId: 'REQ-2224', buyerCode: 'WX-B-003', sellerCode: 'WX-S-003', value: 210000, stage: 'Completed', item: 'Grundfos CR10-12 Pump' },
  { id: 'DEAL-012', reqId: 'REQ-2225', buyerCode: 'WX-B-019', sellerCode: 'WX-S-002', value: 325000, stage: 'Completed', item: 'Alfa Laval PHE M6-FG' },
];

export const REVENUE_DATA = [
  { month: 'Aug', revenue: 980000, commission: 98000, membership: 155000, deals: 28 },
  { month: 'Sep', revenue: 1240000, commission: 124000, membership: 178000, deals: 34 },
  { month: 'Oct', revenue: 1480000, commission: 148000, membership: 210000, deals: 41 },
  { month: 'Nov', revenue: 1840000, commission: 184000, membership: 248000, deals: 53 },
  { month: 'Dec', revenue: 2250000, commission: 225000, membership: 290000, deals: 67 },
  { month: 'Jan', revenue: 2680000, commission: 268000, membership: 320000, deals: 82 },
];

export const CATEGORY_COMMISSION = [
  { category: 'Pumps', commission: 71000 },
  { category: 'Heat Exchangers', commission: 95000 },
  { category: 'Air Compressors', commission: 112000 },
  { category: 'PLC & Drives', commission: 87000 },
  { category: 'Electric Motors', commission: 56000 },
  { category: 'Instrumentation', commission: 64000 },
  { category: 'Valves', commission: 43000 },
  { category: 'Bearings', commission: 38000 },
  { category: 'VFD', commission: 79000 },
  { category: 'Steam Systems', commission: 52000 },
];

export const DEAL_TYPE_PIE = [
  { name: 'New Parts', value: 45 },
  { name: 'Used Parts', value: 35 },
  { name: 'Refurbished', value: 20 },
];

export const TOP_SELLERS = [
  { code: 'WX-S-001', deals: 18, value: 842000 },
  { code: 'WX-S-004', deals: 12, value: 615000 },
  { code: 'WX-S-002', deals: 9, value: 428000 },
  { code: 'WX-S-005', deals: 7, value: 312000 },
  { code: 'WX-S-003', deals: 5, value: 198000 },
];

export const NOTIFICATIONS = [
  { id: 'N-001', type: 'approved', title: 'Listing Approved', message: 'Your listing WX-1014 (Omron Proximity Sensor) has been approved and is now LIVE.', time: '2 hours ago', read: false },
  { id: 'N-002', type: 'correction', title: 'Correction Required', message: 'Listing WX-1015 (SICK Safety Light Curtain) needs correction. Reason: CR-01. Check details.', time: '5 hours ago', read: false },
  { id: 'N-003', type: 'quote', title: 'Quote Received', message: 'A quote has been generated for your request REQ-2201. Review and accept.', time: '1 day ago', read: true },
  { id: 'N-004', type: 'system', title: 'System Update', message: 'WareX platform has been updated to v2.4.1. New bulk upload improvements available.', time: '2 days ago', read: true },
  { id: 'N-005', type: 'approved', title: 'Listing Approved', message: 'Your listing WX-1001 (SKF Deep Groove Bearing) is now LIVE on the marketplace.', time: '3 days ago', read: true },
];

export const REASON_CODES = [
  { code: 'CR-01', label: 'OEM Number Missing or Incorrect' },
  { code: 'CR-02', label: 'Image Quality Insufficient' },
  { code: 'CR-03', label: 'Description Too Vague' },
  { code: 'CR-04', label: 'Price Out of Market Range' },
  { code: 'CR-05', label: 'Condition Mismatch' },
  { code: 'CR-06', label: 'Duplicate Listing Detected' },
  { code: 'CR-07', label: 'Category Mismatch' },
  { code: 'CR-08', label: 'Incomplete Mandatory Fields' },
];

export const CATEGORIES = [
  'Pumps',
  'Heat Exchangers',
  'Air Compressors',
  'Air Dryers',
  'Boilers',
  'Instrumentation',
  'VFD',
  'Switch Gears',
  'Valves',
  'Steam Fittings',
  'Water Fittings',
  'Hydraulic Fittings',
  'Water Treatment Plant',
  'Bearings',
  'PLC Modules',
  'Electric Motors',
  'Gearboxes',
  'Hydraulic Kits',
  'Industrial Sensors',
  'Spares',
  'Chemicals',
  'Lubricants',
  'Fans',
  'Filter Bags',
]

export const APPLICATION_TYPES = [
  'Steam',
  'Water',
  'Oil',
  'Compressed Air',
  'Hydraulic',
  'Pneumatic',
  'Thermic Fluid',
  'Level Measurement',
  'Flow Measurement',
  'Pressure Measurement',
  'Temperature Measurement',
  'Pollution Control',
  'Control Valves',
  'Gauges',
]

export const CONDITIONS = [
  'Brand New',
  'Unused',
  'Used But In Good Condition',
  'Scrap/Damaged',
]

export const ETA_OPTIONS = ['Same Day', '24 Hours', '48 Hours', '3–5 Days'];

export const INDUSTRIES = [
  { name: 'Beverages', icon: '🥤', description: 'Bottling, fermentation, filtration equipment', count: 28 },
  { name: 'Brewery', icon: '🍺', description: 'Brewing kettles, fermenters, cooling systems', count: 19 },
  { name: 'Dairy', icon: '🐄', description: 'Pasteurizers, separators, filling machinery', count: 22 },
  { name: 'Steel', icon: '⚙️', description: 'Rolling mills, furnace parts, cranes', count: 47 },
  { name: 'Hydro / Power', icon: '⚡', description: 'Turbines, generators, gate actuators', count: 35 },
  { name: 'Plywood', icon: '🪵', description: 'Veneer presses, sorters, stackers', count: 16 },
  { name: 'Hospitality', icon: '🏨', description: 'Kitchen equipment, HVAC, laundry machinery', count: 12 },
  { name: 'Construction', icon: '🏗️', description: 'Concrete mixers, excavators, cranes', count: 41 },
  { name: 'Agro-Processing', icon: '🌾', description: 'Threshers, mills, seed cleaners', count: 24 },
  { name: 'Printing & Packaging', icon: '📦', description: 'Printing presses, die-cutters, sealers', count: 18 },
  { name: 'Chemicals & Pharma', icon: '💊', description: 'Reactors, filters, precision sensors', count: 31 },
  { name: 'Logistics', icon: '📦', description: 'Conveyor systems, sorting machines, forklifts', count: 29 },
];

export const TESTIMONIALS = [
  {
    quote: 'WareX saved our production line. We got a matched SKF bearing within 24 hours without revealing which plant needed it. Pure magic.',
    company: 'Arghakhanchi Cement',
    role: 'Maintenance Manager',
    initials: 'AM',
  },
  {
    quote: 'As a seller, I get real inquiries without worrying about competitors knowing my inventory. The platform is built for serious industrial folks.',
    company: 'Himalayan Parts Traders',
    role: 'Director',
    initials: 'HP',
  },
  {
    quote: 'The admin review process gives us confidence that every part listed is genuine. This is what Nepal\'s industry needed.',
    company: 'Butwal Power Company',
    role: 'Procurement Head',
    initials: 'BPC',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    name: 'Standard',
    monthly: 4999,
    quarterly: 13499,
    yearly: 47990,
    description: 'For growing businesses',
    features: [
      { text: 'Up to 50 active listings', included: true },
      { text: 'Buyer search access', included: true },
      { text: 'Unlimited quote requests', included: true },
      { text: 'Email support', included: true },
      { text: 'Bulk upload', included: true },
      { text: 'Priority matching', included: false },
      { text: 'Analytics dashboard', included: false },
      { text: 'Dedicated account manager', included: false },
    ],
    badge: null,
  },
  {
    name: 'Professional',
    monthly: 12499,
    quarterly: 33749,
    yearly: 119990,
    description: 'Best for active traders and SMEs',
    features: [
      { text: 'Up to 200 active listings', included: true },
      { text: 'Buyer search access', included: true },
      { text: 'Unlimited quote requests', included: true },
      { text: 'Priority support', included: true },
      { text: 'Bulk upload (CSV)', included: true },
      { text: 'Priority matching', included: true },
      { text: 'Basic analytics', included: true },
      { text: 'Dedicated account manager', included: false },
    ],
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    monthly: null,
    quarterly: null,
    yearly: null,
    custom: true,
    description: 'For large companies & trade groups',
    features: [
      { text: 'Unlimited active listings', included: true },
      { text: 'Buyer search access', included: true },
      { text: 'Unlimited quote requests', included: true },
      { text: '24/7 priority support', included: true },
      { text: 'Bulk upload (CSV)', included: true },
      { text: 'Priority matching', included: true },
      { text: 'Full analytics dashboard', included: true },
      { text: 'Dedicated account manager', included: true },
    ],
    badge: 'Contact Sales',
  },
];

export const GUEST_LEADS = [
  {
    id: 'LEAD-001',
    phone: '9841000001',
    email: 'inquiry@company.np',
    listingId: 'WX-1001',
    listingName: 'Deep Groove Ball Bearing',
    timestamp: '2025-01-15 09:23',
    status: 'new',
  },
  {
    id: 'LEAD-002',
    phone: '9856000002',
    email: 'factory@industry.np',
    listingId: 'WX-1008',
    listingName: 'Grundfos Centrifugal Pump CR32',
    timestamp: '2025-01-15 11:45',
    status: 'contacted',
  },
  {
    id: 'LEAD-003',
    phone: '9841111333',
    email: 'procurement@textile.np',
    listingId: 'WX-1003',
    listingName: 'NSK Angular Contact Bearing',
    timestamp: '2025-01-14 14:20',
    status: 'new',
  },
  {
    id: 'LEAD-004',
    phone: '9860222444',
    email: 'buyer@hospital.np',
    listingId: 'WX-1004',
    listingName: 'Siemens S7-1200 PLC Module',
    timestamp: '2025-01-14 08:15',
    status: 'contacted',
  },
  {
    id: 'LEAD-005',
    phone: '9843555666',
    email: 'engineer@steel.np',
    listingId: 'WX-1012',
    listingName: 'Parker Hydraulic Cylinder Series',
    timestamp: '2025-01-13 16:30',
    status: 'closed',
  },
];

export const PENDING_REGISTRATIONS = [
  {
    id: 'REG-001',
    companyName: 'Himalayan Breweries Pvt Ltd',
    vatNumber: 'VAT-2081-445521',
    contactPerson: 'Rohit Karmakar',
    mobile: '9841112233',
    email: 'rohit@himalayan.np',
    appliedOn: '2025-01-14',
    hasVatDoc: true,
    status: 'pending',
  },
  {
    id: 'REG-002',
    companyName: 'Kathmandu Steel Traders',
    vatNumber: 'VAT-2081-667788',
    contactPerson: 'Priya Maharjan',
    mobile: '9860334455',
    email: 'priya@ksteel.np',
    appliedOn: '2025-01-13',
    hasVatDoc: false,
    status: 'pending',
  },
  {
    id: 'REG-003',
    companyName: 'Eastern Logistics Enterprises',
    vatNumber: 'VAT-2082-889900',
    contactPerson: 'Sushant Karki',
    mobile: '9841556677',
    email: 'sushant@elogistics.np',
    appliedOn: '2025-01-12',
    hasVatDoc: true,
    status: 'pending',
  },
];
