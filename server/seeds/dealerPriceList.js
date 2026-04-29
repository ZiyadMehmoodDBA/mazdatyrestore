// Seed data from "Dealers' Price List - Effective from 30 Apr 2026" (General Tyre Pakistan)
// cost_price = Tyre Ex-Factory (what the dealer pays)
// sale_price = SET Total (retail price inclusive of 18% GST)

const PRICE_LIST_ITEMS = [
  // ─── PASSENGER CARS - RADIALS ────────────────────────────────────────────────
  { category: 'Passenger Cars - Radials', size: '145/70 R-12', design: 'RST',            ply: 4,  tyre_ex: 7497.63,  tyre_gst: 1432.37, tyre_total: 8930.00,  tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 7497.63,   set_gst: 1432.37, set_total: 8930.00 },
  { category: 'Passenger Cars - Radials', size: '145/70 R-12', design: 'BG Econo',       ply: 4,  tyre_ex: 7497.63,  tyre_gst: 1432.37, tyre_total: 8930.00,  tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 7497.63,   set_gst: 1432.37, set_total: 8930.00 },
  { category: 'Passenger Cars - Radials', size: '145/80 R-12', design: 'Euro Kompact',   ply: 4,  tyre_ex: 8288.14,  tyre_gst: 1581.86, tyre_total: 9870.00,  tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 8288.14,   set_gst: 1581.86, set_total: 9870.00 },
  { category: 'Passenger Cars - Radials', size: '155/70 R-12', design: 'BG Traker',      ply: 4,  tyre_ex: 7892.88,  tyre_gst: 1507.12, tyre_total: 9400.00,  tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 7892.88,   set_gst: 1507.12, set_total: 9400.00 },
  { category: 'Passenger Cars - Radials', size: '165/70 R-12', design: 'BG Traker',      ply: 4,  tyre_ex: 8681.86,  tyre_gst: 1658.14, tyre_total: 10340.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 8681.86,   set_gst: 1658.14, set_total: 10340.00 },
  { category: 'Passenger Cars - Radials', size: '145/80 R-13', design: 'Euro Tycoon',    ply: 4,  tyre_ex: 8681.86,  tyre_gst: 1658.14, tyre_total: 10340.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 8681.86,   set_gst: 1658.14, set_total: 10340.00 },
  { category: 'Passenger Cars - Radials', size: '155/80 R-13', design: 'XP-2000 II',     ply: 4,  tyre_ex: 9866.10,  tyre_gst: 1883.90, tyre_total: 11750.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 9866.10,   set_gst: 1883.90, set_total: 11750.00 },
  { category: 'Passenger Cars - Radials', size: '165/65 R-13', design: 'Euro Kruze',     ply: 4,  tyre_ex: 9077.12,  tyre_gst: 1732.88, tyre_total: 10810.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 9077.12,   set_gst: 1732.88, set_total: 10810.00 },
  { category: 'Passenger Cars - Radials', size: '165/80 R-13', design: 'XP-2000 II',     ply: 4,  tyre_ex: 10261.36, tyre_gst: 1958.64, tyre_total: 12220.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 10261.36,  set_gst: 1958.64, set_total: 12220.00 },
  { category: 'Passenger Cars - Radials', size: '175/70 R-13', design: 'Euro Tycoon',    ply: 4,  tyre_ex: 9866.10,  tyre_gst: 1883.90, tyre_total: 11750.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 9866.10,   set_gst: 1883.90, set_total: 11750.00 },
  { category: 'Passenger Cars - Radials', size: '185/70 R-13', design: 'Euro Glide',     ply: 4,  tyre_ex: 10655.08, tyre_gst: 2034.92, tyre_total: 12690.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 10655.08,  set_gst: 2034.92, set_total: 12690.00 },
  { category: 'Passenger Cars - Radials', size: '165/65 R-14', design: 'Euro Tycoon',    ply: 4,  tyre_ex: 10261.36, tyre_gst: 1958.64, tyre_total: 12220.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 10261.36,  set_gst: 1958.64, set_total: 12220.00 },
  { category: 'Passenger Cars - Radials', size: '175/65 R-14', design: 'BG Performa',    ply: 4,  tyre_ex: 10655.08, tyre_gst: 2034.92, tyre_total: 12690.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 10655.08,  set_gst: 2034.92, set_total: 12690.00 },
  { category: 'Passenger Cars - Radials', size: '185/65 R-14', design: 'Euro Kruze',     ply: 4,  tyre_ex: 11050.34, tyre_gst: 2109.66, tyre_total: 13160.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 11050.34,  set_gst: 2109.66, set_total: 13160.00 },
  { category: 'Passenger Cars - Radials', size: '175/65 R-15', design: 'Euro Star',      ply: 4,  tyre_ex: 10655.08, tyre_gst: 2034.92, tyre_total: 12690.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 10655.08,  set_gst: 2034.92, set_total: 12690.00 },
  { category: 'Passenger Cars - Radials', size: '185/60 R-15', design: 'BG Trako Plus',  ply: 4,  tyre_ex: 10655.08, tyre_gst: 2034.92, tyre_total: 12690.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 10655.08,  set_gst: 2034.92, set_total: 12690.00 },
  { category: 'Passenger Cars - Radials', size: '185/65 R-15', design: 'BG Falcon',      ply: 4,  tyre_ex: 11444.07, tyre_gst: 2185.93, tyre_total: 13630.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 11444.07,  set_gst: 2185.93, set_total: 13630.00 },
  { category: 'Passenger Cars - Radials', size: '195/65 R-15', design: 'Euro Star',      ply: 4,  tyre_ex: 11839.32, tyre_gst: 2260.68, tyre_total: 14100.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 11839.32,  set_gst: 2260.68, set_total: 14100.00 },
  { category: 'Passenger Cars - Radials', size: '195/65 R-15', design: 'BG Thunder Max', ply: 4,  tyre_ex: 12628.31, tyre_gst: 2411.69, tyre_total: 15040.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 12628.31,  set_gst: 2411.69, set_total: 15040.00 },
  { category: 'Passenger Cars - Radials', size: '195/60 R-16', design: 'BG Luxo Plus',   ply: 4,  tyre_ex: 11603.56, tyre_gst: 2216.44, tyre_total: 13820.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 11603.56,  set_gst: 2216.44, set_total: 13820.00 },
  { category: 'Passenger Cars - Radials', size: '205/55 R-16', design: 'BG Thunder Max', ply: 4,  tyre_ex: 13023.56, tyre_gst: 2486.44, tyre_total: 15510.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 13023.56,  set_gst: 2486.44, set_total: 15510.00 },
  { category: 'Passenger Cars - Radials', size: '215/55 R-16', design: 'BG Luxo Plus',   ply: 4,  tyre_ex: 13023.56, tyre_gst: 2486.44, tyre_total: 15510.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 13023.56,  set_gst: 2486.44, set_total: 15510.00 },
  { category: 'Passenger Cars - Radials', size: '215/50 R-17', design: 'BG Thunder Max', ply: 4,  tyre_ex: 13812.54, tyre_gst: 2637.46, tyre_total: 16450.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 13812.54,  set_gst: 2637.46, set_total: 16450.00 },
  { category: 'Passenger Cars - Radials', size: '215/60 R-17', design: 'BG Max Sport',   ply: 4,  tyre_ex: 14601.53, tyre_gst: 2788.47, tyre_total: 17390.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 14601.53,  set_gst: 2788.47, set_total: 17390.00 },
  { category: 'Passenger Cars - Radials', size: '225/55 R-18', design: 'BG Raptor',      ply: 4,  tyre_ex: 17711.74, tyre_gst: 3381.86, tyre_total: 21093.60, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 17711.74,  set_gst: 3381.86, set_total: 21093.60 },
  { category: 'Passenger Cars - Radials', size: '265/60 R-18', design: 'BG Velo Trak Plus', ply: 4, tyre_ex: 21547.93, tyre_gst: 4114.07, tyre_total: 25662.00, tube_ex: null, tube_gst: null, tube_total: null, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 21547.93, set_gst: 4114.07, set_total: 25662.00 },
  { category: 'Passenger Cars - Radials', size: '225/50 R-18', design: 'BG Alro Grip',   ply: 4,  tyre_ex: 16372.88, tyre_gst: 3127.12, tyre_total: 19500.00, tube_ex: null,    tube_gst: null,  tube_total: null,    flap_ex: null,   flap_gst: null,  flap_total: null,   set_ex: 16372.88,  set_gst: 3127.12, set_total: 19500.00 },

  // ─── LIGHT TRUCK - BIAS ──────────────────────────────────────────────────────
  { category: 'Light Truck - Bias', size: '450-12',  design: 'PJC',            ply: 8,  tyre_ex: 6738.52,  tyre_gst: 1249.32, tyre_total: 7987.84,  tube_ex: 543.03,  tube_gst: 100.56, tube_total: 643.71,  flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 7281.55,  set_gst: 1350.00, set_total: 8631.55 },
  { category: 'Light Truck - Bias', size: '450-12',  design: 'Chief',          ply: 8,  tyre_ex: 6086.58,  tyre_gst: 1128.61, tyre_total: 7215.39,  tube_ex: 543.03,  tube_gst: 100.56, tube_total: 643.71,  flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 6629.61,  set_gst: 1229.49, set_total: 7859.10 },
  { category: 'Light Truck - Bias', size: '6.00-14', design: 'Power Rib',      ply: 8,  tyre_ex: 11437.34, tyre_gst: 2120.34, tyre_total: 13557.68, tube_ex: 979.10,  tube_gst: 181.53, tube_total: 1160.63, flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 12416.44, set_gst: 2301.87, set_total: 14718.31 },
  { category: 'Light Truck - Bias', size: '650-14',  design: 'SPJC',           ply: 10, tyre_ex: 15830.17, tyre_gst: 2934.92, tyre_total: 18765.09, tube_ex: 979.10,  tube_gst: 181.53, tube_total: 1160.63, flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 16809.28, set_gst: 3116.45, set_total: 19925.72 },
  { category: 'Light Truck - Bias', size: '650-14',  design: 'Chief',          ply: 10, tyre_ex: 13890.08, tyre_gst: 2574.92, tyre_total: 16465.00, tube_ex: 979.10,  tube_gst: 181.53, tube_total: 1160.63, flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 14869.18, set_gst: 2756.45, set_total: 17625.63 },
  { category: 'Light Truck - Bias', size: '600-16',  design: 'ND',             ply: 6,  tyre_ex: 10899.81, tyre_gst: 2021.19, tyre_total: 12921.00, tube_ex: 855.69,  tube_gst: 158.64, tube_total: 1014.33, flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 11755.49, set_gst: 2179.83, set_total: 13935.33 },
  { category: 'Light Truck - Bias', size: '600-16',  design: 'ND',             ply: 8,  tyre_ex: 11566.25, tyre_gst: 2144.75, tyre_total: 13711.00, tube_ex: 855.69,  tube_gst: 158.64, tube_total: 1014.33, flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 12421.94, set_gst: 2303.39, set_total: 14725.33 },
  { category: 'Light Truck - Bias', size: '650-16',  design: 'TR',             ply: 10, tyre_ex: 20240.25, tyre_gst: 3752.54, tyre_total: 23992.79, tube_ex: 1386.37, tube_gst: 257.03, tube_total: 1643.41, flap_ex: 1283.53, flap_gst: 237.97, flap_total: 1521.49, set_ex: 22910.16, set_gst: 4247.54, set_total: 27157.70 },
  { category: 'Light Truck - Bias', size: '650-16',  design: 'TR',             ply: 14, tyre_ex: 21926.94, tyre_gst: 4065.25, tyre_total: 25992.19, tube_ex: 1386.37, tube_gst: 257.03, tube_total: 1643.41, flap_ex: 1283.53, flap_gst: 237.97, flap_total: 1521.49, set_ex: 24596.84, set_gst: 4560.25, set_total: 29157.09 },
  { category: 'Light Truck - Bias', size: '750-16',  design: 'GLT II',         ply: 8,  tyre_ex: 21482.64, tyre_gst: 3982.88, tyre_total: 25465.52, tube_ex: 1752.51, tube_gst: 324.92, tube_total: 2077.42, flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 23235.15, set_gst: 4307.80, set_total: 27542.95 },
  { category: 'Light Truck - Bias', size: '750-16',  design: 'GLT II',         ply: 14, tyre_ex: 25207.43, tyre_gst: 4673.90, tyre_total: 29881.33, tube_ex: 1752.51, tube_gst: 324.92, tube_total: 2077.42, flap_ex: 1283.53, flap_gst: 237.97, flap_total: 1521.49, set_ex: 28243.47, set_gst: 5236.79, set_total: 33480.25 },
  { category: 'Light Truck - Bias', size: '7.00-16', design: 'TR',             ply: 14, tyre_ex: 23614.03, tyre_gst: 4377.97, tyre_total: 27992.00, tube_ex: 1752.51, tube_gst: 324.92, tube_total: 2077.42, flap_ex: 1283.53, flap_gst: 237.97, flap_total: 1521.49, set_ex: 26650.07, set_gst: 4940.86, set_total: 31590.92 },
  { category: 'Light Truck - Bias', size: '5.00-12', design: 'Load Star (Set)',ply: 14, tyre_ex: 6811.60,  tyre_gst: 1263.05, tyre_total: 8074.65,  tube_ex: null,    tube_gst: null,   tube_total: null,    flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 6811.60,  set_gst: 1263.05, set_total: 8074.65 },
  { category: 'Light Truck - Bias', size: '4.50-12', design: 'PJC (Set)',      ply: 8,  tyre_ex: 7281.55,  tyre_gst: 1350.00, tyre_total: 8631.55,  tube_ex: null,    tube_gst: null,   tube_total: null,    flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 7281.55,  set_gst: 1350.00, set_total: 8631.55 },

  // ─── LIGHT TRUCK - RADIALS ───────────────────────────────────────────────────
  { category: 'Light Truck - Radials', size: '145 R12C',   design: 'SS',                  ply: 8,  tyre_ex: 6779.05,  tyre_gst: 1256.95, tyre_total: 8036.00,  tube_ex: null, tube_gst: null, tube_total: null, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 6779.05,  set_gst: 1256.95, set_total: 8036.00 },
  { category: 'Light Truck - Radials', size: '145 R12C',   design: 'BG Cargo',            ply: 8,  tyre_ex: 6966.97,  tyre_gst: 1292.03, tyre_total: 8259.00,  tube_ex: null, tube_gst: null, tube_total: null, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 6966.97,  set_gst: 1292.03, set_total: 8259.00 },
  { category: 'Light Truck - Radials', size: '185 R14C',   design: 'Euro Load',           ply: 8,  tyre_ex: 14150.27, tyre_gst: 2623.73, tyre_total: 16774.00, tube_ex: null, tube_gst: null, tube_total: null, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 14150.27, set_gst: 2623.73, set_total: 16774.00 },
  { category: 'Light Truck - Radials', size: '195 R14C',   design: 'SS',                  ply: 8,  tyre_ex: 16703.59, tyre_gst: 3096.61, tyre_total: 19800.20, tube_ex: null, tube_gst: null, tube_total: null, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 16703.59, set_gst: 3096.61, set_total: 19800.20 },
  { category: 'Light Truck - Radials', size: '195 R15C',   design: 'BG Vano Plus',        ply: 8,  tyre_ex: 16643.95, tyre_gst: 3085.93, tyre_total: 19729.88, tube_ex: null, tube_gst: null, tube_total: null, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 16643.95, set_gst: 3085.93, set_total: 19729.88 },
  { category: 'Light Truck - Radials', size: '205/70 R15C',design: 'BG Alro Plus',        ply: 8,  tyre_ex: 17278.26, tyre_gst: 3203.39, tyre_total: 20481.65, tube_ex: null, tube_gst: null, tube_total: null, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 17278.26, set_gst: 3203.39, set_total: 20481.65 },
  { category: 'Light Truck - Radials', size: '205 R16C',   design: 'BG Power Terrain A/T',ply: 8,  tyre_ex: 25160.44, tyre_gst: 4664.75, tyre_total: 29825.19, tube_ex: null, tube_gst: null, tube_total: null, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 25160.44, set_gst: 4664.75, set_total: 29825.19 },
  { category: 'Light Truck - Radials', size: '750 R16',    design: 'SAG',                 ply: 10, tyre_ex: 24798.42, tyre_gst: 4597.63, tyre_total: 29396.05, tube_ex: null, tube_gst: null, tube_total: null, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 24798.42, set_gst: 4597.63, set_total: 29396.05 },

  // ─── TRUCK / BUS ─────────────────────────────────────────────────────────────
  { category: 'Truck / Bus', size: '8.25-20',  design: 'TR',              ply: 14, tyre_ex: 41440.56,  tyre_gst: 7683.56,  tyre_total: 49124.12,  tube_ex: null,    tube_gst: null,   tube_total: null,    flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 41440.56,  set_gst: 7683.56,  set_total: 49124.12 },
  { category: 'Truck / Bus', size: '900-20',   design: 'HCT',             ply: 14, tyre_ex: 48729.74,  tyre_gst: 9035.08,  tyre_total: 57764.82,  tube_ex: 2353.13, tube_gst: 436.27, tube_total: 2789.41, flap_ex: 1662.00, flap_gst: 308.14, flap_total: 1970.14, set_ex: 52744.88,  set_gst: 9779.49,  set_total: 62524.37 },
  { category: 'Truck / Bus', size: '900-20',   design: 'GQT',             ply: 14, tyre_ex: 48729.74,  tyre_gst: 9035.08,  tyre_total: 57764.82,  tube_ex: 2353.13, tube_gst: 436.27, tube_total: 2789.41, flap_ex: 1662.00, flap_gst: 308.14, flap_total: 1970.14, set_ex: 52744.88,  set_gst: 9779.49,  set_total: 62524.37 },
  { category: 'Truck / Bus', size: '9.00-20',  design: 'Super Tiger',     ply: 16, tyre_ex: 46798.78,  tyre_gst: 8676.61,  tyre_total: 55475.39,  tube_ex: null,    tube_gst: null,   tube_total: null,    flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 46798.78,  set_gst: 8676.61,  set_total: 55475.39 },
  { category: 'Truck / Bus', size: '9.00-20',  design: 'Super Tiger (Set)',ply: 16, tyre_ex: 50686.97,  tyre_gst: 9396.61,  tyre_total: 60083.58,  tube_ex: null,    tube_gst: null,   tube_total: null,    flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 50686.97,  set_gst: 9396.61,  set_total: 60083.58 },
  { category: 'Truck / Bus', size: '1000-20',  design: 'SL',              ply: 16, tyre_ex: 64691.37,  tyre_gst: 11994.41, tyre_total: 76685.78,  tube_ex: 2665.79, tube_gst: 494.24, tube_total: 3160.03, flap_ex: 1662.00, flap_gst: 308.14, flap_total: 1970.14, set_ex: 69019.17,  set_gst: 12796.78, set_total: 81815.95 },
  { category: 'Truck / Bus', size: '1000-20',  design: 'Super Tiger',     ply: 16, tyre_ex: 51701.30,  tyre_gst: 9585.76,  tyre_total: 61287.06,  tube_ex: null,    tube_gst: null,   tube_total: null,    flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 51701.30,  set_gst: 9585.76,  set_total: 61287.06 },
  { category: 'Truck / Bus', size: '1000-20',  design: 'Super Tiger (Set)',ply: 16, tyre_ex: 55349.31,  tyre_gst: 10261.53, tyre_total: 65610.84,  tube_ex: null,    tube_gst: null,   tube_total: null,    flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 55349.31,  set_gst: 10261.53, set_total: 65610.84 },
  { category: 'Truck / Bus', size: '1000-20',  design: 'TR',              ply: 16, tyre_ex: 62521.63,  tyre_gst: 11591.69, tyre_total: 74113.32,  tube_ex: 2665.79, tube_gst: 494.24, tube_total: 3160.03, flap_ex: 1662.00, flap_gst: 308.14, flap_total: 1970.14, set_ex: 66849.43,  set_gst: 12394.06, set_total: 79243.49 },
  { category: 'Truck / Bus', size: '1100-20',  design: 'HCT',             ply: 16, tyre_ex: 65930.49,  tyre_gst: 12223.22, tyre_total: 78153.71,  tube_ex: 2941.42, tube_gst: 545.34, tube_total: 3486.76, flap_ex: 1810.10, flap_gst: 335.59, flap_total: 2145.69, set_ex: 70682.01,  set_gst: 13104.15, set_total: 83786.16 },
  { category: 'Truck / Bus', size: '1100-20',  design: 'Super Tiger',     ply: 16, tyre_ex: 59541.75,  tyre_gst: 11039.49, tyre_total: 70581.24,  tube_ex: null,    tube_gst: null,   tube_total: null,    flap_ex: null,    flap_gst: null,   flap_total: null,    set_ex: 59541.75,  set_gst: 11039.49, set_total: 70581.24 },
  { category: 'Truck / Bus', size: '1200-20',  design: 'SHCT',            ply: 18, tyre_ex: 77920.24,  tyre_gst: 14445.76, tyre_total: 92366.00,  tube_ex: 3175.91, tube_gst: 588.81, tube_total: 3764.72, flap_ex: 1810.10, flap_gst: 335.59, flap_total: 2145.69, set_ex: 82906.25,  set_gst: 15370.16, set_total: 98276.41 },

  // ─── TRACTOR - FRONT ─────────────────────────────────────────────────────────
  { category: 'Tractor - Front', size: '600-16', design: 'AT',      ply: 6,  tyre_ex: 9167.66,  tyre_gst: 1699.32, tyre_total: 10866.98, tube_ex: 855.69,  tube_gst: 158.64, tube_total: 1014.33, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 10023.34, set_gst: 1857.96, set_total: 11881.31 },
  { category: 'Tractor - Front', size: '600-16', design: 'AT ECO',  ply: 6,  tyre_ex: 8580.05,  tyre_gst: 1591.02, tyre_total: 10171.07, tube_ex: 855.69,  tube_gst: 158.64, tube_total: 1014.33, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 9435.74,  set_gst: 1749.66, set_total: 11185.40 },
  { category: 'Tractor - Front', size: '600-16', design: 'AT',      ply: 8,  tyre_ex: 9948.80,  tyre_gst: 1844.24, tyre_total: 11793.04, tube_ex: 855.69,  tube_gst: 158.64, tube_total: 1014.33, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 10804.49, set_gst: 2002.88, set_total: 12807.37 },
  { category: 'Tractor - Front', size: '600-16', design: 'AP',      ply: 8,  tyre_ex: 10233.38, tyre_gst: 1897.63, tyre_total: 12130.99, tube_ex: 855.69,  tube_gst: 158.64, tube_total: 1014.33, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 11089.05, set_gst: 2056.27, set_total: 13145.32 },
  { category: 'Tractor - Front', size: '600-16', design: 'AP',      ply: 12, tyre_ex: 10478.14, tyre_gst: 1941.86, tyre_total: 12420.00, tube_ex: 855.69,  tube_gst: 158.64, tube_total: 1014.33, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 11333.83, set_gst: 2100.50, set_total: 13434.33 },
  { category: 'Tractor - Front', size: '750-16', design: 'AT',      ply: 6,  tyre_ex: 14868.34, tyre_gst: 2756.44, tyre_total: 17624.78, tube_ex: 1320.55, tube_gst: 244.83, tube_total: 1565.38, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 16188.90, set_gst: 3001.27, set_total: 19190.17 },
  { category: 'Tractor - Front', size: '750-16', design: 'AT',      ply: 8,  tyre_ex: 15476.39, tyre_gst: 2869.32, tyre_total: 18345.71, tube_ex: 1320.55, tube_gst: 244.83, tube_total: 1565.38, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 16796.94, set_gst: 3114.15, set_total: 19911.09 },
  { category: 'Tractor - Front', size: '750-16', design: 'AT',      ply: 12, tyre_ex: 16805.08, tyre_gst: 3114.92, tyre_total: 19920.00, tube_ex: 1320.55, tube_gst: 244.83, tube_total: 1565.38, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 18125.63, set_gst: 3359.75, set_total: 21485.38 },
  { category: 'Tractor - Front', size: '750-16', design: 'AP Plus', ply: 8,  tyre_ex: 15808.85, tyre_gst: 2931.86, tyre_total: 18740.71, tube_ex: 1320.55, tube_gst: 244.83, tube_total: 1565.38, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 17129.40, set_gst: 3176.69, set_total: 20306.10 },
  { category: 'Tractor - Front', size: '750-16', design: 'AP Plus', ply: 12, tyre_ex: 18946.95, tyre_gst: 3513.05, tyre_total: 22460.00, tube_ex: 1320.55, tube_gst: 244.83, tube_total: 1565.38, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 20267.50, set_gst: 3757.88, set_total: 24025.38 },
  { category: 'Tractor - Front', size: '750-20', design: 'AR',      ply: 8,  tyre_ex: 19460.56, tyre_gst: 3607.63, tyre_total: 23068.19, tube_ex: null,    tube_gst: null,   tube_total: null,    flap_ex: null, flap_gst: null, flap_total: null, set_ex: 19460.56, set_gst: 3607.63, set_total: 23068.19 },
  { category: 'Tractor - Front', size: '900-20', design: 'AG',      ply: 12, tyre_ex: 27902.23, tyre_gst: 5172.71, tyre_total: 33074.94, tube_ex: 1912.95, tube_gst: 354.66, tube_total: 2267.61, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 29815.18, set_gst: 5527.37, set_total: 35342.55 },

  // ─── TRACTOR - REAR ──────────────────────────────────────────────────────────
  { category: 'Tractor - Rear', size: '12.4/11-28', design: 'PL',               ply: 6,  tyre_ex: 37958.48,  tyre_gst: 7036.78,  tyre_total: 44995.26,  tube_ex: 3344.58, tube_gst: 620.08, tube_total: 3964.66, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 41303.06,  set_gst: 7656.86,  set_total: 48959.93 },
  { category: 'Tractor - Rear', size: '12.4/11-28', design: 'SPL',              ply: 8,  tyre_ex: 41023.53,  tyre_gst: 7605.76,  tyre_total: 48629.29,  tube_ex: 3344.58, tube_gst: 620.08, tube_total: 3964.66, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 44368.11,  set_gst: 8225.84,  set_total: 52593.96 },
  { category: 'Tractor - Rear', size: '12.4/11-28', design: 'Power Gold',       ply: 8,  tyre_ex: 40477.51,  tyre_gst: 7505.08,  tyre_total: 47982.59,  tube_ex: 3344.58, tube_gst: 620.08, tube_total: 3964.66, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 43822.08,  set_gst: 8125.16,  set_total: 51947.25 },
  { category: 'Tractor - Rear', size: '12.4/11-28', design: 'Power Gold',       ply: 12, tyre_ex: 45610.22,  tyre_gst: 8456.95,  tyre_total: 54067.17,  tube_ex: 3344.58, tube_gst: 620.08, tube_total: 3964.66, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 48954.80,  set_gst: 9077.03,  set_total: 58031.84 },
  { category: 'Tractor - Rear', size: '12.4-28',    design: 'Black Bull',       ply: 12, tyre_ex: 43624.17,  tyre_gst: 8087.80,  tyre_total: 51711.97,  tube_ex: 3344.58, tube_gst: 620.08, tube_total: 3964.66, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 46968.74,  set_gst: 8707.88,  set_total: 55676.63 },
  { category: 'Tractor - Rear', size: '13.6-28',    design: 'Double Bull Power',ply: 12, tyre_ex: 57771.40,  tyre_gst: 10711.53, tyre_total: 68482.93,  tube_ex: 3344.58, tube_gst: 620.08, tube_total: 3964.66, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 61115.98,  set_gst: 11331.61, set_total: 72447.59 },
  { category: 'Tractor - Rear', size: '14.9/13-28', design: 'SPL',              ply: 8,  tyre_ex: 58661.86,  tyre_gst: 10876.27, tyre_total: 69538.13,  tube_ex: 4270.20, tube_gst: 791.69, tube_total: 5061.89, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 62932.06,  set_gst: 11667.96, set_total: 74600.03 },
  { category: 'Tractor - Rear', size: '14.9-28',    design: 'Double Bull Power',ply: 12, tyre_ex: 68773.49,  tyre_gst: 12751.02, tyre_total: 81524.51,  tube_ex: 4270.20, tube_gst: 791.69, tube_total: 5061.89, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 73043.69,  set_gst: 13542.71, set_total: 86586.40 },
  { category: 'Tractor - Rear', size: '15.5-38',    design: 'PLP',              ply: 12, tyre_ex: 91108.98,  tyre_gst: 16891.02, tyre_total: 108000.00, tube_ex: null,    tube_gst: null,   tube_total: null,    flap_ex: null, flap_gst: null, flap_total: null, set_ex: 91108.98,  set_gst: 16891.02, set_total: 108000.00 },
  { category: 'Tractor - Rear', size: '16.9-38',    design: 'PLP',              ply: 12, tyre_ex: 101092.34, tyre_gst: 18742.88, tyre_total: 119835.22, tube_ex: null,    tube_gst: null,   tube_total: null,    flap_ex: null, flap_gst: null, flap_total: null, set_ex: 101092.34, set_gst: 18742.88, set_total: 119835.22 },
  { category: 'Tractor - Rear', size: '16.9/14-30', design: 'SAGT',             ply: 8,  tyre_ex: 75148.80,  tyre_gst: 13933.22, tyre_total: 89082.02,  tube_ex: 6360.05, tube_gst: 1179.15,tube_total: 7539.20, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 81508.85,  set_gst: 15112.37, set_total: 96621.22 },
  { category: 'Tractor - Rear', size: '16.9/14-30', design: 'SAGT',             ply: 14, tyre_ex: 77066.84,  tyre_gst: 14288.64, tyre_total: 91355.48,  tube_ex: 6360.05, tube_gst: 1179.15,tube_total: 7539.20, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 83426.89,  set_gst: 15467.79, set_total: 98894.68 },
  { category: 'Tractor - Rear', size: '18.4/15-30', design: 'SAGT',             ply: 8,  tyre_ex: 93553.78,  tyre_gst: 17345.59, tyre_total: 110899.37, tube_ex: 6742.64, tube_gst: 1250.08,tube_total: 7992.72, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 100296.41, set_gst: 18595.67, set_total: 118892.09 },
  { category: 'Tractor - Rear', size: '18.4/15-30', design: 'SAGT',             ply: 14, tyre_ex: 96620.35,  tyre_gst: 17913.05, tyre_total: 114533.40, tube_ex: 6742.64, tube_gst: 1250.08,tube_total: 7992.72, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 103362.98, set_gst: 19163.13, set_total: 122526.12 },
  { category: 'Tractor - Rear', size: '18.4/15-30', design: 'SAGT',             ply: 18, tyre_ex: 110422.39, tyre_gst: 20472.71, tyre_total: 130895.10, tube_ex: 6742.64, tube_gst: 1250.08,tube_total: 7992.72, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 117165.03, set_gst: 21722.79, set_total: 138887.82 },
  { category: 'Tractor - Rear', size: '18.4-30',    design: 'Double Bull Power',ply: 18, tyre_ex: 116138.93, tyre_gst: 21532.88, tyre_total: 137671.81, tube_ex: 6742.64, tube_gst: 1250.08,tube_total: 7992.72, flap_ex: null, flap_gst: null, flap_total: null, set_ex: 122881.57, set_gst: 22782.96, set_total: 145664.53 },
];

async function seedDealerPriceList(pool, sql) {
  try {
    // Check if this specific price list already exists for org 1
    const existing = await pool.request().query(
      `SELECT COUNT(*) AS cnt FROM dealer_price_lists WHERE organization_id = 1 AND name = N'General Tyre — Dealers'' Price List Apr 2026'`
    );
    if (existing.recordset[0].cnt > 0) return;

    const listRes = await pool.request()
      .input('org_id',   sql.Int,      1)
      .input('name',     sql.NVarChar, "General Tyre — Dealers' Price List Apr 2026")
      .input('date',     sql.Date,     new Date('2026-04-30'))
      .input('supplier', sql.NVarChar, 'General Tyre')
      .input('notes',    sql.NVarChar, 'Seeded from official PDF dated 30 Apr 2026. Prices are inclusive of 18% GST on Retail Price.')
      .query(`
        INSERT INTO dealer_price_lists (organization_id, name, effective_date, supplier_name, is_active, notes)
        OUTPUT INSERTED.id
        VALUES (@org_id, @name, @date, @supplier, 1, @notes)
      `);

    const listId = listRes.recordset[0].id;

    for (const item of PRICE_LIST_ITEMS) {
      await pool.request()
        .input('list_id',    sql.Int,          listId)
        .input('category',   sql.NVarChar,     item.category)
        .input('size',       sql.NVarChar,     item.size)
        .input('design',     sql.NVarChar,     item.design)
        .input('ply',        sql.Int,          item.ply)
        .input('tyre_ex',    sql.Decimal(18,2),item.tyre_ex)
        .input('tyre_gst',   sql.Decimal(18,2),item.tyre_gst)
        .input('tyre_total', sql.Decimal(18,2),item.tyre_total)
        .input('tube_ex',    sql.Decimal(18,2),item.tube_ex)
        .input('tube_gst',   sql.Decimal(18,2),item.tube_gst)
        .input('tube_total', sql.Decimal(18,2),item.tube_total)
        .input('flap_ex',    sql.Decimal(18,2),item.flap_ex)
        .input('flap_gst',   sql.Decimal(18,2),item.flap_gst)
        .input('flap_total', sql.Decimal(18,2),item.flap_total)
        .input('set_ex',     sql.Decimal(18,2),item.set_ex)
        .input('set_gst',    sql.Decimal(18,2),item.set_gst)
        .input('set_total',  sql.Decimal(18,2),item.set_total)
        .query(`
          INSERT INTO dealer_price_list_items
            (price_list_id, category, size, design, ply_rating,
             tyre_ex_factory, tyre_gst, tyre_total,
             tube_ex_factory, tube_gst, tube_total,
             flap_ex_factory, flap_gst, flap_total,
             set_ex_factory,  set_gst,  set_total)
          VALUES
            (@list_id, @category, @size, @design, @ply,
             @tyre_ex, @tyre_gst, @tyre_total,
             @tube_ex, @tube_gst, @tube_total,
             @flap_ex, @flap_gst, @flap_total,
             @set_ex,  @set_gst,  @set_total)
        `);
    }

    console.log(`✅ Dealer price list seeded: ${PRICE_LIST_ITEMS.length} items`);
  } catch (err) {
    console.error('⚠️  Dealer price list seed failed (non-fatal):', err.message);
  }
}

module.exports = { seedDealerPriceList };
