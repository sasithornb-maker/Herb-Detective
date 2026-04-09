export interface Herb {
  id: string;
  name: string;
  scientificName: string;
  properties: string; // สรรพคุณ
  partUsed: string;   // ส่วนที่ใช้
  hints: {
    level1: string;   // รสชาติ / กลิ่น
    level2: string;   // ลักษณะทางกายภาพ / ภาพบางส่วน (Text Description)
    level3: string;   // อักษรนำ / คำใบ้เจาะจง
  };
  image: string;      // URL รูปภาพ
  category: string;
}
