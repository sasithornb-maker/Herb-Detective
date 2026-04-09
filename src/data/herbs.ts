import { Herb } from '../types';

export const HERB_DATA: Herb[] = [
  {
    id: "1",
    name: "ฟ้าทะลายโจร",
    scientificName: "Andrographis paniculata",
    properties: "แก้ไข้ แก้เจ็บคอ",
    partUsed: "ใบ/ทั้งต้นบนดิน",
    hints: {
      level1: "รสขมจัดมาก จนได้รับฉายาว่า ราชาแห่งความขม",
      level2: "ลำต้นเป็นสี่เหลี่ยม แตกกิ่งก้านมาก ใบเรียวปลายแหลม",
      level3: "ขึ้นต้นด้วย 'ฟ' เป็นสมุนไพรยอดฮิตในช่วงโควิด-19"
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d019cb0?q=80&w=500",
    category: "ระบบทางเดินหายใจ"
  },
  {
    id: "2",
    name: "ขมิ้นชัน",
    scientificName: "Curcuma longa",
    properties: "แก้ท้องอืด ท้องเฟ้อ",
    partUsed: "เหง้า",
    hints: {
      level1: "มีกลิ่นหอมเฉพาะตัว รสฝาดร้อนเล็กน้อย",
      level2: "เนื้อข้างในมีสีเหลืองส้มสดใส มักใช้ทำผงกะหรี่",
      level3: "ขึ้นต้นด้วย 'ข' นิยมนำมาพอกหน้าให้ผิวใส"
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d019cb0?q=80&w=500",
    category: "ระบบทางเดินอาหาร"
  },
  {
    id: "3",
    name: "กะเพรา",
    scientificName: "Ocimum tenuiflorum",
    properties: "ขับลม แก้ปวดท้อง",
    partUsed: "ใบ/ยอด",
    hints: {
      level1: "กลิ่นหอมฉุน รสเผ็ดร้อน",
      level2: "ใบมีขนอ่อนปกคลุม ขอบใบหยักคล้ายฟันเลื่อย",
      level3: "ขึ้นต้นด้วย 'ก' เป็นเมนูสิ้นคิดของคนไทย"
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d019cb0?q=80&w=500",
    category: "ระบบทางเดินอาหาร"
  },
  {
    id: "4",
    name: "บัวบก",
    scientificName: "Centella asiatica",
    properties: "แก้ช้ำใน ขับปัสสาวะ",
    partUsed: "ใบ/ทั้งต้น",
    hints: {
      level1: "รสขมเล็กน้อย กลิ่นเขียวสดชื่น",
      level2: "ใบรูปไตหรือรูปพัด ขอบใบหยักโค้งมน",
      level3: "ขึ้นต้นด้วย 'บ' เชื่อว่ากินแก้ช้ำในได้ดี"
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d019cb0?q=80&w=500",
    category: "บำรุงร่างกาย"
  },
  {
    id: "5",
    name: "กระชายขาว",
    scientificName: "Boesenbergia rotunda",
    properties: "บำรุงกำลัง แก้บิด",
    partUsed: "เหง้า",
    hints: {
      level1: "รสเผ็ดร้อนขม กลิ่นหอมฉุน",
      level2: "รากมีลักษณะเป็นพวงคล้ายนิ้วมือคน",
      level3: "ขึ้นต้นด้วย 'ก' ได้ฉายาว่า โสมไทย"
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d019cb0?q=80&w=500",
    category: "บำรุงร่างกาย"
  },
  {
    id: "6",
    name: "มะขามป้อม",
    scientificName: "Phyllanthus emblica",
    properties: "แก้ไอ ขับเสมหะ",
    partUsed: "ผล",
    hints: {
      level1: "รสเปรี้ยวอมฝาด แต่เมื่อดื่มน้ำตามจะมีรสหวานชุ่มคอ",
      level2: "ผลกลมเกลี้ยง สีเขียวอมเหลือง มีวิตามินซีสูงมาก",
      level3: "ขึ้นต้นด้วย 'ม' เป็นส่วนประกอบหลักในยาแก้ไอพฤกษา"
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d019cb0?q=80&w=500",
    category: "ระบบทางเดินหายใจ"
  },
  {
    id: "7",
    name: "รางจืด",
    scientificName: "Thunbergia laurifolia",
    properties: "ถอนพิษ แก้ไข้",
    partUsed: "ใบ/ราก",
    hints: {
      level1: "รสจืดเย็น",
      level2: "ไม้เลื้อย ดอกสีม่วงอ่อนรูปแตร",
      level3: "ขึ้นต้นด้วย 'ร' ได้ฉายาว่า ราชาแห่งการถอนพิษ"
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d019cb0?q=80&w=500",
    category: "ถอนพิษ"
  },
  {
    id: "8",
    name: "ว่านหางจระเข้",
    scientificName: "Aloe vera",
    properties: "รักษาแผลไฟไหม้ น้ำร้อนลวก",
    partUsed: "วุ้นจากใบ",
    hints: {
      level1: "วุ้นจืดเย็น ไม่มีกลิ่น",
      level2: "ใบหนาอวบน้ำ ขอบใบมีหนามแหลมคล้ายฟันเลื่อย",
      level3: "ขึ้นต้นด้วย 'ว' ชื่อเหมือนส่วนหนึ่งของสัตว์เลื้อยคลาน"
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d019cb0?q=80&w=500",
    category: "รักษาแผล"
  },
  {
    id: "9",
    name: "ตะไคร้",
    scientificName: "Cymbopogon citratus",
    properties: "ขับลม แก้ท้องอืด",
    partUsed: "ลำต้น/เหง้า",
    hints: {
      level1: "กลิ่นหอมซ่า สดชื่น รสเผ็ดปร่าเล็กน้อย",
      level2: "ใบยาวเรียวขอบใบคม ลำต้นรวมกันเป็นกอ",
      level3: "ขึ้นต้นด้วย 'ต' ใส่ในต้มยำกุ้งขาดไม่ได้เลย"
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d019cb0?q=80&w=500",
    category: "ระบบทางเดินอาหาร"
  },
  {
    id: "10",
    name: "อัญชัน",
    scientificName: "Clitoria ternatea",
    properties: "บำรุงสายตา แก้ผม r่วง",
    partUsed: "ดอก",
    hints: {
      level1: "รสจืด กลิ่นหอมอ่อนๆ",
      level2: "ดอกมีสีม่วงหรือสีน้ำเงินเข้ม รูปร่างคล้ายฝาหอย",
      level3: "ขึ้นต้นด้วย 'อ' คั้นน้ำมาเขียนคิ้วเด็กทารกได้"
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d019cb0?q=80&w=500",
    category: "บำรุงร่างกาย"
  }
];
