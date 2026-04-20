// src/components/FloorPlanMap.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Room colour by type ────────────────────────────────────────────────────────
const ROOM_STYLE = {
  balcony:  { base:'rgba(201,169,110,0.08)', hover:'rgba(201,169,110,0.30)', border:'rgba(201,169,110,0.45)', label:'rgba(201,169,110,0.9)'  },
  living:   { base:'rgba(255,255,255,0.04)', hover:'rgba(201,169,110,0.18)', border:'rgba(255,255,255,0.20)', label:'rgba(255,255,255,0.75)'  },
  bedroom:  { base:'rgba(100,150,255,0.05)', hover:'rgba(100,150,255,0.22)', border:'rgba(130,170,255,0.25)', label:'rgba(160,190,255,0.9)'  },
  bathroom: { base:'rgba(80,200,210,0.04)',  hover:'rgba(80,200,210,0.20)',  border:'rgba(80,200,210,0.22)',  label:'rgba(100,210,220,0.85)' },
  kitchen:  { base:'rgba(255,160,80,0.04)',  hover:'rgba(255,160,80,0.22)',  border:'rgba(255,160,80,0.25)',  label:'rgba(255,180,100,0.9)'  },
  dining:   { base:'rgba(255,200,100,0.04)', hover:'rgba(255,200,100,0.20)', border:'rgba(255,200,100,0.25)', label:'rgba(255,210,120,0.9)'  },
  utility:  { base:'rgba(150,150,150,0.04)', hover:'rgba(150,150,150,0.18)', border:'rgba(150,150,150,0.20)', label:'rgba(170,170,170,0.75)' },
  foyer:    { base:'rgba(201,169,110,0.06)', hover:'rgba(201,169,110,0.22)', border:'rgba(201,169,110,0.35)', label:'rgba(201,169,110,0.9)'  },
  theater:  { base:'rgba(160,80,220,0.06)',  hover:'rgba(160,80,220,0.24)',  border:'rgba(160,80,220,0.30)',  label:'rgba(190,120,240,0.9)'  },
  pool:     { base:'rgba(40,160,255,0.07)',   hover:'rgba(40,160,255,0.28)',  border:'rgba(40,160,255,0.40)',  label:'rgba(80,180,255,0.9)'   },
  gym:      { base:'rgba(255,80,80,0.05)',    hover:'rgba(255,80,80,0.22)',   border:'rgba(255,100,100,0.28)', label:'rgba(255,120,120,0.9)'  },
  terrace:  { base:'rgba(80,200,100,0.06)',   hover:'rgba(80,200,100,0.24)',  border:'rgba(80,200,100,0.30)',  label:'rgba(100,220,120,0.9)'  },
  wine:     { base:'rgba(180,60,80,0.06)',    hover:'rgba(180,60,80,0.24)',   border:'rgba(200,80,100,0.30)',  label:'rgba(210,100,120,0.9)'  },
};

/*
 ════════════════════════════════════════════════════════════════════════════════
  FLOOR PLAN DATA
  Every floor plan uses a strict COLUMN × ROW grid.
  Invariants checked manually for each plan:
    • Same column  → identical x / w
    • Stacked rows → consecutive y values (prev_y + prev_h == next_y)
    • Adjacent cols → colA (x+w) == colB (x)
    • All rooms    → start at y=10, end at y=(vh-10)
    • No room id   → repeated in the same plan
 ════════════════════════════════════════════════════════════════════════════════

  2BHK  520×400
  ──────────────────────────────────────────────────────────────────────────────
  Col A  x=10..220  w=210
    row1  y= 10..65   h=55   Balcony 1
    row2  y= 65..250  h=185  Living Room
    row3L x=10..115   y=250..390 h=140  Storage
    row3R x=115..220  y=250..390 h=140  Balcony 2
  Col B  x=220..350  w=130
    row1  y= 10..120  h=110  Dining
    row2  y=120..210  h=90   Kitchen
    row3  y=210..250  h=40   Foyer
    row4  y=250..390  h=140  Utility
  Col C  x=350..510  w=160  split: left w=110 | right w=50
    CL x=350..460
      row1  y= 10..185  h=175  Bedroom 2
      row2  y=185..250  h=65   Bathroom 2
      row3  y=250..390  h=140  Master Bed
    CR x=460..510
      row1  y= 10..185  h=175  Walk-in Closet
      row2  y=185..250  h=65   WC
      row3  y=250..390  h=140  Master Bath
*/
const PLANS = {
  '2BHK': {
    viewBox: '0 0 520 400',
    rooms: [
      // Col A
      { id:'bal1',     label:'Balcony',       dim:"12'×8'",  x:10,  y:10,  w:210, h:55,  type:'balcony'  },
      { id:'living',   label:'Living Room',   dim:"22'×18'", x:10,  y:65,  w:210, h:185, type:'living'   },
      { id:'store',    label:'Storage',       dim:"8'×10'",  x:10,  y:250, w:105, h:140, type:'utility'  },
      { id:'bal2',     label:'Balcony 2',     dim:"10'×6'",  x:115, y:250, w:105, h:140, type:'balcony'  },
      // Col B
      { id:'dining',   label:'Dining',        dim:"14'×12'", x:220, y:10,  w:130, h:110, type:'dining'   },
      { id:'kitchen',  label:'Kitchen',       dim:"12'×10'", x:220, y:120, w:130, h:90,  type:'kitchen'  },
      { id:'foyer',    label:'Foyer',         dim:"8'×6'",   x:220, y:210, w:130, h:40,  type:'foyer'    },
      { id:'util',     label:'Utility',       dim:"8'×6'",   x:220, y:250, w:130, h:140, type:'utility'  },
      // Col C left
      { id:'bed2',     label:'Bedroom 2',     dim:"14'×12'", x:350, y:10,  w:110, h:175, type:'bedroom'  },
      { id:'bath2',    label:'Bathroom 2',    dim:"9'×5'",   x:350, y:185, w:110, h:65,  type:'bathroom' },
      { id:'mbed',     label:'Master Bed',    dim:"16'×14'", x:350, y:250, w:110, h:140, type:'bedroom'  },
      // Col C right
      { id:'wic',      label:'WIC',           dim:"5'×4'",   x:460, y:10,  w:50,  h:175, type:'utility'  },
      { id:'wc',       label:'WC',            dim:"5'×4'",   x:460, y:185, w:50,  h:65,  type:'bathroom' },
      { id:'mbath',    label:'M.Bath',        dim:"10'×6'",  x:460, y:250, w:50,  h:140, type:'bathroom' },
    ],
    legend: 'Carpet Area: 1,250–1,450 sq ft',
  },

  /*
  3BHK  600×450
  ──────────────────────────────────────────────────────────────────────────────
  Col A  x=10..250  w=240
    y=10..65   h=55   Balcony 1
    y=65..265  h=200  Living Room
    y=265..345 h=80  split: L Balcony2 (x10..130 w120) | R Pooja (x130..250 w120)
    y=345..440 h=95  split: L Servant  (x10..130 w120) | R Utility(x130..250 w120)
  Col B  x=250..400  w=150
    y=10..140  h=130  Dining
    y=140..265 h=125  Kitchen
    y=265..345 h=80   Foyer
    y=345..440 h=95   Study
  Col C  x=400..590  w=190  split: bed w=140 | bath w=50
    CL x=400..540
      y=10..160  h=150  Master Bed
      y=160..290 h=130  Bedroom 2
      y=290..440 h=150  Bedroom 3
    CR x=540..590
      y=10..160  h=150  Master Bath
      y=160..290 h=130  Bathroom 2
      y=290..370 h=80   Bathroom 3
      y=370..440 h=70   WC
  */
  '3BHK': {
    viewBox: '0 0 600 450',
    rooms: [
      // Col A full-width rows
      { id:'bal1',    label:'Balcony 1',    dim:"14'×8'",  x:10,  y:10,  w:240, h:55,  type:'balcony'  },
      { id:'living',  label:'Living Room',  dim:"24'×20'", x:10,  y:65,  w:240, h:200, type:'living'   },
      // Col A split rows (y=265..345)
      { id:'bal2',    label:'Balcony 2',    dim:"12'×6'",  x:10,  y:265, w:120, h:80,  type:'balcony'  },
      { id:'pooja',   label:'Pooja Room',   dim:"6'×6'",   x:130, y:265, w:120, h:80,  type:'utility'  },
      // Col A split rows (y=345..440)
      { id:'servant', label:'Servant Rm',   dim:"10'×8'",  x:10,  y:345, w:120, h:95,  type:'utility'  },
      { id:'util',    label:'Utility',      dim:"8'×6'",   x:130, y:345, w:120, h:95,  type:'utility'  },
      // Col B
      { id:'dining',  label:'Dining',       dim:"16'×14'", x:250, y:10,  w:150, h:130, type:'dining'   },
      { id:'kitchen', label:'Kitchen',      dim:"14'×12'", x:250, y:140, w:150, h:125, type:'kitchen'  },
      { id:'foyer',   label:'Foyer',        dim:"10'×8'",  x:250, y:265, w:150, h:80,  type:'foyer'    },
      { id:'study',   label:'Study Area',   dim:"12'×10'", x:250, y:345, w:150, h:95,  type:'utility'  },
      // Col C left
      { id:'mbed',    label:'Master Bed',   dim:"18'×16'", x:400, y:10,  w:140, h:150, type:'bedroom'  },
      { id:'bed2',    label:'Bedroom 2',    dim:"15'×13'", x:400, y:160, w:140, h:130, type:'bedroom'  },
      { id:'bed3',    label:'Bedroom 3',    dim:"15'×13'", x:400, y:290, w:140, h:150, type:'bedroom'  },
      // Col C right
      { id:'mbath',   label:'M.Bath',       dim:"11'×7'",  x:540, y:10,  w:50,  h:150, type:'bathroom' },
      { id:'bath2',   label:'Bath 2',       dim:"9'×5'",   x:540, y:160, w:50,  h:130, type:'bathroom' },
      { id:'bath3',   label:'Bath 3',       dim:"9'×5'",   x:540, y:290, w:50,  h:80,  type:'bathroom' },
      { id:'wc',      label:'WC',           dim:"5'×4'",   x:540, y:370, w:50,  h:70,  type:'bathroom' },
    ],
    legend: 'Carpet Area: 1,800–2,100 sq ft',
  },

  /*
  4BHK  680×480
  ──────────────────────────────────────────────────────────────────────────────
  Col A  x=10..280  w=270
    y=10..70   h=60   Balcony 1
    y=70..290  h=220  Living Room
    y=290..380 h=90  split: L Balcony2 (x10..145 w135) | R Pooja (x145..280 w135)
    y=380..470 h=90  split: L Servant  (x10..145 w135) | R Utility(x145..280 w135)
  Col B  x=280..450  w=170
    y=10..150  h=140  Dining
    y=150..290 h=140  Kitchen
    y=290..380 h=90   Foyer
    y=380..470 h=90   Home Theater
  Col C  x=450..670  w=220  (balcony spans full width; below split bed w=140 | bath w=80)
    y=10..70   h=60   Balcony 3   (full width 220)
    CL x=450..590  w=140
      y=70..185  h=115  Master Bed
      y=185..300 h=115  Bedroom 2
      y=300..385 h=85   Bedroom 3
      y=385..470 h=85   Bedroom 4
    CR x=590..670  w=80
      y=70..185  h=115  Master Bath
      y=185..300 h=115  Bathroom 2
      y=300..385 h=85   Bathroom 3
      y=385..470 h=85   Bathroom 4
  */
  '4BHK': {
    viewBox: '0 0 680 480',
    rooms: [
      // Col A
      { id:'bal1',    label:'Balcony 1',    dim:"16'×8'",  x:10,  y:10,  w:270, h:60,  type:'balcony'  },
      { id:'living',  label:'Living Room',  dim:"28'×24'", x:10,  y:70,  w:270, h:220, type:'living'   },
      { id:'bal2',    label:'Balcony 2',    dim:"12'×7'",  x:10,  y:290, w:135, h:90,  type:'balcony'  },
      { id:'pooja',   label:'Pooja Room',   dim:"8'×6'",   x:145, y:290, w:135, h:90,  type:'utility'  },
      { id:'servant', label:'Servant Rm',   dim:"12'×9'",  x:10,  y:380, w:135, h:90,  type:'utility'  },
      { id:'util',    label:'Utility',      dim:"10'×8'",  x:145, y:380, w:135, h:90,  type:'utility'  },
      // Col B
      { id:'dining',  label:'Dining Area',  dim:"18'×16'", x:280, y:10,  w:170, h:140, type:'dining'   },
      { id:'kitchen', label:'Kitchen',      dim:"16'×12'", x:280, y:150, w:170, h:140, type:'kitchen'  },
      { id:'foyer',   label:'Grand Foyer',  dim:"12'×10'", x:280, y:290, w:170, h:90,  type:'foyer'    },
      { id:'theater', label:'Home Theater', dim:"16'×14'", x:280, y:380, w:170, h:90,  type:'theater'  },
      // Col C balcony (full width)
      { id:'bal3',    label:'Balcony 3',    dim:"10'×6'",  x:450, y:10,  w:220, h:60,  type:'balcony'  },
      // Col C left  x=450..590  w=140
      { id:'mbed',    label:'Master Bed',   dim:"20'×18'", x:450, y:70,  w:140, h:115, type:'bedroom'  },
      { id:'bed2',    label:'Bedroom 2',    dim:"16'×14'", x:450, y:185, w:140, h:115, type:'bedroom'  },
      { id:'bed3',    label:'Bedroom 3',    dim:"16'×14'", x:450, y:300, w:140, h:85,  type:'bedroom'  },
      { id:'bed4',    label:'Bedroom 4',    dim:"15'×13'", x:450, y:385, w:140, h:85,  type:'bedroom'  },
      // Col C right  x=590..670  w=80
      { id:'mbath',   label:'M.Bath',       dim:"12'×8'",  x:590, y:70,  w:80,  h:115, type:'bathroom' },
      { id:'bath2',   label:'Bath 2',       dim:"9'×6'",   x:590, y:185, w:80,  h:115, type:'bathroom' },
      { id:'bath3',   label:'Bath 3',       dim:"9'×6'",   x:590, y:300, w:80,  h:85,  type:'bathroom' },
      { id:'bath4',   label:'Bath 4',       dim:"9'×6'",   x:590, y:385, w:80,  h:85,  type:'bathroom' },
    ],
    legend: 'Carpet Area: 2,500–3,000 sq ft',
  },

  /*
  PENTHOUSE  760×520
  ──────────────────────────────────────────────────────────────────────────────
  Col A  x=10..320  w=310
    y=10..80   h=70   Infinity Pool
    y=80..320  h=240  Living Room
    y=320..420 h=100 split: L Terrace (x10..165 w155) | R Balcony1 (x165..320 w155)
    y=420..510 h=90  split: L Servant (x10..165 w155) | R Utility  (x165..320 w155)
  Col B  x=320..510  w=190
    y=10..170  h=160  Dining
    y=170..320 h=150  Kitchen
    y=320..370 h=50  split: L Wine (x320..415 w95) | R Foyer (x415..510 w95)
    y=370..510 h=140  Private Gym
  Col C  x=510..750  w=240 (balcony spans full width; below split bed w=170 | bath w=70)
    y=10..70   h=60   Balcony 2  (full width 240)
    CL x=510..680  w=170
      y=70..170  h=100  Master Bed
      y=170..270 h=100  Bedroom 2
      y=270..370 h=100  Bedroom 3
      y=370..440 h=70   Bedroom 4
      y=440..510 h=70   Bedroom 5
    CR x=680..750  w=70
      y=70..170  h=100  Master Bath
      y=170..270 h=100  Bathroom 2
      y=270..370 h=100  Bathroom 3
      y=370..440 h=70   Bathroom 4
      y=440..510 h=70   WC
  */
  'PENTHOUSE': {
    viewBox: '0 0 760 520',
    rooms: [
      // Col A
      { id:'pool',    label:'Infinity Pool', dim:"30'×15'", x:10,  y:10,  w:310, h:70,  type:'pool'    },
      { id:'living',  label:'Living Room',   dim:"35'×30'", x:10,  y:80,  w:310, h:240, type:'living'  },
      { id:'terrace', label:'Sky Terrace',   dim:"20'×15'", x:10,  y:320, w:155, h:100, type:'terrace' },
      { id:'bal1',    label:'Balcony 1',     dim:"14'×8'",  x:165, y:320, w:155, h:100, type:'balcony' },
      { id:'servant', label:'Servant Rm',    dim:"12'×10'", x:10,  y:420, w:155, h:90,  type:'utility' },
      { id:'util',    label:'Utility',       dim:"10'×8'",  x:165, y:420, w:155, h:90,  type:'utility' },
      // Col B
      { id:'dining',  label:'Dining Area',   dim:"22'×18'", x:320, y:10,  w:190, h:160, type:'dining'  },
      { id:'kitchen', label:'Kitchen',       dim:"20'×16'", x:320, y:170, w:190, h:150, type:'kitchen' },
      { id:'wine',    label:'Wine Cellar',   dim:"12'×10'", x:320, y:320, w:95,  h:50,  type:'wine'    },
      { id:'foyer',   label:'Grand Foyer',   dim:"14'×12'", x:415, y:320, w:95,  h:50,  type:'foyer'   },
      { id:'gym',     label:'Private Gym',   dim:"18'×14'", x:320, y:370, w:190, h:140, type:'gym'     },
      // Col C balcony (full width)
      { id:'bal2',    label:'Balcony 2',     dim:"14'×7'",  x:510, y:10,  w:240, h:60,  type:'balcony' },
      // Col C left  x=510..680  w=170
      { id:'mbed',    label:'Master Bed',    dim:"24'×20'", x:510, y:70,  w:170, h:100, type:'bedroom' },
      { id:'bed2',    label:'Bedroom 2',     dim:"18'×16'", x:510, y:170, w:170, h:100, type:'bedroom' },
      { id:'bed3',    label:'Bedroom 3',     dim:"18'×16'", x:510, y:270, w:170, h:100, type:'bedroom' },
      { id:'bed4',    label:'Bedroom 4',     dim:"16'×14'", x:510, y:370, w:170, h:70,  type:'bedroom' },
      { id:'bed5',    label:'Bedroom 5',     dim:"16'×14'", x:510, y:440, w:170, h:70,  type:'bedroom' },
      // Col C right  x=680..750  w=70
      { id:'mbath',   label:'M.Bath',        dim:"14'×10'", x:680, y:70,  w:70,  h:100, type:'bathroom'},
      { id:'bath2',   label:'Bath 2',        dim:"10'×6'",  x:680, y:170, w:70,  h:100, type:'bathroom'},
      { id:'bath3',   label:'Bath 3',        dim:"10'×6'",  x:680, y:270, w:70,  h:100, type:'bathroom'},
      { id:'bath4',   label:'Bath 4',        dim:"9'×6'",   x:680, y:370, w:70,  h:70,  type:'bathroom'},
      { id:'wc',      label:'WC',            dim:"5'×4'",   x:680, y:440, w:70,  h:70,  type:'bathroom'},
    ],
    legend: 'Carpet Area: 4,500–5,500 sq ft',
  },
};

const ROOM_INFO = {
  balcony: 'Private outdoor space with scenic views',
  living:  'Grand central space with premium finishes',
  bedroom: 'Spacious with walk-in wardrobe provision',
  bathroom:'Imported fittings, anti-skid marble',
  kitchen: 'German modular kitchen, granite countertop',
  dining:  'Dedicated dining adjacent to kitchen',
  utility: 'Functional storage / service space',
  foyer:   'Grand entry with video door phone',
  theater: 'Acoustic-treated private home cinema',
  pool:    'Private rooftop infinity pool',
  gym:     'Fully equipped private gymnasium',
  terrace: 'Open sky terrace garden with landscaping',
  wine:    'Climate-controlled wine cellar',
};

const ROOM_EMOJI = {
  balcony:'🌿', living:'🛋', bedroom:'🛏', bathroom:'🚿', kitchen:'🍳',
  dining:'🪑',  utility:'📦', foyer:'🚪',  theater:'🎬',  pool:'💧',
  gym:'💪',     terrace:'🌳', wine:'🍷',
};

// Corner bracket accent shown on hover
function Corners({ r }) {
  const arm = 11;
  const paths = [
    `M${r.x+2},${r.y+2+arm} L${r.x+2},${r.y+2} L${r.x+2+arm},${r.y+2}`,
    `M${r.x+r.w-2-arm},${r.y+2} L${r.x+r.w-2},${r.y+2} L${r.x+r.w-2},${r.y+2+arm}`,
    `M${r.x+2},${r.y+r.h-2-arm} L${r.x+2},${r.y+r.h-2} L${r.x+2+arm},${r.y+r.h-2}`,
    `M${r.x+r.w-2-arm},${r.y+r.h-2} L${r.x+r.w-2},${r.y+r.h-2} L${r.x+r.w-2},${r.y+r.h-2-arm}`,
  ];
  return (
    <>{paths.map((d, i) => (
      <motion.path key={i} d={d} fill="none" stroke="#C9A96E" strokeWidth={2}
        strokeLinecap="round"
        initial={{ pathLength:0, opacity:0 }}
        animate={{ pathLength:1, opacity:1 }}
        transition={{ duration:0.2, delay:i*0.03 }}
      />
    ))}</>
  );
}

function RoomFurniture({ room, isHov }) {
  const inset = 12;
  const x = room.x + inset;
  const y = room.y + inset;
  const w = Math.max(0, room.w - inset * 2);
  const h = Math.max(0, room.h - inset * 2);
  const stroke = isHov ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.25)';
  const fill = isHov ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.03)';

  if (w < 36 || h < 30) return null;

  if (room.type === 'bedroom') {
    return (
      <g style={{ pointerEvents:'none' }}>
        <rect x={x + w * 0.12} y={y + h * 0.15} width={w * 0.76} height={h * 0.58} rx={3} fill={fill} stroke={stroke} strokeWidth={0.8}/>
        <rect x={x + w * 0.18} y={y + h * 0.2} width={w * 0.24} height={h * 0.12} rx={2} fill="none" stroke={stroke} strokeWidth={0.7}/>
        <rect x={x + w * 0.58} y={y + h * 0.2} width={w * 0.24} height={h * 0.12} rx={2} fill="none" stroke={stroke} strokeWidth={0.7}/>
      </g>
    );
  }

  if (room.type === 'living') {
    return (
      <g style={{ pointerEvents:'none' }}>
        <rect x={x + w * 0.08} y={y + h * 0.58} width={w * 0.55} height={h * 0.22} rx={4} fill={fill} stroke={stroke} strokeWidth={0.8}/>
        <rect x={x + w * 0.12} y={y + h * 0.5} width={w * 0.47} height={h * 0.1} rx={3} fill="none" stroke={stroke} strokeWidth={0.7}/>
        <rect x={x + w * 0.72} y={y + h * 0.22} width={w * 0.2} height={h * 0.38} rx={2} fill="none" stroke={stroke} strokeWidth={0.8}/>
      </g>
    );
  }

  if (room.type === 'dining') {
    return (
      <g style={{ pointerEvents:'none' }}>
        <ellipse cx={x + w * 0.5} cy={y + h * 0.5} rx={w * 0.23} ry={h * 0.16} fill={fill} stroke={stroke} strokeWidth={0.8}/>
        <circle cx={x + w * 0.5} cy={y + h * 0.24} r={Math.min(8, w * 0.06)} fill="none" stroke={stroke} strokeWidth={0.7}/>
        <circle cx={x + w * 0.74} cy={y + h * 0.5} r={Math.min(8, w * 0.06)} fill="none" stroke={stroke} strokeWidth={0.7}/>
        <circle cx={x + w * 0.5} cy={y + h * 0.76} r={Math.min(8, w * 0.06)} fill="none" stroke={stroke} strokeWidth={0.7}/>
        <circle cx={x + w * 0.26} cy={y + h * 0.5} r={Math.min(8, w * 0.06)} fill="none" stroke={stroke} strokeWidth={0.7}/>
      </g>
    );
  }

  if (room.type === 'kitchen') {
    return (
      <g style={{ pointerEvents:'none' }}>
        <rect x={x + w * 0.05} y={y + h * 0.05} width={w * 0.9} height={h * 0.12} fill={fill} stroke={stroke} strokeWidth={0.8}/>
        <rect x={x + w * 0.72} y={y + h * 0.05} width={w * 0.23} height={h * 0.8} fill="none" stroke={stroke} strokeWidth={0.8}/>
        <circle cx={x + w * 0.2} cy={y + h * 0.11} r={Math.min(5, w * 0.04)} fill="none" stroke={stroke} strokeWidth={0.7}/>
        <circle cx={x + w * 0.31} cy={y + h * 0.11} r={Math.min(5, w * 0.04)} fill="none" stroke={stroke} strokeWidth={0.7}/>
      </g>
    );
  }

  if (room.type === 'bathroom') {
    return (
      <g style={{ pointerEvents:'none' }}>
        <ellipse cx={x + w * 0.35} cy={y + h * 0.7} rx={w * 0.18} ry={h * 0.13} fill="none" stroke={stroke} strokeWidth={0.8}/>
        <rect x={x + w * 0.58} y={y + h * 0.18} width={w * 0.28} height={h * 0.2} rx={2} fill={fill} stroke={stroke} strokeWidth={0.8}/>
      </g>
    );
  }

  if (room.type === 'foyer') {
    return (
      <g style={{ pointerEvents:'none' }}>
        <rect x={x + w * 0.2} y={y + h * 0.35} width={w * 0.6} height={h * 0.14} rx={2} fill={fill} stroke={stroke} strokeWidth={0.8}/>
      </g>
    );
  }

  if (room.type === 'theater') {
    return (
      <g style={{ pointerEvents:'none' }}>
        <rect x={x + w * 0.2} y={y + h * 0.12} width={w * 0.6} height={h * 0.14} fill="none" stroke={stroke} strokeWidth={0.8}/>
        <rect x={x + w * 0.2} y={y + h * 0.46} width={w * 0.6} height={h * 0.12} rx={2} fill={fill} stroke={stroke} strokeWidth={0.8}/>
        <rect x={x + w * 0.2} y={y + h * 0.66} width={w * 0.6} height={h * 0.12} rx={2} fill={fill} stroke={stroke} strokeWidth={0.8}/>
      </g>
    );
  }

  if (room.type === 'balcony' || room.type === 'terrace') {
    return (
      <g style={{ pointerEvents:'none' }}>
        <circle cx={x + w * 0.22} cy={y + h * 0.55} r={Math.min(7, w * 0.08)} fill="none" stroke={stroke} strokeWidth={0.8}/>
        <circle cx={x + w * 0.5} cy={y + h * 0.45} r={Math.min(7, w * 0.08)} fill="none" stroke={stroke} strokeWidth={0.8}/>
        <circle cx={x + w * 0.78} cy={y + h * 0.55} r={Math.min(7, w * 0.08)} fill="none" stroke={stroke} strokeWidth={0.8}/>
      </g>
    );
  }

  if (room.type === 'pool') {
    return (
      <g style={{ pointerEvents:'none' }}>
        <path d={`M${x + w * 0.08},${y + h * 0.45} C${x + w * 0.2},${y + h * 0.3} ${x + w * 0.32},${y + h * 0.6} ${x + w * 0.44},${y + h * 0.45} C${x + w * 0.56},${y + h * 0.3} ${x + w * 0.68},${y + h * 0.6} ${x + w * 0.8},${y + h * 0.45}`} fill="none" stroke={stroke} strokeWidth={0.9}/>
      </g>
    );
  }

  if (room.type === 'gym') {
    return (
      <g style={{ pointerEvents:'none' }}>
        <line x1={x + w * 0.22} y1={y + h * 0.5} x2={x + w * 0.78} y2={y + h * 0.5} stroke={stroke} strokeWidth={1.1}/>
        <rect x={x + w * 0.16} y={y + h * 0.41} width={w * 0.06} height={h * 0.18} fill="none" stroke={stroke} strokeWidth={0.8}/>
        <rect x={x + w * 0.78} y={y + h * 0.41} width={w * 0.06} height={h * 0.18} fill="none" stroke={stroke} strokeWidth={0.8}/>
      </g>
    );
  }

  if (room.type === 'utility' || room.type === 'wine') {
    const isStair = /stair/i.test(room.label);
    const isPorch = /porch|parking/i.test(room.label);
    if (isStair) {
      return (
        <g style={{ pointerEvents:'none' }}>
          {[0,1,2,3,4].map((step) => (
            <line
              key={step}
              x1={x + w * 0.15 + step * (w * 0.12)}
              y1={y + h * 0.2 + step * (h * 0.1)}
              x2={x + w * 0.8}
              y2={y + h * 0.2 + step * (h * 0.1)}
              stroke={stroke}
              strokeWidth={0.7}
            />
          ))}
        </g>
      );
    }
    if (isPorch) {
      return (
        <g style={{ pointerEvents:'none' }}>
          <rect x={x + w * 0.18} y={y + h * 0.16} width={w * 0.64} height={h * 0.68} rx={4} fill="none" stroke={stroke} strokeWidth={0.8}/>
          <line x1={x + w * 0.5} y1={y + h * 0.16} x2={x + w * 0.5} y2={y + h * 0.84} stroke={stroke} strokeWidth={0.6}/>
        </g>
      );
    }
  }

  return null;
}

export default function FloorPlanMap({ unitId, plansOverride }) {
  const [hovered,  setHovered]  = useState(null);
  const [scanning, setScanning] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const prevId = useRef(null);

  const mergedPlans = plansOverride ? { ...PLANS, ...plansOverride } : PLANS;
  const plan = mergedPlans[unitId] || mergedPlans['2BHK'];
  const [,,vw,vh] = plan.viewBox.split(' ').map(Number);
  const baseRooms = plan.rooms || [];
  const coverage = (() => {
    if (!baseRooms.length) return 1;
    const minX = Math.min(...baseRooms.map((r) => r.x));
    const minY = Math.min(...baseRooms.map((r) => r.y));
    const maxX = Math.max(...baseRooms.map((r) => r.x + r.w));
    const maxY = Math.max(...baseRooms.map((r) => r.y + r.h));
    const occupied = Math.max(1, (maxX - minX) * (maxY - minY));
    const canvas = Math.max(1, (vw - 20) * (vh - 20));
    return occupied / canvas;
  })();

  const shouldAutoFit = plan.autoFit !== false && coverage < 0.9;
  const rooms = (() => {
    if (!shouldAutoFit || !baseRooms.length) return baseRooms;

    const minX = Math.min(...baseRooms.map((r) => r.x));
    const minY = Math.min(...baseRooms.map((r) => r.y));
    const maxX = Math.max(...baseRooms.map((r) => r.x + r.w));
    const maxY = Math.max(...baseRooms.map((r) => r.y + r.h));
    const srcW = Math.max(1, maxX - minX);
    const srcH = Math.max(1, maxY - minY);

    const pad = 14;
    const dstW = Math.max(1, vw - pad * 2);
    const dstH = Math.max(1, vh - pad * 2);
    const scale = Math.min(dstW / srcW, dstH / srcH);

    const usedW = srcW * scale;
    const usedH = srcH * scale;
    const offX = pad + (dstW - usedW) / 2;
    const offY = pad + (dstH - usedH) / 2;

    return baseRooms.map((r) => ({
      ...r,
      x: offX + (r.x - minX) * scale,
      y: offY + (r.y - minY) * scale,
      w: r.w * scale,
      h: r.h * scale,
    }));
  })();

  const hovRoom = hovered ? rooms.find(r => r.id === hovered) : null;
  const hasBlueprint = typeof plan.backgroundImage === 'string' && plan.backgroundImage.length > 0;

  useEffect(() => {
    if (prevId.current === unitId) return;
    prevId.current = unitId;
    setRevealed(false);
    setHovered(null);
    setScanning(true);
    const t = setTimeout(() => { setScanning(false); setRevealed(true); }, 1400);
    return () => clearTimeout(t);
  }, [unitId]);

  useEffect(() => {
    prevId.current = unitId;
    const t = setTimeout(() => { setScanning(false); setRevealed(true); }, 1400);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ userSelect:'none' }}>
      {/* Top bar */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <motion.div style={{ width:7, height:7, borderRadius:'50%', background:'#C9A96E' }}
            animate={{ opacity:[1,0.3,1] }} transition={{ repeat:Infinity, duration:1.6 }}/>
          <span style={{ color:'#C9A96E', fontSize:10, letterSpacing:'0.2em', fontFamily:'monospace', textTransform:'uppercase' }}>
            Interactive Floor Plan
          </span>
        </div>
        <span style={{ color:'rgba(255,255,255,0.3)', fontSize:10, fontFamily:'monospace' }}>
          {plan.legend}
        </span>
      </div>

      {/* SVG map */}
      <div style={{
        position:'relative', borderRadius:12, overflow:'hidden',
        border:'1px solid rgba(255,255,255,0.08)',
        background:'linear-gradient(135deg,#0b0b0f 0%,#10101a 100%)',
      }}>
        <svg width="100%" viewBox={plan.viewBox} style={{ display:'block' }}
          onMouseLeave={() => setHovered(null)}>
          <defs>
            <pattern id="gs" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0L0 0 0 20" fill="none" stroke="rgba(201,169,110,0.05)" strokeWidth="0.5"/>
            </pattern>
            <pattern id="gl" width="100" height="100" patternUnits="userSpaceOnUse">
              <rect width="100" height="100" fill="url(#gs)"/>
              <path d="M100 0L0 0 0 100" fill="none" stroke="rgba(201,169,110,0.10)" strokeWidth="0.8"/>
            </pattern>
            <linearGradient id="scanG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"  stopColor="#C9A96E" stopOpacity="0"/>
              <stop offset="50%" stopColor="#C9A96E" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#C9A96E" stopOpacity="0"/>
            </linearGradient>
          </defs>

          <rect width={vw} height={vh} fill="url(#gl)"/>
          {hasBlueprint && (
            <image
              href={plan.backgroundImage}
              x={10}
              y={10}
              width={vw - 20}
              height={vh - 20}
              preserveAspectRatio="xMidYMid meet"
              opacity={0.28}
            />
          )}

          {/* Outer boundary */}
          <motion.rect x={10} y={10} width={vw-20} height={vh-20} rx={3}
            fill="none" stroke="rgba(201,169,110,0.35)" strokeWidth={2}
            initial={{ opacity:0 }} animate={{ opacity: revealed ? 1 : 0 }}
            transition={{ duration:0.4 }}
          />

          {/* Rooms */}
          {rooms.map((room, i) => {
            const isHov = hovered === room.id;
            const s  = ROOM_STYLE[room.type] || ROOM_STYLE.utility;
            const fs = Math.min(13, Math.max(8, Math.min(room.w, room.h) / 8));
            const cx = room.x + room.w / 2;
            const showLabel = room.w > 45 && room.h > 28;
            const showDim   = room.w > 55 && room.h > 52;
            const labelY    = showDim ? room.y + room.h / 2 - 6 : room.y + room.h / 2;

            return (
              <g key={room.id} onMouseEnter={() => setHovered(room.id)} style={{ cursor:'crosshair' }}>
                <motion.rect
                  x={room.x+2} y={room.y+2} width={room.w-4} height={room.h-4} rx={2}
                  fill={isHov ? s.hover : s.base}
                  stroke={isHov ? '#C9A96E' : s.border}
                  strokeWidth={isHov ? 1.2 : 0.7}
                  initial={{ opacity:0 }}
                  animate={{ opacity: revealed ? 1 : 0 }}
                  transition={{ delay: i*0.03, duration:0.3 }}
                  style={{ transition:'fill 0.15s, stroke 0.15s' }}
                />
                <rect
                  x={room.x + 1.5}
                  y={room.y + 1.5}
                  width={room.w - 3}
                  height={room.h - 3}
                  rx={2}
                  fill="none"
                  stroke={isHov ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.35)'}
                  strokeWidth={0.7}
                  style={{ pointerEvents:'none' }}
                />
                <RoomFurniture room={room} isHov={isHov} />
                {isHov && <Corners r={room}/>}

                {showLabel && (
                  <motion.text x={cx} y={labelY}
                    textAnchor="middle" dominantBaseline="central"
                    fill={isHov ? s.label : 'rgba(255,255,255,0.45)'}
                    fontSize={fs} fontFamily="'Courier New',monospace"
                    fontWeight={isHov ? '700' : '400'} letterSpacing="0.3"
                    style={{ pointerEvents:'none', transition:'fill 0.15s' }}
                    initial={{ opacity:0 }}
                    animate={{ opacity: revealed ? 1 : 0 }}
                    transition={{ delay: i*0.03+0.12, duration:0.3 }}
                  >
                    {room.label}
                  </motion.text>
                )}

                {showDim && (
                  <motion.text x={cx} y={room.y + room.h / 2 + 8}
                    textAnchor="middle" dominantBaseline="central"
                    fill={isHov ? 'rgba(201,169,110,0.85)' : 'rgba(255,255,255,0.18)'}
                    fontSize={Math.max(7, fs-1)} fontFamily="'Courier New',monospace"
                    style={{ pointerEvents:'none', transition:'fill 0.15s' }}
                    initial={{ opacity:0 }}
                    animate={{ opacity: revealed ? 1 : 0 }}
                    transition={{ delay: i*0.03+0.22, duration:0.3 }}
                  >
                    {room.dim}
                  </motion.text>
                )}
              </g>
            );
          })}

          {/* Entry dot */}
          {revealed && (() => {
            const f = rooms.find(r => r.type === 'foyer');
            if (!f) return null;
            return (
              <g style={{ pointerEvents:'none' }}>
                <circle cx={f.x+f.w/2} cy={f.y+f.h-7} r={3.5} fill="#C9A96E" opacity={0.8}/>
                <text x={f.x+f.w/2} y={f.y+f.h-7}
                  textAnchor="middle" dominantBaseline="central"
                  fill="#0a0a0f" fontSize={5} fontFamily="monospace" fontWeight="bold">↑</text>
              </g>
            );
          })()}

          {/* Scan */}
          {scanning && (
            <motion.g>
              <motion.rect x={0} y={0} width={vw} fill="rgba(201,169,110,0.02)"
                initial={{ height:0 }} animate={{ height:vh }}
                transition={{ duration:1.4, ease:'linear' }}/>
              <motion.rect x={0} y={0} width={vw} height={28} fill="url(#scanG)"
                initial={{ y:-28 }} animate={{ y:vh }}
                transition={{ duration:1.4, ease:'linear' }}/>
            </motion.g>
          )}

          {/* Compass */}
          <motion.g transform={`translate(${vw-36},${vh-36})`}
            initial={{ opacity:0 }} animate={{ opacity: revealed ? 0.6 : 0 }}
            transition={{ delay:1 }}>
            <circle cx={0} cy={0} r={15} fill="none" stroke="rgba(201,169,110,0.3)" strokeWidth={0.7}/>
            <line x1={0} y1={-11} x2={0} y2={11} stroke="rgba(201,169,110,0.4)" strokeWidth={0.7}/>
            <line x1={-11} y1={0} x2={11} y2={0} stroke="rgba(201,169,110,0.4)" strokeWidth={0.7}/>
            <polygon points="0,-11 2.2,-4.5 0,-6.5 -2.2,-4.5" fill="#C9A96E"/>
            <polygon points="0,11 2.2,4.5 0,6.5 -2.2,4.5" fill="rgba(201,169,110,0.35)"/>
            <text x={0} y={-14} textAnchor="middle" fill="#C9A96E" fontSize={6} fontFamily="monospace">N</text>
          </motion.g>

          {/* Scale */}
          <motion.g transform={`translate(18,${vh-20})`}
            initial={{ opacity:0 }} animate={{ opacity: revealed ? 0.45 : 0 }}
            transition={{ delay:1.1 }}>
            <line x1={0} y1={0} x2={48} y2={0} stroke="#C9A96E" strokeWidth={0.8}/>
            <line x1={0} y1={-3} x2={0} y2={3} stroke="#C9A96E" strokeWidth={0.8}/>
            <line x1={48} y1={-3} x2={48} y2={3} stroke="#C9A96E" strokeWidth={0.8}/>
            <text x={24} y={-5} textAnchor="middle" fill="rgba(201,169,110,0.7)" fontSize={6} fontFamily="monospace">10 ft</text>
          </motion.g>
        </svg>

        {/* Scanning overlay */}
        <AnimatePresence>
          {scanning && (
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
              style={{ position:'absolute', inset:0, display:'flex', alignItems:'center',
                       justifyContent:'center', pointerEvents:'none' }}>
              <div style={{ textAlign:'center' }}>
                <motion.span style={{ color:'#C9A96E', fontSize:10, letterSpacing:'0.25em', fontFamily:'monospace' }}
                  animate={{ opacity:[1,0.35,1] }} transition={{ repeat:Infinity, duration:1 }}>
                  RENDERING FLOOR PLAN
                </motion.span>
                <div style={{ display:'flex', gap:5, justifyContent:'center', marginTop:8 }}>
                  {[0,1,2].map(i => (
                    <motion.div key={i} style={{ width:5, height:5, borderRadius:'50%', background:'#C9A96E' }}
                      animate={{ opacity:[0.2,1,0.2] }}
                      transition={{ repeat:Infinity, duration:0.9, delay:i*0.3 }}/>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Hover info */}
      <AnimatePresence>
        {hovRoom && (
          <motion.div initial={{ opacity:0, y:5 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:5 }}
            transition={{ duration:0.15 }}
            style={{ marginTop:10, padding:'10px 14px', borderRadius:10,
                     border:'1px solid rgba(201,169,110,0.2)', background:'rgba(201,169,110,0.04)',
                     display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ width:34, height:34, borderRadius:8, flexShrink:0,
                          background:'rgba(201,169,110,0.1)', border:'1px solid rgba(201,169,110,0.2)',
                          display:'flex', alignItems:'center', justifyContent:'center', fontSize:14 }}>
              {ROOM_EMOJI[hovRoom.type] || '◻'}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
                <span style={{ color:'#fff', fontSize:13, fontWeight:500 }}>{hovRoom.label}</span>
                <span style={{ color:'#C9A96E', fontSize:10, fontFamily:'monospace',
                               padding:'2px 7px', background:'rgba(201,169,110,0.1)',
                               borderRadius:4, border:'1px solid rgba(201,169,110,0.2)' }}>
                  {hovRoom.dim}
                </span>
              </div>
              <p style={{ color:'rgba(255,255,255,0.4)', fontSize:11, fontFamily:'monospace', margin:'3px 0 0' }}>
                {ROOM_INFO[hovRoom.type] || ''}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <motion.div initial={{ opacity:0 }} animate={{ opacity: revealed ? 1 : 0 }}
        transition={{ delay:1.2 }}
        style={{ display:'flex', flexWrap:'wrap', gap:'6px 18px', marginTop:10 }}>
        {[
          { type:'living',   label:'Living / Dining' },
          { type:'bedroom',  label:'Bedrooms'         },
          { type:'bathroom', label:'Bathrooms'         },
          { type:'kitchen',  label:'Kitchen'           },
          { type:'balcony',  label:'Balcony / Terrace' },
          { type:'utility',  label:'Utility / Service' },
        ].map(({ type, label }) => {
          const s = ROOM_STYLE[type];
          return (
            <div key={type} style={{ display:'flex', alignItems:'center', gap:5 }}>
              <div style={{ width:9, height:9, borderRadius:2,
                            background:s.hover, border:`1px solid ${s.border}` }}/>
              <span style={{ color:'rgba(255,255,255,0.35)', fontSize:10, fontFamily:'monospace' }}>{label}</span>
            </div>
          );
        })}
      </motion.div>

      <p style={{ color:'rgba(255,255,255,0.2)', fontSize:10, fontFamily:'monospace', marginTop:5 }}>
        ↗ hover any room to explore dimensions
      </p>
    </div>
  );
}
