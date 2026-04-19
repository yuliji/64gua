/** 分宫卦象次序（与次序歌一致），闪卡按「卦象组合 + 卦名用字」拆分 */
export interface Hexagram {
  /** 1–64 */
  index: number;
  name: string;
  /** 正面：上卦·下卦结构，八纯卦为「某为」 */
  face: string;
  /** 反面：卦名专用字（可能一至二字） */
  back: string;
  baikeUrl: string;
}

export const HEXAGRAMS: Hexagram[] = [
  { index: 1, name: "乾为天", face: "乾为", back: "天", baikeUrl: "https://baike.baidu.com/item/%E4%B9%BE%E4%B8%BA%E5%A4%A9/9771526" },
  { index: 2, name: "天风姤", face: "天风", back: "姤", baikeUrl: "https://baike.baidu.com/item/%E5%A4%A9%E9%A3%8E%E5%A7%A4/2234483" },
  { index: 3, name: "天山遁", face: "天山", back: "遁", baikeUrl: "https://baike.baidu.com/item/%E5%A4%A9%E5%B1%B1%E9%81%81/4500831" },
  { index: 4, name: "天地否", face: "天地", back: "否", baikeUrl: "https://baike.baidu.com/item/%E5%90%A6/1863418" },
  { index: 5, name: "风地观", face: "风地", back: "观", baikeUrl: "https://baike.baidu.com/item/%E9%A3%8E%E5%9C%B0%E8%A7%82/5153259" },
  { index: 6, name: "山地剥", face: "山地", back: "剥", baikeUrl: "https://baike.baidu.com/item/%E5%B1%B1%E5%9C%B0%E5%89%A5/533349" },
  { index: 7, name: "火地晋", face: "火地", back: "晋", baikeUrl: "https://baike.baidu.com/item/%E7%81%AB%E5%9C%B0%E6%99%8B/9514725" },
  { index: 8, name: "火天大有", face: "火天", back: "大有", baikeUrl: "https://baike.baidu.com/item/%E7%81%AB%E5%A4%A9%E5%A4%A7%E6%9C%89/10793137" },

  { index: 9, name: "坎为水", face: "坎为", back: "水", baikeUrl: "https://baike.baidu.com/item/%E5%9D%8E%E4%B8%BA%E6%B0%B4/9511440" },
  { index: 10, name: "水泽节", face: "水泽", back: "节", baikeUrl: "https://baike.baidu.com/item/%E6%B0%B4%E6%B3%BD%E8%8A%82/9915965" },
  { index: 11, name: "水雷屯", face: "水雷", back: "屯", baikeUrl: "https://baike.baidu.com/item/%E6%B0%B4%E9%9B%B7%E5%B1%AF/9456346" },
  { index: 12, name: "水火既济", face: "水火", back: "既济", baikeUrl: "https://baike.baidu.com/item/%E6%B0%B4%E7%81%AB%E6%97%A2%E6%B5%8E/10711094" },
  { index: 13, name: "泽火革", face: "泽火", back: "革", baikeUrl: "https://baike.baidu.com/item/%E6%B3%BD%E7%81%AB%E9%9D%A9/9711339" },
  { index: 14, name: "雷火丰", face: "雷火", back: "丰", baikeUrl: "https://baike.baidu.com/item/%E9%9B%B7%E7%81%AB%E4%B8%B0/2535206" },
  { index: 15, name: "地火明夷", face: "地火", back: "明夷", baikeUrl: "https://baike.baidu.com/item/%E5%9C%B0%E7%81%AB%E6%98%8E%E5%A4%B7/5242306" },
  { index: 16, name: "地水师", face: "地水", back: "师", baikeUrl: "https://baike.baidu.com/item/%E5%9C%B0%E6%B0%B4%E5%B8%88/9458183" },

  { index: 17, name: "艮为山", face: "艮为", back: "山", baikeUrl: "https://baike.baidu.com/item/%E8%89%AE%E4%B8%BA%E5%B1%B1/9713001" },
  { index: 18, name: "山火贲", face: "山火", back: "贲", baikeUrl: "https://baike.baidu.com/item/%E5%B1%B1%E7%81%AB%E8%B4%B2/6417623" },
  { index: 19, name: "山天大畜", face: "山天", back: "大畜", baikeUrl: "https://baike.baidu.com/item/%E5%A4%A7%E7%95%9C/2308414" },
  { index: 20, name: "山泽损", face: "山泽", back: "损", baikeUrl: "https://baike.baidu.com/item/%E5%B1%B1%E6%B3%BD%E6%8D%9F/9434279" },
  { index: 21, name: "火泽睽", face: "火泽", back: "睽", baikeUrl: "https://baike.baidu.com/item/%E7%81%AB%E6%B3%BD%E7%9D%BD/9515870" },
  { index: 22, name: "天泽履", face: "天泽", back: "履", baikeUrl: "https://baike.baidu.com/item/%E5%A4%A9%E6%B3%BD%E5%B1%A5/2233108" },
  { index: 23, name: "风泽中孚", face: "风泽", back: "中孚", baikeUrl: "https://baike.baidu.com/item/%E9%A3%8E%E6%B3%BD%E4%B8%AD%E5%AD%9A/9916733" },
  { index: 24, name: "风山渐", face: "风山", back: "渐", baikeUrl: "https://baike.baidu.com/item/%E9%A3%8E%E5%B1%B1%E6%B8%90/9713068" },

  { index: 25, name: "震为雷", face: "震为", back: "雷", baikeUrl: "https://baike.baidu.com/item/%E9%9C%87%E4%B8%BA%E9%9B%B7/9712421" },
  { index: 26, name: "雷地豫", face: "雷地", back: "豫", baikeUrl: "https://baike.baidu.com/item/%E9%9B%B7%E5%9C%B0%E8%B1%AB/9461431" },
  { index: 27, name: "雷水解", face: "雷水", back: "解", baikeUrl: "https://baike.baidu.com/item/%E9%9B%B7%E6%B0%B4%E8%A7%A3/9516645" },
  { index: 28, name: "雷风恒", face: "雷风", back: "恒", baikeUrl: "https://baike.baidu.com/item/%E9%9B%B7%E9%A3%8E%E6%81%92/9513152" },
  { index: 29, name: "地风升", face: "地风", back: "升", baikeUrl: "https://baike.baidu.com/item/%E5%9C%B0%E9%A3%8E%E5%8D%87/2583305" },
  { index: 30, name: "水风井", face: "水风", back: "井", baikeUrl: "https://baike.baidu.com/item/%E6%B0%B4%E9%A3%8E%E4%BA%95/3562363" },
  { index: 31, name: "泽风大过", face: "泽风", back: "大过", baikeUrl: "https://baike.baidu.com/item/%E6%B3%BD%E9%A3%8E%E5%A4%A7%E8%BF%87/10703216" },
  { index: 32, name: "泽雷随", face: "泽雷", back: "随", baikeUrl: "https://baike.baidu.com/item/%E6%B3%BD%E9%9B%B7%E9%9A%8F/9461690" },

  { index: 33, name: "巽为风", face: "巽为", back: "风", baikeUrl: "https://baike.baidu.com/item/%E5%B7%BD%E4%B8%BA%E9%A3%8E/9913468" },
  { index: 34, name: "风天小畜", face: "风天", back: "小畜", baikeUrl: "https://baike.baidu.com/item/%E9%A3%8E%E5%A4%A9%E5%B0%8F%E7%95%9C/9459185" },
  { index: 35, name: "风火家人", face: "风火", back: "家人", baikeUrl: "https://baike.baidu.com/item/%E9%A3%8E%E7%81%AB%E5%AE%B6%E4%BA%BA/9515445" },
  { index: 36, name: "风雷益", face: "风雷", back: "益", baikeUrl: "https://baike.baidu.com/item/%E9%A3%8E%E9%9B%B7%E7%9B%8A/5794471" },
  { index: 37, name: "天雷无妄", face: "天雷", back: "无妄", baikeUrl: "https://baike.baidu.com/item/%E5%A4%A9%E9%9B%B7%E6%97%A0%E5%A6%84/2234148" },
  { index: 38, name: "火雷噬嗑", face: "火雷", back: "噬嗑", baikeUrl: "https://baike.baidu.com/item/%E7%81%AB%E9%9B%B7%E5%99%AC%E5%97%91/9462426" },
  { index: 39, name: "山雷颐", face: "山雷", back: "颐", baikeUrl: "https://baike.baidu.com/item/%E5%B1%B1%E9%9B%B7%E9%A2%90/9509778" },
  { index: 40, name: "山风蛊", face: "山风", back: "蛊", baikeUrl: "https://baike.baidu.com/item/%E8%9B%8A/5593667" },

  { index: 41, name: "离为火", face: "离为", back: "火", baikeUrl: "https://baike.baidu.com/item/%E7%A6%BB%E4%B8%BA%E7%81%AB/9512073" },
  { index: 42, name: "火山旅", face: "火山", back: "旅", baikeUrl: "https://baike.baidu.com/item/%E7%81%AB%E5%B1%B1%E6%97%85/9912731" },
  { index: 43, name: "火风鼎", face: "火风", back: "鼎", baikeUrl: "https://baike.baidu.com/item/%E7%81%AB%E9%A3%8E%E9%BC%8E/9712040" },
  { index: 44, name: "火水未济", face: "火水", back: "未济", baikeUrl: "https://baike.baidu.com/item/%E7%81%AB%E6%B0%B4%E6%9C%AA%E6%B5%8E/9918431" },
  { index: 45, name: "山水蒙", face: "山水", back: "蒙", baikeUrl: "https://baike.baidu.com/item/%E5%B1%B1%E6%B0%B4%E8%92%99/9456884" },
  { index: 46, name: "风水涣", face: "风水", back: "涣", baikeUrl: "https://baike.baidu.com/item/%E9%A3%8E%E6%B0%B4%E6%B6%A3/9915395" },
  { index: 47, name: "天水讼", face: "天水", back: "讼", baikeUrl: "https://baike.baidu.com/item/%E5%A4%A9%E6%B0%B4%E8%AE%BC/2234929" },
  { index: 48, name: "天火同人", face: "天火", back: "同人", baikeUrl: "https://baike.baidu.com/item/%E5%A4%A9%E7%81%AB%E5%90%8C%E4%BA%BA/1457745" },

  { index: 49, name: "坤为地", face: "坤为", back: "地", baikeUrl: "https://baike.baidu.com/item/%E5%9D%A4%E4%B8%BA%E5%9C%B0/9771542" },
  { index: 50, name: "地雷复", face: "地雷", back: "复", baikeUrl: "https://baike.baidu.com/item/%E5%9C%B0%E9%9B%B7%E5%A4%8D/9507477" },
  { index: 51, name: "地泽临", face: "地泽", back: "临", baikeUrl: "https://baike.baidu.com/item/%E5%9C%B0%E6%B3%BD%E4%B8%B4/5414366" },
  { index: 52, name: "地天泰", face: "地天", back: "泰", baikeUrl: "https://baike.baidu.com/item/%E5%9C%B0%E5%A4%A9%E6%B3%B0/5414765" },
  { index: 53, name: "雷天大壮", face: "雷天", back: "大壮", baikeUrl: "https://baike.baidu.com/item/%E9%9B%B7%E5%A4%A9%E5%A4%A7%E5%A3%AE/5662683" },
  { index: 54, name: "泽天夬", face: "泽天", back: "夬", baikeUrl: "https://baike.baidu.com/item/%E6%B3%BD%E5%A4%A9%E5%A4%AC/6240364" },
  { index: 55, name: "水天需", face: "水天", back: "需", baikeUrl: "https://baike.baidu.com/item/%E6%B0%B4%E5%A4%A9%E9%9C%80/9457327" },
  { index: 56, name: "水地比", face: "水地", back: "比", baikeUrl: "https://baike.baidu.com/item/%E6%B0%B4%E5%9C%B0%E6%AF%94/9458842" },

  { index: 57, name: "兑为泽", face: "兑为", back: "泽", baikeUrl: "https://baike.baidu.com/item/%E5%85%91%E4%B8%BA%E6%B3%BD/9914449" },
  { index: 58, name: "泽水困", face: "泽水", back: "困", baikeUrl: "https://baike.baidu.com/item/%E6%B3%BD%E6%B0%B4%E5%9B%B0/9710760" },
  { index: 59, name: "泽地萃", face: "泽地", back: "萃", baikeUrl: "https://baike.baidu.com/item/%E6%B3%BD%E5%9C%B0%E8%90%83/2905823" },
  { index: 60, name: "泽山咸", face: "泽山", back: "咸", baikeUrl: "https://baike.baidu.com/item/%E6%B3%BD%E5%B1%B1%E5%92%B8/9512290" },
  { index: 61, name: "水山蹇", face: "水山", back: "蹇", baikeUrl: "https://baike.baidu.com/item/%E6%B0%B4%E5%B1%B1%E8%B9%87/2253521" },
  { index: 62, name: "地山谦", face: "地山", back: "谦", baikeUrl: "https://baike.baidu.com/item/%E5%9C%B0%E5%B1%B1%E8%B0%A6/9461134" },
  { index: 63, name: "雷山小过", face: "雷山", back: "小过", baikeUrl: "https://baike.baidu.com/item/%E9%9B%B7%E5%B1%B1%E5%B0%8F%E8%BF%87/9917196" },
  { index: 64, name: "雷泽归妹", face: "雷泽", back: "归妹", baikeUrl: "https://baike.baidu.com/item/%E9%9B%B7%E6%B3%BD%E5%BD%92%E5%A6%B9/9911766" },
];
