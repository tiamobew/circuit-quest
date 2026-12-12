'use strict';

const PARTS = {
  wire: ['สายไฟแนวนอน', [1, 3], 'M0 24H48'],
  wireV: ['สายไฟแนวตั้ง', [0, 2], 'M24 0V48'],
  bend: ['สายงอ', [0, 1], 'M24 0V24H48'],
  tee: ['ทางแยก', [0, 1, 3], 'M0 24H48 M24 0V24'],
  cross: ['จุดร่วมสี่ทาง', [0, 1, 2, 3], 'M0 24H48 M24 0V48', '<circle cx="24" cy="24" r="4" fill="currentColor"/>'],
  battery: ['ถ่านไฟฉาย', [1, 3], 'M0 24H20 M28 24H48 M20 17V31 M28 11V37', '<text x="31" y="15" fill="currentColor" font-size="10" stroke="none">+</text>'],
  bulb: ['หลอดไฟ', [1, 3], 'M0 24H13 M35 24H48 M17 17L31 31 M17 31L31 17', '<circle cx="24" cy="24" r="11"/>', '💡'],
  switch: ['สวิตช์', [1, 3], 'M0 24H12 M36 24H48 M12 24L36 24', '<circle cx="12" cy="24" r="2.5"/><circle cx="36" cy="24" r="2.5"/>'],
  metal: ['คลิปโลหะ', [1, 3], 'M0 24H10 M38 24H48 M10 24L16 17H35L38 24L34 31H15Z M17 24H31'],
  plastic: ['พลาสติก', [1, 3], 'M0 24H11 M37 24H48 M11 18H37V30H11Z M16 30L23 18 M24 30L31 18'],
  fan: ['พัดลม', [1, 3], 'M0 24H13 M35 24H48', '<circle cx="24" cy="24" r="11"/><text x="24" y="28" text-anchor="middle" font-size="10" fill="currentColor" stroke="none">M</text>', '🌀'],
  turbine: ['กังหันจำลอง', [1, 3], 'M0 24H13 M35 24H48', '<circle cx="24" cy="24" r="11"/><text x="24" y="28" text-anchor="middle" font-size="10" fill="currentColor" stroke="none">M</text>', '🌬️'],
  pump: ['เครื่องสูบน้ำ', [1, 3], 'M0 24H13 M35 24H48', '<circle cx="24" cy="24" r="11"/><text x="24" y="28" text-anchor="middle" font-size="10" fill="currentColor" stroke="none">M</text>', '💧']
};
PARTS.motor = ['มอเตอร์',...PARTS.fan.slice(1)];
const circuitParts = Object.keys(PARTS);
for (const letter of ['A','B','C','D','P']) PARTS['bulb' + letter] = ['หลอด ' + letter,...PARTS.bulb.slice(1)];
PARTS.wood = ['ไม้',...PARTS.plastic.slice(1)];
PARTS.graphite = ['ไส้ดินสอ',...PARTS.metal.slice(1)];
PARTS.buzzer = ['ออดไฟฟ้า',[1,3],'M0 24H13 M35 24H48 M13 17H35 A11 14 0 0 1 13 17 M20 29V36 M28 29V36','','🔔'];
const LOADS = Object.keys(PARTS).filter(key => PARTS[key][4]);
const examLetters = {bulbA:'A',bulbB:'B',bulbC:'C',bulbD:'D',bulbP:'P',wood:'ไม้',graphite:'ไส้',buzzer:'ออด'};
PARTS.pack = ['แบตเตอรี่', [], 'M0 24H11 M17 24H21 M27 24H31 M37 24H48 M11 17V31 M17 10V38 M21 17V31 M27 10V38 M31 17V31 M37 10V38'];
PARTS.open = ['สวิตช์เปิด', [], 'M0 24H12 M36 24H48 M12 24L32 12', PARTS.switch[3]];
const matches = [
  ['wire','สายไฟ','wire-image','เส้นตรงแทนสายไฟที่เชื่อมอุปกรณ์เข้าด้วยกัน'],
  ['bulb','หลอดไฟ','bulb-image','วงกลมมีกากบาทแทนหลอดไฟ'],
  ['battery','ถ่านไฟฉาย 1 ก้อน','battery-image','เส้นยาว–สั้นหนึ่งคู่แทนเซลล์ไฟฟ้า เส้นยาวคือขั้วบวก'],
  ['pack','แบตเตอรี่ 3 เซลล์','pack-image','เส้นยาว–สั้นหลายคู่แทนแบตเตอรี่ที่มีหลายเซลล์'],
  ['open','สวิตช์เปิด · OFF','open-image','หน้าสัมผัสแยกกัน ทำให้ทางเดินกระแสไฟฟ้าขาด'],
  ['switch','สวิตช์ปิด · ON','closed-image','หน้าสัมผัสแตะกัน กระแสจึงไหลได้เมื่อส่วนอื่นต่อครบ'],
  ['cross','จุดต่อสายไฟ','joint-image','จุดทึบที่ทางแยกแสดงว่าสายไฟเชื่อมกัน'],
  ['fan','มอเตอร์ไฟฟ้า','motor-image','วงกลมตัว M แทนมอเตอร์ เช่น มอเตอร์ในพัดลม']
];
const devicePictures = {
  'wire-image': '<i class="copper left"></i><i class="wire-coil"></i><i class="copper right"></i>',
  'bulb-image': '<i class="bulb-glass"><b></b></i><i class="bulb-base"></i>',
  'battery-image': '<i class="cell-body"><b>+</b></i>',
  'pack-image': '<i class="holder-edge"></i>' + '<i class="cell-body"><b>+</b></i>'.repeat(3),
  'open-image': '<i class="contact"></i><i class="contact"></i><i class="lever"></i>',
  'closed-image': '<i class="contact"></i><i class="contact"></i><i class="lever"></i>',
  'joint-image': '<i></i><i></i><b></b>',
  'motor-image': '<i class="motor-shaft"></i><i class="motor-case"><b></b></i>',
  'fan-image': '<i class="fan-stand"></i><i class="fan-cage"><b></b></i>',
  'turbine-image': '<i class="fan-stand"></i><i class="fan-cage"><b></b></i>',
  'pump-image': '<i class="pump-pipe"></i><i class="pump-case"></i>',
  'metal-image': '<i class="paper-clip"></i>',
  'buzzer-image': '🔔',
  'plastic-image': '<i class="plastic-strip"></i>'
};
const circuitPictures = {
  wire:'wire-image', wireV:'wire-image', bend:'wire-image', tee:'joint-image', cross:'joint-image',
  battery:'battery-image', bulb:'bulb-image', fan:'fan-image', turbine:'turbine-image',
  pump:'pump-image', motor:'motor-image', metal:'metal-image', plastic:'plastic-image'
};
const tile = (kind, rotation = 0) => ({kind, rotation});
const loop = {0:tile('bend',1), 1:tile('battery'), 2:tile('wire'), 3:tile('bend',2),
  6:tile('wire',1), 9:tile('wire',1), 12:tile('bend'), 13:tile('wire'), 14:tile('wire'), 15:tile('bend',3)};
const branch = {...loop, 6:tile('tee',1), 7:tile('wire'), 8:tile('wire'), 9:tile('tee',3)};
const openSwitch = {label:'สวิตช์ OFF',open:true};
const examQuestions = [
  {title:'เปิดสวิตช์แล้วเหลือกี่ดวง', pattern:{...branch,2:tile('bulbA'),7:tile('bulbB'),8:tile('switch'),13:tile('bulbC')},
   steps:[{label:'สวิตช์ ON'},openSwitch],
   task:'ต่อวงจรตามภาพจากมุมบนซ้าย ทดสอบเมื่อสวิตช์ ON แล้วสลับเป็น OFF และกดทดสอบอีกครั้ง',
   q:'เมื่อสวิตช์อยู่ที่ OFF เหลือหลอดใดสว่างบ้าง', answers:['ไม่สว่างเลย','เฉพาะ B','A และ C','A, B และ C'], key:2,
   explain:'สวิตช์ตัดแขนงของ B ส่วน A อยู่ในสายร่วมและ C ยังมีทางกลับถึงเซลล์ไฟฟ้า'},
  {title:'มอเตอร์อยู่นอกแขนงสวิตช์', pattern:{...branch,7:tile('bulbA'),8:tile('fan'),13:tile('bulbB'),14:tile('switch')},
   steps:[{label:'สวิตช์ ON'},openSwitch],
   task:'ต่อวงจรตามภาพ ทดสอบสวิตช์ทั้ง ON และ OFF แล้วสังเกตหลอด B และมอเตอร์',
   q:'เมื่อสวิตช์อยู่ที่ OFF อุปกรณ์ใดยังทำงาน', answers:['หลอด A และมอเตอร์','หลอด B และมอเตอร์','หลอด B เท่านั้น','ไม่มีอุปกรณ์ทำงาน'], key:0,
   explain:'หลอด A และมอเตอร์อยู่ในแขนงที่ยังปิดครบ ส่วนหลอด B อยู่ในแขนงที่สวิตช์ตัดออก'},
  {title:'มอเตอร์อยู่ในแขนงสวิตช์', pattern:{...branch,7:tile('bulbA'),8:tile('bulbB'),13:tile('fan'),14:tile('switch')},
   steps:[{label:'สวิตช์ ON'},openSwitch],
   task:'ต่อวงจรตามภาพ ทดสอบสวิตช์ทั้ง ON และ OFF แล้วเปรียบเทียบกับข้อที่แล้ว',
   q:'เมื่อสวิตช์อยู่ที่ OFF ผลต่างจากข้อที่แล้วอย่างไร', answers:['มอเตอร์ยังหมุนทั้งสองข้อ','มอเตอร์หยุดทั้งสองข้อ','มอเตอร์หมุนเฉพาะข้อนี้','มอเตอร์หยุดในข้อนี้ แต่หมุนในข้อที่แล้ว'], key:3,
   explain:'ข้อนี้มอเตอร์อยู่แขนงเดียวกับสวิตช์ จึงหยุดเมื่อเปิดสวิตช์ หลอด A และ B ยังอยู่ในแขนงปิด'},
  {title:'ไม้กับไส้ดินสอ', pattern:{...branch,7:tile('bulbA'),8:tile('wood'),13:tile('buzzer'),14:tile('graphite')},
   steps:[{label:'ทดสอบวัสดุทั้งสองแขนง'}],
   task:'วางไม้ในแขนงหลอด A และไส้ดินสอในแขนงออดตามภาพ จากนั้นกดทดสอบ',
   q:'ในแบบจำลองนี้หลอด A และออดทำงานอย่างไร', answers:['หลอดติด ออดดัง','หลอดดับ ออดดัง','หลอดติด ออดเงียบ','หลอดดับ ออดเงียบ'], key:1,
   explain:'ไม้แห้งทำให้แขนงหลอดไม่ครบ ส่วนไส้ดินสอที่มีแกรไฟต์นำไฟฟ้าได้ ในเกมจึงแสดงว่าออดทำงาน'},
  {title:'ถอดหลอดจากสายร่วม', pattern:{...branch,2:tile('bulbA'),7:tile('bulbB'),13:tile('bulbC'),14:tile('bulbD')},
   steps:[{label:'หลอดครบ'},...[['A',2],['B',7],['C',13],['D',14]].map(([letter,index])=>({label:'ถอด ' + letter,change:{[index]:null}}))],
   task:'ทดสอบตอนหลอดครบ จากนั้นใช้ยางลบถอดทีละดวง กดทดสอบ แล้วใส่ดวงเดิมคืนก่อนลองดวงถัดไป',
   q:'เมื่อถอดหลอดเพียงดวงเดียว ดวงใดทำให้หลอดที่เหลือดับทั้งหมด', answers:['หลอด A','หลอด B','หลอด C','หลอด D'], key:0,
   explain:'หลอด A อยู่ในสายร่วมของทั้งสองแขนง ถ้าถอด A กระแสในทุกแขนงจะขาดพร้อมกัน'},
  {title:'เลือกเส้นทางให้หลอด P สว่างขึ้น', pattern:{...loop,13:tile('bulbP'),14:tile('bulbA')},
   steps:[{label:'ทางที่มี A กับ P'},{label:'ทางที่มี P ดวงเดียว',change:{14:tile('wire')}}],
   task:'ทดสอบผังที่มี A และ P ก่อน แล้วเปลี่ยน A เป็นสายไฟแนวนอนและทดสอบซ้ำ สมมติว่าหลอดเหมือนกันและใช้แหล่งจ่ายเดิม',
   q:'หลอด P สว่างกว่าในเส้นทางใด', answers:['ทางที่มี A และ P ต่ออนุกรม','ทั้งสองทางเท่ากัน','ทางที่มี P ดวงเดียว','ทั้งสองทางหลอด P ดับ'], key:2,
   explain:'ในแบบจำลองหลอดเหมือนกัน แหล่งจ่ายเท่าเดิม เมื่อ P ต่อดวงเดียว ความต้านทานรวมต่ำกว่าตอนอนุกรมกับ A จึงสว่างกว่า'}
];
const stageSolutions = {
  bulb:{...loop,13:tile('bulb')},
  material:{...loop,13:tile('bulb'),14:tile('metal')},
  fan:{...loop,13:tile('fan'),14:tile('switch')},
  series:{...loop,13:tile('bulb'),14:tile('bulb')},
  parallel:{...branch,7:tile('bulb'),13:tile('bulb')},
  motors:{...branch,7:tile('turbine'),13:tile('pump')},
  repair:{...branch,7:null,13:tile('bulb')},
  final:{...branch,7:tile('bulb'),13:tile('bulb'),14:tile('fan')}
};
const assessmentQuiz = [
  {q:'ถ้ายกสวิตช์ขึ้นจนหน้าสัมผัสแยก หลอดไฟจะเป็นอย่างไร',answers:['ดับ เพราะวงจรเปิด','สว่างขึ้น','สว่างเท่าเดิม'],key:0},
  {q:'ถ้าถอดหลอดหนึ่งดวงในวงจรอนุกรม อีกดวงจะเป็นอย่างไร',answers:['ยังติด','ดับ เพราะเส้นทางขาด','สว่างขึ้น'],key:1},
  {q:'ถ้าถอดหลอดดวงหนึ่งในวงจรขนาน อีกดวงจะเป็นอย่างไร',answers:['ดับเสมอ','สว่างเท่าเดิมทุกกรณี','ยังติดได้เมื่อแขนงนั้นต่อครบ'],key:2}
];
const assessments = [
  {title:'หลอดไฟกับสวิตช์', type:'switch', pattern:{...loop,13:tile('bulb'),14:tile('switch')},
   task:'สร้างวงจรตามภาพให้หลอดไฟ 1 ดวงติดเมื่อสวิตช์อยู่ที่ ON',
   description:'เซลล์ไฟฟ้าหนึ่งเซลล์ หลอดไฟหนึ่งดวง และสวิตช์ปิดหนึ่งตัวต่ออยู่ในเส้นทางเดียว',
   explanation:'สวิตช์อยู่ในเส้นทางเดียวกับหลอดไฟ เมื่อปิดสวิตช์วงจรจึงครบและหลอดติด'},
  {title:'หลอดไฟสองดวงแบบอนุกรม', type:'series', pattern:{...loop,13:tile('bulb'),14:tile('bulb')},
   task:'สร้างวงจรตามภาพให้หลอดไฟ 2 ดวงอยู่บนเส้นทางเดียวกัน',
   description:'เซลล์ไฟฟ้าหนึ่งเซลล์และหลอดไฟสองดวงต่อเรียงกันในเส้นทางเดียว',
   explanation:'หลอดทั้งสองดวงอยู่บนเส้นทางเดียวกัน ถ้าถอดหนึ่งดวง อีกดวงจะดับ'},
  {title:'หลอดไฟสองดวงแบบขนาน', type:'parallel', pattern:{...branch,7:tile('bulb'),13:tile('bulb')},
   task:'สร้างวงจรตามภาพโดยแยกหลอดไฟ 2 ดวงให้อยู่คนละแขนง',
   description:'เซลล์ไฟฟ้าหนึ่งเซลล์ต่อกับทางแยกสองแขนง โดยมีหลอดไฟหนึ่งดวงในแต่ละแขนง',
   explanation:'หลอดสองดวงอยู่คนละแขนง ถอดหนึ่งดวงแล้วอีกแขนงยังเป็นวงจรปิดได้'}
];
const stages = [
  {title:'จับคู่สัญลักษณ์ไฟฟ้า', level:'ง่าย', setup:{}, tools:['pack','open','fan','bulb','cross','wire','switch','battery'],
   task:'ลากแผ่นสัญลักษณ์ไปวางใต้ภาพที่ตรงกัน หรือแตะแผ่นแล้วแตะช่องใต้ภาพ จับคู่ให้ครบ 8 ภาพ',
   lesson:'สายไฟใช้เส้นตรง หลอดไฟใช้วงกลมมีกากบาท เซลล์ไฟฟ้าใช้เส้นยาว–สั้นหนึ่งคู่ ส่วนแบตเตอรี่หลายเซลล์ใช้หลายคู่',
   hint:'สวิตช์เปิดจะมีช่องว่างในแผนภาพ สวิตช์ปิดมีเส้นเชื่อมตลอด จุดทึบแสดงจุดต่อสายไฟ และตัว M ใช้แทนมอเตอร์',
   q:'วาดสัญลักษณ์สายไฟ หลอดไฟ เซลล์ไฟฟ้า แบตเตอรี่ สวิตช์ทั้งสองสถานะ จุดต่อสายไฟ และมอเตอร์', goal:'match'},
  {title:'ปลุกหลอดไฟ', level:'ง่าย', setup:{...loop,13:null}, tools:['bulb','wire','bend','battery'],
   task:'วางหลอดไฟในช่องว่างแถวล่างให้เป็นวงจรปิด แล้วทดสอบให้หลอดสว่าง',
   lesson:'แบตเตอรี่เป็นแหล่งพลังงาน วงจรปิดมีทางต่อเนื่องจากขั้วหนึ่งผ่านหลอดไฟกลับไปยังอีกขั้ว',
   hint:'ช่องแถว 3 คอลัมน์ 2 ต้องใช้แผ่นรูปวงกลมมีกากบาท โดยต่อแนวนอน',
   q:'เมื่อดึงสายไฟออกหนึ่งเส้นจากวงจรหลอดไฟดวงเดียว จะเกิดอะไรขึ้น',
   answers:['หลอดไฟดับ เพราะวงจรเปิด','หลอดไฟสว่างขึ้น','หลอดไฟสว่างเท่าเดิม'], key:0, explain:'เมื่อทางเดินขาด กระแสไฟฟ้าจึงไม่ไหลผ่านหลอดไฟ', goal:'bulb'},
  {title:'นักสืบตัวนำ', level:'ง่าย', setup:{...loop,13:tile('bulb'),14:tile('plastic')}, tools:['metal','plastic','bulb','wire'],
   task:'ทดสอบพลาสติกก่อน แล้วเปลี่ยนเป็นคลิปโลหะและทดสอบอีกครั้ง',
   lesson:'โลหะทั่วไปเป็นตัวนำไฟฟ้า ส่วนพลาสติกแห้งเป็นฉนวนไฟฟ้า จึงใช้หุ้มสายไฟได้',
   hint:'เปลี่ยนวัสดุในแถว 3 คอลัมน์ 3 สังเกตหลอดไฟโดยใช้วงจรเดิม',
   q:'เหตุใดสายไฟจึงมีแกนโลหะและหุ้มด้วยพลาสติก',
   answers:['พลาสติกช่วยให้ไฟไหลผ่านด้านนอก','พลาสติกเป็นตัวนำเหมือนโลหะ','แกนโลหะนำไฟฟ้า ส่วนพลาสติกเป็นฉนวน'], key:2, explain:'กระแสไฟฟ้าไหลในแกนโลหะ ส่วนฉนวนช่วยกั้นการสัมผัสแกน', goal:'material'},
  {title:'เปิด–ปิดพัดลม', level:'ง่าย', setup:{...loop,13:null,14:null}, tools:['switch','fan','wire','bend'],
   task:'ต่อพัดลมกับสวิตช์ แล้วทดสอบทั้งตอนปิดสวิตช์และเปิดสวิตช์',
   lesson:'ปิดสวิตช์หมายถึงหน้าสัมผัสต่อกัน วงจรจึงปิด เปิดสวิตช์หมายถึงหน้าสัมผัสแยกออก วงจรจึงเปิด',
   hint:'วางพัดลมและสวิตช์ในช่องว่างสองช่องแถวล่าง กดทดสอบ แล้วกดสวิตช์ ON/OFF เพื่อดูพัดลมหยุด',
   q:'เมื่อเปิดสวิตช์ พัดลมในวงจรนี้หยุดเพราะอะไร',
   answers:['แบตเตอรี่หมดทันที','หน้าสัมผัสแยกออก ทำให้วงจรเปิด','พัดลมกลายเป็นฉนวน'], key:1, explain:'สวิตช์เปิดทำให้เส้นทางของกระแสขาด พัดลมจึงหยุด', goal:'fan'},
  {title:'ไฟสองดวงแบบอนุกรม', level:'ปานกลาง', setup:{0:loop[0],1:loop[1],3:loop[3],12:loop[12],15:loop[15]}, tools:['bulb','wire','bend'],
   task:'ต่อหลอดไฟสองดวงเรียงอยู่ในเส้นทางเดียว เติมสายให้วงจรปิด',
   lesson:'วงจรอนุกรมมีทางเดินเดียว หากถอดหลอดดวงหนึ่งออก วงจรเปิดและอีกดวงดับ',
   hint:'เติมสายที่ขาดให้เชื่อมครบทั้งสี่มุม แล้ววางหลอดสองดวงเรียงกันในแถวล่าง',
   q:'หากถอดหลอดหนึ่งดวงออกจากวงจรอนุกรม อีกดวงจะเป็นอย่างไร',
   answers:['ติดเหมือนเดิม','สว่างขึ้น','ดับ เพราะเส้นทางเดียวขาด'], key:2, explain:'หลอดทั้งสองอยู่ในทางเดียวกัน เมื่อทางขาด กระแสผ่านอีกดวงไม่ได้', goal:'series'},
  {title:'ไฟถนนแบบขนาน', level:'ปานกลาง', setup:{...branch,6:null,7:null,9:null,13:null}, tools:['tee','bulb','wire','bend'],
   task:'สร้างแขนงให้หลอดไฟสองดวงติดพร้อมกัน โดยแต่ละดวงอยู่คนละแขนง',
   lesson:'วงจรขนานมีหลายแขนง หากถอดหลอดในแขนงหนึ่ง อีกแขนงยังเป็นวงจรปิดได้',
   hint:'ใช้ทางแยกที่แถว 2 คอลัมน์ 1 และ 4 วางหลอดหนึ่งดวงในแถว 2 และอีกดวงในแถว 3',
   q:'ถ้าหลอดบนแขนงหนึ่งขาด อีกแขนงที่ต่อครบจะเป็นอย่างไร',
   answers:['หลอดในอีกแขนงยังติดได้','หลอดทุกดวงดับเสมอ','แบตเตอรี่จะสลับขั้ว'], key:0, explain:'แขนงที่ยังต่อถึงแบตเตอรี่ทั้งสองขั้วมีกระแสไหลได้', goal:'parallel'},
  {title:'กังหันและเครื่องสูบน้ำ', level:'ยาก', setup:{0:loop[0],1:loop[1],3:loop[3]}, tools:['turbine','pump','tee','wire','bend','switch'],
   task:'สร้างวงจรขนานให้มอเตอร์กังหันและเครื่องสูบน้ำทำงานคนละแขนง',
   lesson:'วงจรในด่านนี้ใช้มอเตอร์ขับกังหันให้หมุนและขับเครื่องสูบน้ำให้ทำงาน แต่ละเครื่องรับพลังงานจากแขนงของตนเอง',
   hint:'ใช้ผังเดียวกับด่านไฟถนน เติมมุมและสายที่ขาด วางกังหันกับเครื่องสูบน้ำแทนหลอดไฟ',
   q:'ถ้าต้องการให้เครื่องสูบน้ำทำงานต่อเมื่อถอดกังหัน ควรต่ออย่างไร',
   answers:['ต่อกังหันก่อนเครื่องสูบน้ำในเส้นทางเดียว','ต่อแยกคนละแขนงแบบขนาน','ต่อพลาสติกคั่นในแขนงเครื่องสูบน้ำ'], key:1, explain:'แขนงเครื่องสูบน้ำยังมีเส้นทางปิดของตัวเอง', goal:'motors'},
  {title:'แก้ไฟฟ้าลัดวงจร', level:'ยาก', setup:{...branch,13:tile('bulb')}, tools:['wire','bend','bulb','plastic','switch','tee'],
   task:'ทดสอบหาทางลัดที่ข้ามหลอดไฟ แล้วตัดทางลัดเพื่อให้หลอดติดอย่างปลอดภัยในเกม',
   lesson:'วงจรลัดเกิดเมื่อขั้วแหล่งจ่ายเชื่อมผ่านทางที่มีความต้านทานต่ำมาก กระแสอาจมากและทำให้ร้อน เกมจะตัดการจ่ายไฟเมื่อพบทางลัด',
   hint:'ทดสอบผังเดิม จากนั้นใช้ยางลบลบสายตรงที่จุด 1 ในแถว 2 แล้วทดสอบใหม่',
   q:'อะไรทำให้เกิดลัดวงจรในผังเดิม',
   answers:['หลอดไฟอยู่แถวล่าง','วงจรมีจุดแยกมากกว่าหนึ่งจุด','มีแขนงสายไฟล้วนเชื่อมขั้วแบตเตอรี่ทั้งสองขั้ว'], key:2, explain:'แขนงสายไฟล้วนเป็นเส้นทางความต้านทานต่ำที่เลี่ยงหลอดไฟ', goal:'repair'},
  {title:'ออกแบบสวนพลังไฟ', level:'ท้าทาย', setup:{}, tools:circuitParts,
   task:'ออกแบบวงจรจากกระดานเปล่า ให้หลอดไฟสองดวงอยู่คนละแขนง และต่อพัดลมอนุกรมกับหลอดไฟในแขนงใดแขนงหนึ่ง',
   lesson:'เริ่มจากวาดผัง กำหนดตำแหน่งแหล่งจ่ายและจุดแยก แล้วไล่เส้นทางจากขั้วหนึ่งผ่านโหลดกลับสู่อีกขั้ว',
   hint:'ใช้ผังไฟถนนแล้วแทนสายตรงในแขนงใดแขนงหนึ่งด้วยพัดลม ให้หลอดสองดวงอยู่คนละแขนงเหมือนเดิม',
   q:'เมื่อถอดหลอดที่ต่ออนุกรมกับพัดลมในแขนงเดียวกัน พัดลมจะเป็นอย่างไร',
   answers:['หยุด เพราะแขนงนั้นกลายเป็นวงจรเปิด','หมุนเร็วขึ้นทันที','ทำงานต่อได้เพราะอีกแขนงยังติด'], key:0, explain:'แขนงอื่นอาจทำงานต่อได้ แต่พัดลมอยู่ในแขนงเดียวกับหลอดที่ถูกถอด', goal:'final'},
  {title:'ทดลองอิสระ', level:'ห้องทดลอง', setup:{}, tools:circuitParts,
   task:'สร้างวงจรของตัวเอง ทดลองเปลี่ยนแผ่นและสังเกตว่าอุปกรณ์ใดทำงาน',
   lesson:'แผ่นที่มีขั้วหันเข้าหากันจึงเชื่อมต่อกัน ใช้ถ่านไฟฉายหนึ่งแผ่นต่อวงจร',
   hint:'เริ่มจากแบตเตอรี่ หลอดไฟ สายตรง และสายงอ 4 มุม'},
  ...assessments.map((question, index) => ({
    ...question, ...assessmentQuiz[index], explain:question.explanation, goal:'assessment', index, setup:{},
    tools:['battery','bulb','wire','bend',...(question.type === 'switch' ? ['switch'] :
      question.type === 'parallel' ? ['tee'] : [])]
  })),
  ...examQuestions.map((question,index) => ({
    ...question,index,goal:'exam',level:'ตะลุยข้อสอบ',setup:{},
    description:question.title + ' · ประกอบตามภาพโดยเริ่มที่มุมบนซ้าย',
    tools:[...new Set(['wire','bend','battery',...Object.values(question.pattern).map(part=>part.kind)])]
  })),
  {title:'ห้องทดลองตัวนำและฉนวน',goal:'materials',level:'ด่านฝึกเสริม',
   setup:{...loop,13:tile('bulb'),14:null},pattern:{...loop,13:tile('bulb')},
   tools:['metal','wood','graphite','plastic'],
   steps:['metal','wood','graphite','plastic'].map(kind=>({label:PARTS[kind][0],change:{14:tile(kind)}})),
   task:'ใส่วัสดุทีละชิ้นที่แถว 3 ช่อง 3 แล้วกดทดสอบวงจรให้ครบทั้ง 4 ชิ้น',
   lesson:'วัสดุที่ทำให้หลอดติดในแบบจำลองนี้คือตัวนำไฟฟ้า',
   hint:'แตะวัสดุแล้วแตะช่องแถว 3 ช่อง 3 เพื่อเปลี่ยนวัสดุ',
   q:'วัสดุคู่ใดทำให้หลอดติดในแบบจำลองนี้',
   answers:['ไม้กับพลาสติก','คลิปโลหะกับไส้ดินสอ','ไม้กับคลิปโลหะ'],key:1,
   explain:'คลิปโลหะและแกรไฟต์ในไส้ดินสอนำไฟฟ้า ส่วนไม้แห้งและพลาสติกเป็นฉนวน'}
];
const WIDTH = 6;
const HEIGHT = 5;
const MAX_COLUMNS = 12;
const MAX_ROWS = 10;

function neighbor(index, direction, width, size) {
  const column = index % width;
  if ((direction === 0 && index < width) || (direction === 2 && index + width >= size) ||
      (direction === 1 && column === width - 1) || (direction === 3 && column === 0)) return -1;
  return index + [-width, 1, width, -1][direction];
}

function placementGuide(board, kind, angle, width = WIDTH) {
  if (!kind) return [];
  const facing = PARTS[kind][1];
  return board.map((part, index) => {
    if (part) return null;
    const incoming = [0, 1, 2, 3].filter(direction => {
      const adjacent = board[neighbor(index, direction, width, board.length)];
      return adjacent && PARTS[adjacent.kind][1].some(port =>
        (port + adjacent.rotation) % 4 === (direction + 2) % 4);
    });
    let bestScore = 0;
    let bestTurns = null;
    for (let turns = 0; turns < 4; turns++) {
      const score = facing.filter(port => incoming.includes((port + angle + turns) % 4)).length;
      if (score > bestScore) {
        bestScore = score;
        bestTurns = turns;
      }
    }
    return bestTurns;
  });
}

function turnsToTarget(part, expected) {
  if (!part || !expected) return !part && !expected ? 0 : null;
  const isWire = kind => kind === 'wire' || kind === 'wireV';
  if (part.kind !== expected.kind && !(isWire(part.kind) && isWire(expected.kind))) return null;
  if (expected.kind === 'battery') return (expected.rotation - part.rotation + 4) % 4;
  const ports = (kind, angle) => PARTS[kind][1].reduce((mask, port) => mask | (1 << ((port + angle) % 4)), 0);
  const wanted = ports(expected.kind, expected.rotation);
  for (let turns = 0; turns < 4; turns++) {
    if (ports(part.kind, part.rotation + turns) === wanted) return turns;
  }
  return null;
}

function findExamTrial(stage, board, columns, switchOpen) {
  return stage.steps.findIndex(step => {
    if (Boolean(step.open) !== switchOpen) return false;
    const pattern = {...stage.pattern,...step.change};
    return board.every((part,index) => {
      const col = index % columns;
      const expected = col < WIDTH ? pattern[Math.floor(index / columns) * WIDTH + col] : null;
      return turnsToTarget(part,expected) === 0;
    });
  });
}

function stageTargets(stage) {
  if (stage.goal === 'final' || stage.goal === 'assessment') return [];
  const solution = stageSolutions[stage.goal];
  if (!solution) return [];
  return Object.entries(solution).filter(([index, expected]) => turnsToTarget(stage.setup[index], expected) !== 0)
    .map(([index, expected], number) => {
      const kind = expected?.kind === 'wire' && expected.rotation % 2 ? 'wireV' : expected?.kind;
      const label = !kind ? 'ลบสายไฟทางลัด' : (stage.setup[index] ? 'เปลี่ยนเป็น ' : 'เติม ') + PARTS[kind][0];
      return {index:Number(index), number:number + 1, expected, label};
    });
}

function analyze(board, switchOpen, width = WIDTH) {
  const sources = board.flatMap((part, i) => part?.kind === 'battery' ? [i] : []);
  const paths = [];
  const powered = new Set();
  if (sources.length !== 1) return {paths, powered, shorted:false, sources:sources.length};
  const source = sources[0];
  const ports = board.map(part => part && part.kind !== 'plastic' && part.kind !== 'wood' && !(switchOpen && part.kind === 'switch')
    ? PARTS[part.kind][1].map(direction => (direction + part.rotation) % 4) : []);
  const connected = (index, direction) => {
    const next = neighbor(index, direction, width, board.length);
    return ports[next]?.includes((direction + 2) % 4) ? next : -1;
  };
  const [entry, exit] = ports[source].map(direction => connected(source, direction));
  if (entry < 0 || exit < 0) return {paths, powered, shorted:false, sources:1};
  const visited = new Set([source]);
  const route = [];
  let shorted = false;
  let limited = false;
  let visitedRoutes = 0;
  function visit(index) {
    if (limited || shorted) return;
    if (++visitedRoutes > 20000 || paths.length >= 250) {
      limited = true;
      return;
    }
    route.push(index);
    visited.add(index);
    if (index === exit) {
      const loads = route.filter(i => LOADS.includes(board[i].kind));
      paths.push({cells:[...route], loads});
      if (!loads.length) shorted = true;
    } else {
      for (const direction of ports[index]) {
        const next = connected(index, direction);
        if (next >= 0 && !visited.has(next)) visit(next);
      }
    }
    route.pop();
    visited.delete(index);
  }
  visit(entry);
  if (!shorted && !limited) paths.forEach(path => path.loads.forEach(index => powered.add(index)));
  return {paths, powered, shorted, limited, sources:1};
}

function meetsGoal(goal, board, result, switchOpen, observations) {
  const {shorted, paths, powered} = result;
  const ofKind = kind => [...powered].filter(i => board[i].kind === kind);
  const independent = (a, b) => paths.some(path => path.loads.includes(a) && !path.loads.includes(b)) &&
    paths.some(path => path.loads.includes(b) && !path.loads.includes(a));
  const bulbs = ofKind('bulb');
  const parallelBulbs = bulbs.some(a => bulbs.some(b => b !== a && independent(a, b)));
  if (shorted) return false;
  switch (goal) {
    case 'bulb': return bulbs.length > 0;
    case 'material': return observations.insulator && paths.some(path =>
      path.cells.some(i => board[i].kind === 'metal') && path.loads.some(i => board[i].kind === 'bulb'));
    case 'fan': return observations.fanOn && observations.fanOff &&
      (switchOpen || paths.some(path => path.cells.some(i => board[i].kind === 'switch') &&
        path.loads.some(i => board[i].kind === 'fan')));
    case 'series': return paths.length === 1 && bulbs.length === 2 && paths[0].loads.length === 2;
    case 'parallel': return parallelBulbs;
    case 'motors': return ofKind('turbine').some(a => ofKind('pump').some(b => independent(a,b)));
    case 'repair': return observations.short && bulbs.length > 0;
    case 'final': return ofKind('fan').some(fan => bulbs.some(bulb =>
      paths.some(path => path.loads.includes(fan) && path.loads.includes(bulb)) &&
      paths.every(path => !path.loads.includes(fan) || path.loads.includes(bulb)) &&
      bulbs.some(other => other !== bulb && independent(bulb, other) && independent(fan, other))
    ));
    default: return false;
  }
}

function matchesAssessment(type, board, result, width = WIDTH) {
  const {paths, powered, shorted} = result;
  if (shorted || !paths.length) return false;
  const used = new Set(paths.flatMap(path => path.cells));
  const connected = board.every((part, index) => {
    if (!part) return true;
    if (part.kind !== 'battery' && !used.has(index)) return false;
    return PARTS[part.kind][1].every(port => {
      const direction = (port + part.rotation) % 4;
      const other = board[neighbor(index, direction, width, board.length)];
      return other && PARTS[other.kind][1].some(endpoint =>
        (endpoint + other.rotation) % 4 === (direction + 2) % 4);
    });
  });
  if (!connected) return false;
  const bulbs = [...powered].filter(index => board[index].kind === 'bulb');
  const switches = board.filter(part => part?.kind === 'switch').length;
  if (type === 'switch') return paths.length === 1 && powered.size === 1 && bulbs.length === 1 && switches === 1;
  if (powered.size !== 2 || bulbs.length !== 2 || switches) return false;
  if (type === 'series') return paths.length === 1;
  return paths.length === 2 && paths.every(path => path.loads.length === 1) &&
    paths[0].loads[0] !== paths[1].loads[0];
}

if (typeof module !== 'undefined') module.exports = {PARTS, stages, tile, analyze, meetsGoal, placementGuide, matchesAssessment, stageTargets, turnsToTarget, findExamTrial};

if (typeof document !== 'undefined') startGame();

function startGame() {
  const get = id => document.getElementById(id);
  const stageCount = stages.findIndex(stage => !stage.goal);
  let assessmentPassed = new Set();
  let materialsPassed = false;
  let examPassed = new Set();
  let trials = new Map();
  let testPending = true;
  let practicePassed = new Set();
  let learningCompletedAt = 0;
  let player = '', startedAt = 0, completedAt = 0, legacyPassed = 0, muted = false, audio;
  let matched = new Set();
  const progressByName = new Map();
  let current, board, selected, rotation, switchOpen, observations, result;
  let rotationTarget = null;
  let placementArmed = false;
  let targets = new Map();
  let columns = WIDTH;
  let rows = HEIGHT;
  const currentStage = () => stages[current];
  const item = (tag, content) => {
    const element = document.createElement(tag);
    element.textContent = content;
    return element;
  };
  function save() {
    const progress = {passed:practicePassed.size, practice:[...practicePassed], startedAt, completedAt, learningCompletedAt, assessedQuiz:[...assessmentPassed], materialsPassed, exams:[...examPassed]};
    progressByName.set(player, progress);
    try { localStorage.setItem('circuit-quest-v3:' + player, JSON.stringify(progress)); }
    catch { /* Progress remains available while the page is open. */ }
  }
  function formatTime(milliseconds) {
    const seconds = Math.floor(Math.max(0, milliseconds) / 1000);
    return [Math.floor(seconds / 60), seconds % 60].map(value => String(value).padStart(2,'0')).join(':');
  }
  function updateTimer() {
    if (!player) return;
    const label = 'เวลา ' + formatTime((completedAt || Date.now()) - startedAt);
    if (get('timer').textContent !== label) get('timer').textContent = label;
  }
  function buddy(mood, message) {
    get('buddy').dataset.mood = mood;
    get('buddy-message').textContent = message;
  }
  function answerSound(correct) {
    if (muted || !window.AudioContext) return;
    try {
      audio ||= new AudioContext();
      audio.resume().then(() => {
        if (muted) return;
        const notes = correct ? [660, 880, 1100] : [310, 230];
        notes.forEach((note, index) => {
          const time = audio.currentTime + index * .105;
          const wave = audio.createOscillator(), volume = audio.createGain();
          wave.type = correct ? 'sine' : 'triangle';
          wave.frequency.value = note;
          volume.gain.setValueAtTime(.001, time);
          volume.gain.exponentialRampToValueAtTime(.16, time + .015);
          volume.gain.exponentialRampToValueAtTime(.001, time + .19);
          wave.connect(volume).connect(audio.destination);
          wave.start(time);
          wave.stop(time + .2);
        });
      }).catch(() => {});
    } catch { /* Visual feedback is always available. */ }
  }
  function symbol(kind, angle = 0, open = false) {
    const [, , line, extra = ''] = PARTS[kind];
    const path = kind === 'switch' && open ? 'M0 24H12 M36 24H48 M12 24L32 12' : line;
    return '<svg class="symbol" viewBox="0 0 48 48" aria-hidden="true"><g transform="rotate(' +
      angle * 90 + ' 24 24)" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="' +
      path + '"/>' + extra + '</g></svg>';
  }
  function activityPassed(stage,index) {
    if (stage.goal === 'exam') return examPassed.has(stage.index);
    if (stage.goal === 'assessment') return assessmentPassed.has(stage.index);
    if (stage.goal === 'materials') return materialsPassed;
    return practicePassed.has(index);
  }
  function nextPracticeIndex() {
    return stages.findIndex((_,index) => index < stageCount && !practicePassed.has(index));
  }
  function recordPracticePass(index) {
    if (practicePassed.has(index)) return;
    practicePassed.add(index);
    if (practicePassed.size === stageCount) {
      completedAt = Date.now();
      get('next').setAttribute('data-award-next','');
      get('next').textContent = 'ไปรับใบประกาศ';
    }
    saveActivityCompletion();
    updateTimer();
  }
  function renderProgress() {
    const passed = practicePassed.size;
    const remaining = Math.round(100 * (stageCount - passed) / stageCount);
    const percent = 100 - remaining;
    const label = passed === stageCount ? 'ครบ ' + stageCount + '/' + stageCount + ' ด่าน' :
      'ผ่าน ' + passed + '/' + stageCount + ' ด่าน';
    get('progress').textContent = label + ' · ทำแล้ว ' + percent + '% · เหลือ ' + remaining + '%';
    get('progress-meter').max = stageCount;
    get('progress-meter').value = passed;
    get('progress-meter').dataset.band = percent === 100 ? 'complete' :
      percent >= 67 ? 'advanced' : percent >= 34 ? 'middle' : 'early';
    get('award').hidden = passed !== stageCount;
    get('progress').title = passed ? 'ด่านที่ผ่านแล้ว: ' + [...practicePassed].sort((a,b) => a-b).map(index => index+1).join(', ') : '';
  }
  function renderNav() {
    renderProgress();
    const practice = document.createElement('optgroup');
    practice.label = 'ด่านฝึกและทดลองอิสระ';
    const practical = document.createElement('optgroup');
    practical.label = 'แบบทดสอบภาคปฏิบัติ · แนว O-NET ป.6';
    const examGroup = document.createElement('optgroup');
    examGroup.label = 'ตะลุยข้อสอบ · สร้าง ทดลอง ตอบ';
    stages.forEach((stage, index) => {
      const exam = stage.goal === 'exam';
      const assessment = stage.goal === 'assessment';
      const completed = activityPassed(stage,index);
      const prefix = exam ? 'ตะลุยข้อ ' + (stage.index + 1) : assessment ? 'ข้อ ' + (stage.index + 1) : index < stageCount ? 'ด่าน ' + (index + 1) : '';
      const option = item('option',(completed ? '✓ ' : '') + (prefix ? prefix + ' · ' : '') + stage.title);
      option.value = index;
      (exam ? examGroup : assessment ? practical : practice).append(option);
    });
    get('stage-select').replaceChildren(practice,practical,examGroup);
    get('stage-select').value = current;
    get('assessment-score').textContent = 'ปฏิบัติ ' + assessmentPassed.size + ' / ' + assessments.length + ' ข้อ';
    get('exam-score').hidden = currentStage().goal !== 'exam';
    get('exam-score').textContent = 'ตะลุยข้อสอบ ' + examPassed.size + '/' + examQuestions.length;
    get('open-exam-summary').hidden = !examComplete();
  }
  get('stage-select').onchange = event => {
    load(Number(event.target.value));
    window.scrollTo(0,0);
  };
  function hideQuestion() {
    const dialog = get('question-dialog');
    if (dialog.open) dialog.close();
    get('answer-home').append(get('answer-panel'));
    get('quiz').hidden = true;
    get('show-question').hidden = true;
    get('repair-success').hidden = true;
    get('next').hidden = true;
    get('next').removeAttribute('data-stage-next');
    get('circuit-tools').append(get('show-question'));
    get('close-question').hidden = true;
    get('answer-panel').removeAttribute('data-question');
  }
  function presentQuestion(open) {
    const dialog = get('question-dialog');
    const answers = get('answer-panel');
    answers.dataset.question = open ? 'open' : 'closed';
    get('close-question').hidden = !open;
    if (open) {
      dialog.append(answers);
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.close();
      get('answer-home').append(answers);
      get('show-question').focus({preventScroll:true});
    }
  }
  get('show-question').onclick = () => presentQuestion(true);
  get('close-question').onclick = () => presentQuestion(false);
  get('question-dialog').addEventListener('cancel', event => {
    event.preventDefault();
    presentQuestion(false);
  });
  function renderBoard(previewKind = rotationTarget === null ? selected : null, previewRotation = rotation) {
    const stage = currentStage();
    renderTestButton(stage);
    const editTarget = observedOriginal(stage) ? [...targets.values()].find(({index,expected}) =>
      turnsToTarget(board[index],expected) !== 0) : undefined;
    get('palette').querySelector('[data-kind="metal"]')?.toggleAttribute('data-next-tool',
      Boolean(editTarget && stage.goal === 'material'));
    get('erase').toggleAttribute('data-next-tool',Boolean(editTarget && stage.goal === 'repair'));
    const editTip = get('board-edit-tip');
    editTip.hidden = !editTarget;
    if (editTarget) {
      const row = Math.floor(editTarget.index / columns) + 1;
      const column = editTarget.index % columns + 1;
      const label = stage.goal === 'material' ? 'เปลี่ยนเป็นคลิปโลหะ' : 'ใช้ยางลบลบสายไฟทางลัด';
      editTip.textContent = '👇 จุด ' + editTarget.number + ' · แถว ' + row + ' ช่อง ' + column + ' · ' + label;
      editTip.onclick = () => focusBoardCell(editTarget.index);
    }
    const fixed = targets.size > 0;
    const guides = fixed || currentStage().goal === 'match' ? [] : placementGuide(board, previewKind, previewRotation, columns);
    const guideCount = guides.filter(turns => turns !== null).length;
    const target = board[rotationTarget];
    const desired = targets.get(rotationTarget);
    const targetTurns = !target ? null : desired ? turnsToTarget(target, desired.expected) :
      placementGuide(board.map((part, index) => index === rotationTarget ? null : part),
        target.kind, target.rotation, columns)[rotationTarget];
    const status = get('placement-status');
    const guidance = target ? (targetTurns === null ? (desired ? 'เลือกบล็อกให้ตรงกับจุดนี้' : 'บล็อกนี้ยังไม่มีขั้วข้างเคียงให้ต่อ') :
      targetTurns === 0 ? 'ทิศนี้ต่อขั้วกับบล็อกข้างเคียงได้แล้ว' : 'หมุนอีก ' + targetTurns * 90 + '° เพื่อให้ขั้วเข้าที่') :
      fixed ? 'ทำจุดที่มีเลขให้ครบ แตะบล็อกที่วางแล้วเพื่อหมุนได้' :
      !previewKind ? 'เลือกบล็อกเพื่อดูช่องที่ต่อขั้วได้' :
      !board.some(Boolean) ? 'กระดานยังว่าง วางแผ่นแรกในช่องใดก็ได้' :
      guideCount ? 'แตะช่องที่ไฮไลต์เพื่อวาง หรือแตะบล็อกที่วางแล้วเพื่อเลือกหมุน' :
      'ยังไม่มีช่องว่างที่ต่อขั้วกับบล็อกนี้ได้';
    if (!get('placement-help').hidden) {
      get('ready-key').textContent = fixed ? '✓ ทำถูกแล้ว' : '✓ วางได้เลย';
      get('placement-count').textContent = fixed ? (currentStage().goal === 'repair' ? 'แก้แล้ว ' : 'เติมแล้ว ') +
        completedTargets() + '/' + targets.size + ' จุด' : target ? 'เลือกหมุน ' + PARTS[target.kind][0] :
        'เลือกตำแหน่งวางได้เอง';
      for (const button of get('stage-action-points').children) {
        const goal = targets.get(Number(button.dataset.target));
        const done = turnsToTarget(board[goal.index], goal.expected) === 0;
        button.classList.toggle('point-done',done);
        button.textContent = (done ? '✓ ' : '') + 'จุด ' + goal.number + ' · ' + goal.label;
      }
      if (status.textContent !== guidance) status.textContent = guidance;
    }
    get('board').replaceChildren(...board.map((part, i) => {
      const cell = item('button', '');
      cell.className = 'cell' + (part ? ' tile' : '');
      if (part) cell.dataset.part = part.kind === 'switch' && switchOpen ? 'open' :
        part.kind === 'wireV' ? 'wire' : part.kind;
      const active = result?.powered.has(i);
      cell.classList.toggle('active', Boolean(active));
      cell.classList.toggle('live-wire', Boolean(result?.powered.size && result.paths.some(path => path.cells.includes(i))));
      cell.classList.toggle('source', part?.kind === 'battery');
      cell.classList.toggle('short', Boolean(result?.shorted && result.paths.some(path =>
        path.loads.length === 0 && path.cells.includes(i))));
      cell.dataset.index = i;
      if (part) {
        cell.innerHTML = symbol(part.kind, part.rotation, switchOpen);
        labelExamPart(cell,part.kind);
        if (active && part.kind === "bulbP" && result.paths.some(path => path.loads.includes(i) && path.loads.length > 1)) cell.classList.add("relative-dim");
        for (const port of PARTS[part.kind][1]) {
          const direction = (port + part.rotation) % 4;
          if (direction !== 1 && direction !== 3) continue;
          const extension = item('span','');
          extension.className = 'port-extension ' + (direction === 1 ? 'port-right' : 'port-left');
          extension.setAttribute('aria-hidden','true');
          cell.append(extension);
        }
      }
      if (target && i === rotationTarget) {
        cell.dataset.turnTarget = targetTurns === 0 ? 'ready' : targetTurns ? 'rotate' : 'selected';
        cell.setAttribute('aria-pressed','true');
      }
      const required = targets.get(i);
      const correct = required && turnsToTarget(part, required.expected) === 0;
      if (correct && observedOriginal(stage)) cell.setAttribute('data-repair-complete','');
      const turns = required ? turnsToTarget(part || (previewKind && tile(previewKind, previewRotation)), required.expected) : guides[i];
      const isEditTarget = editTarget?.index === i;
      if (isEditTarget) cell.setAttribute('data-edit-target','');
      if (stage.goal === 'materials' && i === 2 * columns + 2) {
        cell.setAttribute('data-material-test','');
        if (!part) cell.append(item('span','ใส่วัสดุ'));
      }
      const action = isEditTarget ? (stage.goal === 'material' ? 'เปลี่ยน' : 'ลบ') : correct ? '' : required && !required.expected ? 'ลบ' :
        turns === 0 ? (required ? 'วาง' : '') : !turns && part ? '!' : '';
      const placement = (required ? ' จุด ' + required.number + ' ' + required.label : '') +
        (correct ? ' ถูกต้องแล้ว' : turns ? ' หมุนตามเข็มนาฬิกา ' + 90 * turns + ' องศา' :
          turns === 0 ? ' วางได้เลย' : '');
      cell.setAttribute('aria-label', 'แถว ' + (Math.floor(i / columns) + 1) + ' ช่อง ' + (i % columns + 1) +
        (part ? ' ' + PARTS[part.kind][0] + ' มุม ' + part.rotation * 90 + ' องศา' : ' ว่าง') +
        (active ? ' ทำงาน' : '') + placement);
      if (required || turns != null) {
        if (required) cell.dataset.fixedTarget = correct ? 'correct' : turns ? 'rotate' : part ? 'wrong' : 'pending';
        if (!part && turns === 0 && !correct) cell.dataset.guide = 'ready';
        if (required) {
          const badge = item('span', String(required.number));
          badge.className = 'placement-number';
          badge.setAttribute('aria-hidden','true');
          cell.append(badge);
        }
        if (action) {
          const marker = item('span',action);
          marker.className = 'placement-marker';
          marker.setAttribute('aria-hidden','true');
          cell.append(marker);
        }
      }
      if (active) {
        cell.append(poweredDevice(part.kind));
      }
      cell.onclick = () => selectCell(i);
      return cell;
    }));
    renderFlow();
  }
  function poweredDevice(kind) {
    const effect = item('span','');
    effect.className = 'effect';
    effect.setAttribute('aria-hidden','true');
    if (kind === 'fan') {
      effect.classList.add('running-fan');
      effect.append(item('i',''));
    } else if (kind.startsWith('bulb')) {
      effect.classList.add('running-bulb');
      effect.append(item('i',''));
    } else effect.textContent = PARTS[kind][4];
    return effect;
  }
  function completedTargets() {
    return [...targets.values()].filter(({index, expected}) => turnsToTarget(board[index], expected) === 0).length;
  }
  function observedOriginal(stage) {
    return (stage.goal === 'material' && observations.insulator) || (stage.goal === 'repair' && observations.short);
  }
  function focusBoardCell(index) {
    const cell = get('board').children[index];
    cell.scrollIntoView({block:'nearest',inline:'nearest'});
    cell.focus({preventScroll:true});
  }
  function repairReady(stage) {
    return observedOriginal(stage) && targets.size > 0 && completedTargets() === targets.size;
  }
  function revealRetest(wasReady) {
    const stage = currentStage();
    if (wasReady || !repairReady(stage) || !window.matchMedia('(max-width: 760px)').matches) return;
    const editedBoard = board;
    requestAnimationFrame(() => {
      if (board === editedBoard && testPending && repairReady(stage)) {
        get('run').scrollIntoView({block:'nearest',inline:'nearest'});
      }
    });
  }
  function renderTestButton(stage) {
    const original = (stage.goal === 'material' && !observations.insulator) ||
      (stage.goal === 'repair' && !observations.short);
    const trial = stage.steps ? findExamTrial(stage,board,columns,switchOpen) : -1;
    const ready = stage.steps ? trial >= 0 && !trials.has(trial) && (stage.goal === 'materials' || trial === 0 || trials.has(0)) :
      targets.size ? completedTargets() === targets.size :
      board.some(part => part?.kind === 'battery') && board.some(part => part && LOADS.includes(part.kind));
    const priority = original || (testPending && ready && Boolean(stage.goal));
    const label = original ? 'ทดสอบวงจรเดิมก่อน' :
      testPending && repairReady(stage) ? 'ทดสอบอีกครั้ง' : 'ทดสอบวงจร';
    get('run').toggleAttribute('data-priority',priority);
    if (get('run-label').textContent !== label) get('run-label').textContent = label;
  }
  function renderTestInstruction(stage) {
    const text = stage.goal === 'match' ? 'จับคู่ครบ 8 ภาพเพื่อผ่านด่าน' :
      stage.goal === 'material' ? (observations.insulator ? 'เปลี่ยนเป็นคลิปโลหะ แล้วกดทดสอบวงจรอีกครั้ง' : 'กดทดสอบวงจรเดิมก่อนเปลี่ยนพลาสติกเป็นคลิปโลหะ') :
      stage.goal === 'repair' ? (observations.short ? 'ลบสายไฟทางลัด แล้วกดทดสอบวงจรอีกครั้ง' : 'กดทดสอบวงจรเดิมก่อนลบสายไฟทางลัด') :
      stage.goal === 'fan' ? (observations.fanOn ? 'สลับเป็น OFF แล้วกดทดสอบวงจรอีกครั้ง' : 'ต่อให้ครบ ตั้งสวิตช์เป็น ON แล้วกดทดสอบวงจรก่อนสลับเป็น OFF') :
      stage.goal === 'materials' ? 'ใส่วัสดุทีละชิ้นและกดทดสอบให้ครบ 4 ชิ้น' :
      stage.goal === 'exam' ? 'ต่อให้ตรงภาพ แล้วกดทดสอบวงจรตามรายการก่อนตอบคำถาม' :
      stage.goal === 'assessment' ? 'ต่อให้ครบ แล้วกดทดสอบวงจรเพื่อส่งคำตอบ' :
      stage.goal ? 'ต่อให้ครบ แล้วกดทดสอบวงจรก่อนตอบคำถาม' :
      'กดทดสอบวงจรได้ทุกเมื่อเพื่อสังเกตผล';
    if (get('test-instruction').textContent !== text) get('test-instruction').textContent = text;
  }
  function renderStageAction(stage) {
    const guided = targets.size > 0;
    get('stage-action-title').textContent = guided ? (stage.goal === 'repair' ? 'จุดที่ต้องแก้ · ลบสายไฟทางลัด' :
      stage.goal === 'material' ? 'จุดที่ต้องเปลี่ยน · ทดลองตัวนำ' : 'จุดที่ต้องเติมในด่านนี้') :
      stage.goal === 'assessment' ? 'สร้างวงจรตามภาพโจทย์' : 'สร้างวงจรด้วยตัวเอง';
    get('stage-action-text').textContent = stage.goal === 'repair' ?
      'ทดสอบวงจรเดิมก่อน แล้วใช้ยางลบที่จุด 1 และทดสอบใหม่' : stage.goal === 'material' ?
      'ทดสอบพลาสติกก่อน แล้วเปลี่ยนเป็นคลิปโลหะที่จุด 1 และทดสอบอีกครั้ง' : stage.task;
    get('stage-action').classList.toggle('guided-action',guided);
    get('stage-action-points').replaceChildren(...[...targets.values()].map(target => {
      const button = item('button','จุด ' + target.number + ' · ' + target.label);
      button.type = 'button';
      button.dataset.target = target.index;
      button.onclick = () => focusBoardCell(target.index);
      return button;
    }));
  }
  function renderFlow() {
    const boardElement = get('board');
    boardElement.querySelector('.flow-overlay')?.remove();
    if (!result?.powered.size || boardElement.hidden) return;
    const bounds = boardElement.getBoundingClientRect();
    const source = board.findIndex(part => part?.kind === 'battery');
    const geometry = [...boardElement.children].map(cell => cell.getBoundingClientRect());
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.classList.add('flow-overlay');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('viewBox','0 0 ' + bounds.width + ' ' + bounds.height);
    for (const route of result.paths.slice(0, 20)) {
      const points = [source, ...route.cells, source].map(index => {
        const box = geometry[index];
        return [box.left - bounds.left + box.width / 2, box.top - bounds.top + box.height / 2].join(',');
      });
      const path = document.createElementNS(svg.namespaceURI,'polyline');
      path.setAttribute('points',points.join(' '));
      path.setAttribute('pathLength','100');
      svg.append(path);
    }
    boardElement.append(svg);
  }
  function labelExamPart(cell,kind) {
    if (!examLetters[kind]) return;
    const badge = item('b',examLetters[kind]);
    badge.className = 'exam-part-label';
    badge.setAttribute('aria-hidden','true');
    cell.append(badge);
  }
  function renderReference(stage) {
    const diagram = get('reference-diagram');
    diagram.setAttribute('aria-label',stage.description);
    diagram.replaceChildren(...Array.from({length:12},(_, index) => {
      const part = stage.pattern[Math.floor(index / 4) * WIDTH + index % 4];
      const cell = item('span','');
      if (part) {
        cell.innerHTML = symbol(part.kind,part.rotation);
        if (stage.goal === 'exam') {
          cell.dataset.part = part.kind;
          labelExamPart(cell,part.kind);
        }
      }
      return cell;
    }));
  }
  function place(index) {
    const wasReady = repairReady(currentStage());
    rotationTarget = null;
    placementArmed = false;
    board[index] = selected ? tile(selected, rotation) : null;
    if (currentStage().goal === 'fan') {
      observations = {};
      renderTestInstruction(currentStage());
    }
    invalidate();
    get('board').children[index].focus({preventScroll:true});
    revealRetest(wasReady);
  }
  function selectCell(index) {
    const part = board[index];
    if (part && selected && (!placementArmed || part.kind === selected)) {
      rotationTarget = index;
      placementArmed = false;
      renderTools();
      renderBoard();
      get('board').children[index].focus({preventScroll:true});
    } else if (rotationTarget !== null) {
      rotationTarget = null;
      renderTools();
      renderBoard();
      get('board').children[index].focus({preventScroll:true});
    } else place(index);
  }
  function renderTools() {
    const matching = currentStage().goal === 'match';
    const palette = get('palette');
    const scrollPosition = palette.scrollLeft;
    const parts = currentStage().tools;
    const tools = !matching && parts.includes('wire') && !parts.includes('wireV') ?
      parts.flatMap(kind => kind === 'wire' ? ['wire','wireV'] : [kind]) : parts;
    const wires = ['wire','wireV','bend','tee','cross'];
    const ordered = matching ? tools : [...wires.filter(kind => tools.includes(kind)),...tools.filter(kind => !wires.includes(kind))];
    palette.replaceChildren(...ordered.map(kind => {
      const button = item('button', '');
      const diagram = symbol(kind, selected === kind ? rotation : 0, switchOpen);
      if (matching) {
        button.innerHTML = diagram;
        button.setAttribute('aria-label', 'แผ่นสัญลักษณ์ ' + (currentStage().tools.indexOf(kind) + 1));
        button.disabled = matched.has(kind);
      } else {
        const picture = kind === 'switch' ? (switchOpen ? 'open-image' : 'closed-image') : circuitPictures[kind] || (kind.startsWith('bulb') ? 'bulb-image' : kind === 'buzzer' ? 'buzzer-image' : 'plastic-image');
        const label = kind === 'switch' ? 'สวิตช์ · ' + (switchOpen ? 'OFF' : 'ON') : PARTS[kind][0];
        const face = item('span', '');
        face.className = 'part-face';
        const symbolBox = item('span', '');
        symbolBox.className = 'part-diagram';
        symbolBox.innerHTML = diagram;
        face.append(devicePicture(picture), symbolBox);
        button.classList.add('device-block');
        button.append(face,item('span',label));
      }
      button.dataset.kind = kind;
      button.dataset.part = kind === 'switch' && switchOpen ? 'open' : kind === 'wireV' ? 'wire' : kind;
      button.draggable = false;
      button.setAttribute('aria-pressed', String(kind === selected && rotationTarget === null));
      button.onclick = () => {
        selected = kind;
        rotation = 0;
        rotationTarget = null;
        placementArmed = true;
        renderTools();
        if (!matching) renderBoard();
        palette.querySelector('[data-kind="' + kind + '"]').focus();
      };
      return button;
    }));
    palette.scrollLeft = scrollPosition;
    const target = board[rotationTarget];
    get('rotate').textContent = selected || target ? '↻ หมุน 90° · ' + (target?.rotation ?? rotation) * 90 + '°' : '↻ หมุน 90°';
    get('rotate').disabled = !selected && !target;
    get('erase').setAttribute('aria-pressed', String(!selected));
    get('switch').textContent = switchOpen ? 'วงจรเปิด · OFF' : 'วงจรปิด · ON';
    get('switch').setAttribute('aria-pressed', String(!switchOpen));
    get('switch').disabled = !board.some(part => part?.kind === 'switch');
  }
  function devicePicture(picture) {
    const visual = item('span', '');
    visual.className = 'match-visual ' + picture;
    visual.innerHTML = devicePictures[picture];
    visual.setAttribute('aria-hidden','true');
    return visual;
  }
  function renderMatches() {
    get('matches').replaceChildren(...matches.map(([kind, label, picture]) => {
      const card = item('div','');
      card.className = 'match-card';
      const slot = item('button','วางแผ่นตรงนี้');
      slot.className = 'match-slot';
      slot.dataset.match = kind;
      const point = matches.findIndex(match => match[0] === kind) + 1;
      const badge = item('span', String(point));
      badge.className = 'match-number';
      badge.setAttribute('aria-hidden','true');
      slot.setAttribute('aria-label', 'จุด ' + point + ' วางสัญลักษณ์ใต้ภาพ ' + label);
      if (matched.has(kind)) {
        const face = item('span','');
        face.className = 'part-diagram';
        face.dataset.part = kind;
        face.innerHTML = symbol(kind);
        slot.replaceChildren(face, item('span','✓'));
        slot.disabled = true;
      }
      slot.onclick = () => checkMatch(kind);
      card.append(badge,devicePicture(picture),item('strong',label),slot);
      return card;
    }));
  }
  function checkMatch(kind) {
    if (!selected || matched.has(kind)) return;
    const [, label, , explanation] = matches.find(match => match[0] === kind);
    const right = selected === kind;
    answerSound(right);
    get('feedback').dataset.tone = right ? 'right' : 'wrong';
    if (!right) {
      get('feedback').textContent = 'ยังไม่ตรงกับภาพ ' + label + ' ลองเลือกแผ่นใหม่ได้เลย';
      buddy('think','ลองดูรูปร่างของสัญลักษณ์ หรือเปิดคำใบ้ได้เลย');
      return;
    }
    matched.add(kind);
    selected = null;
    renderMatches();
    renderTools();
    get('power').textContent = 'เติมแล้ว ' + matched.size + '/' + matches.length + ' จุด';
    get('feedback').textContent = 'ถูกต้อง! ' + explanation;
    buddy('happy', explanation);
    if (matched.size === matches.length) {
      if (!practicePassed.has(0)) {
        for (let index = 1; index <= legacyPassed; index++) practicePassed.add(index);
        legacyPassed = 0;
        recordPracticePass(0);
      }
      showStagePassed('จับคู่ถูกครบทั้ง ' + matches.length + ' ภาพ');
      renderNav();
    } else get('palette').querySelector('button:not(:disabled)').focus({preventScroll:true});
  }
  const palette = get('palette');
  let drag = null;
  let suppressClick = false;
  palette.addEventListener('pointerdown', event => {
    const block = event.target.closest('[data-kind]');
    if (!block || !event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    drag = {block, id:event.pointerId, x:event.clientX, y:event.clientY};
  });
  window.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    if (!drag.ghost && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 7) return;
    if (!drag.ghost) {
      drag.ghost = drag.block.cloneNode(true);
      drag.ghost.classList.add('drag-ghost');
      drag.ghost.setAttribute('aria-hidden','true');
      drag.ghost.tabIndex = -1;
      document.body.append(drag.ghost);
      palette.setPointerCapture(event.pointerId);
      const kind = drag.block.dataset.kind;
      if (currentStage().goal !== 'match') renderBoard(kind, kind === selected ? rotation : 0);
    }
    drag.ghost.style.left = event.clientX + 'px';
    drag.ghost.style.top = event.clientY + 'px';
    drag.target?.classList.remove('drop-target');
    drag.target = document.elementFromPoint(event.clientX,event.clientY)?.closest('.cell, .match-slot:not(:disabled)');
    drag.target?.classList.add('drop-target');
  });
  function stopDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const {block, ghost, target} = drag;
    drag = null;
    if (!ghost) return;
    suppressClick = true;
    ghost.remove();
    target?.classList.remove('drop-target');
    if (event.type === 'pointerup' && target) {
      if (selected !== block.dataset.kind) rotation = 0;
      selected = block.dataset.kind;
      if (target.dataset.match) checkMatch(target.dataset.match);
      else place(Number(target.dataset.index));
    } else if (currentStage().goal !== 'match') renderBoard();
  }
  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);
  palette.addEventListener('click', event => {
    if (!suppressClick) return;
    suppressClick = false;
    event.stopImmediatePropagation();
  }, true);
  function invalidate() {
    testPending = true;
    result = null;
    get('power').textContent = 'ยังไม่ทดสอบ';
    get('result').textContent = '';
    if (!activityPassed(currentStage(),current) || !get('quiz').hidden || get('next').hasAttribute('data-stage-next')) {
      hideQuestion();
      get('feedback').textContent = '';
      get('feedback').removeAttribute('data-tone');
    }
    renderBoard();
    renderTools();
  }
  function load(index) {
    get('hint-panel').open = false;
    get('lesson-panel').open = false;
    current = index;
    const stage = currentStage();
    const matching = stage.goal === 'match';
    const assessment = stage.goal === 'assessment';
    const exam = stage.goal === 'exam';
    const free = index === stageCount;
    trials.clear();
    get('experiment').hidden = !stage.steps;
    if (stage.steps) renderTrialLog(stage);
    matched = new Set();
    get('matches').hidden = !matching;
    get('palette').classList.toggle('match-palette', matching);
    get('palette').classList.toggle('circuit-palette', !matching);
    get('board').hidden = matching;
    get('board-area').hidden = matching;
    get('board-size').hidden = !free;
    get('board-scroll').classList.toggle('expandable-board', free);
    get('board-scroll').setAttribute('aria-label', 'กรอบกระดานวงจร');
    get('activity').classList.toggle('free-activity', free);
    get('placement-help').hidden = matching;
    get('reference').hidden = !exam && !assessment && stage.goal !== 'final';
    get('reference-title').textContent = exam ? 'ภาพวงจรโจทย์ · เริ่มมุมบนซ้าย' : assessment ? 'ภาพวงจรโจทย์' : 'ภาพตัวอย่างวงจร';
    get('lesson-panel').hidden = assessment || exam;
    get('hint-panel').hidden = assessment || exam;
    if (assessment || exam) renderReference(stage);
    if (stage.goal === 'final') renderReference({pattern:stageSolutions.final,
      description:'วงจรขนานสองแขนง แขนงบนมีหลอดไฟ แขนงล่างมีหลอดไฟต่อกับพัดลม'});
    get('circuit-tools').hidden = matching;
    get('switch').hidden = stage.goal === 'materials';
    get('lab-title').textContent = matching ? 'โต๊ะจับคู่สัญลักษณ์' : 'โต๊ะประกอบวงจร';
    columns = free ? 10 : 8;
    rows = free ? 9 : 8;
    const remap = index => Math.floor(index / WIDTH) * columns + index % WIDTH;
    targets = new Map(stageTargets(stage).map(target => {
      const index = remap(target.index);
      return [index,{...target,index}];
    }));
    renderStageAction(stage);
    board = Array(columns * rows).fill(null);
    for (const [index, part] of Object.entries(stage.setup)) board[remap(Number(index))] = part;
    get('board-scroll').scrollLeft = 0;
    updateBoardSize();
    selected = stage.tools[0];
    rotation = 0;
    rotationTarget = null;
    placementArmed = false;
    switchOpen = false;
    observations = {};
    renderTestInstruction(stage);
    get('difficulty').textContent = exam ? 'ตะลุยข้อสอบ · ข้อ ' + (stage.index + 1) : assessment ? 'แบบทดสอบภาคปฏิบัติ · ข้อ ' + (stage.index + 1) :
      index < stageCount ? 'ด่านที่ ' + (index + 1) + ' · ' + stage.level : stage.level;
    get('difficulty').dataset.level = stage.level || 'แบบทดสอบ';
    get('title').textContent = stage.title;
    for (const key of ['task','lesson','hint']) get(key).textContent = stage[key] || '';
    hideQuestion();
    get('next').removeAttribute('data-award-next');
    get('feedback').textContent = activityPassed(stage,index) ? 'ผ่านด่านนี้แล้ว เล่นซ้ำได้' : '';
    get('feedback').removeAttribute('data-tone');
    get('next').hidden = true;
    get('next').textContent = assessment && stage.index === assessments.length - 1 ? 'ไปตะลุยข้อสอบ' :
      exam || assessment ? 'ไปข้อถัดไป' : index === stageCount - 1 ? 'ไปรับใบประกาศ' : 'ไปด่านถัดไป';
    invalidate();
    if (matching) {
      renderMatches();
      get('power').textContent = 'เติมแล้ว 0/' + matches.length + ' จุด';
    }
    renderTools();
    get('palette').scrollLeft = 0;
    renderNav();
    buddy('ready', 'มาลองภารกิจ ' + stage.title + ' กัน! แตะ «ขอคำใบ้» ได้ทุกเมื่อ');
  }
  function updateBoardSize() {
    get('board').style.setProperty('--board-columns', columns);
    get('board').style.setProperty('--board-rows', rows);
    get('board').setAttribute('aria-label','กระดานวงจร ' + columns + ' คอลัมน์ ' + rows + ' แถว');
    get('board-dimensions').textContent = columns + ' คอลัมน์ × ' + rows + ' แถว';
    get('add-columns').disabled = columns >= MAX_COLUMNS;
    get('add-row').disabled = rows >= MAX_ROWS;
  }
  function expandBoard(nextColumns, nextRows) {
    if (current !== stageCount) return;
    const next = Array(nextColumns * nextRows).fill(null);
    board.forEach((part, index) => {
      if (part) next[Math.floor(index / columns) * nextColumns + index % columns] = part;
    });
    if (rotationTarget !== null) {
      rotationTarget = Math.floor(rotationTarget / columns) * nextColumns + rotationTarget % columns;
    }
    columns = nextColumns;
    rows = nextRows;
    board = next;
    updateBoardSize();
    invalidate();
  }
  get('add-columns').onclick = () => expandBoard(Math.min(MAX_COLUMNS, columns + 2), rows);
  get('add-row').onclick = () => expandBoard(columns, Math.min(MAX_ROWS, rows + 1));
  function showQuiz(stage, openImmediately = true) {
    get('question').textContent = stage.q;
    get('options').replaceChildren(...stage.answers.map((answer, i) => {
      const button = item('button', String.fromCharCode(65 + i) + ' · ' + answer);
      button.onclick = () => checkAnswer(i, button);
      return button;
    }));
    get('quiz').hidden = false;
    const button = get('show-question');
    button.textContent = openImmediately ? 'คำถามของด่าน' : 'ตอบคำถาม';
    button.hidden = false;
    get('feedback').textContent = '';
    get('feedback').removeAttribute('data-tone');
    get('next').removeAttribute('data-stage-next');
    get('next').hidden = true;
    if (openImmediately) presentQuestion(true);
    else {
      const success = get('repair-success');
      get('answer-panel').dataset.question = 'closed';
      success.append(button);
      success.hidden = false;
    }
  }
  get('rotate').onclick = () => {
    if (rotationTarget !== null) {
      const wasReady = repairReady(currentStage());
      const part = board[rotationTarget];
      board[rotationTarget] = tile(part.kind,(part.rotation + 1) % 4);
      if (currentStage().goal === 'fan') {
        observations = {};
        renderTestInstruction(currentStage());
      }
      invalidate();
      revealRetest(wasReady);
    } else {
      rotation = (rotation + 1) % 4;
      renderTools();
      renderBoard();
    }
  };
  get('erase').onclick = () => {
    selected = null;
    rotationTarget = null;
    placementArmed = false;
    renderTools();
    renderBoard();
  };
  get('switch').onclick = () => {
    switchOpen = !switchOpen;
    testPending = true;
    if (currentStage().goal === 'assessment') {
      get('next').hidden = true;
      get('next').removeAttribute('data-stage-next');
      get('feedback').textContent = '';
      get('feedback').removeAttribute('data-tone');
    }
    renderTools();
    runCircuit(false);
  };
  get('reset').onclick = () => load(current);
  function renderTrialLog(stage) {
    get('experiment-log').replaceChildren(...stage.steps.map((step,index) => {
      const outcome = trials.get(index);
      const row = item('li', outcome ? '✓ ' + step.label + ' · ' + outcome : step.label + ' · รอทดสอบ');
      if (outcome) row.className = 'recorded';
      return row;
    }));
  }
  function examComplete() {
    return examPassed.size === examQuestions.length;
  }
  function examSolutionFlow(board, routes, maskId) {
    const center = index => [index % WIDTH * 48 + 24, Math.floor(index / WIDTH) * 48 + 24];
    const symbols = board.flatMap((part,index) => {
      if (!part || (part.kind !== 'battery' && !LOADS.includes(part.kind) && part.kind !== 'graphite')) return [];
      const [x,y] = center(index);
      return ['<circle cx="' + x + '" cy="' + y + '" r="' + (part.kind === 'battery' ? 8 : 12) + '" fill="black"/>'];
    });
    const paths = routes.map(route => '<polyline points="' + route.map(index => center(index).join(',')).join(' ') + '"/>');
    return '<svg class="exam-solution-flow" viewBox="0 0 192 144" aria-hidden="true"><defs>' +
      '<mask id="' + maskId + '"><rect width="192" height="144" fill="white"/>' + symbols.join('') +
      '</mask></defs><g mask="url(#' + maskId + ')">' + paths.join('') + '</g></svg>';
  }
  function examSolutionDiagram(question, step, caption, {maskId, onSwitch, onBulb, onMaterial, brightness} = {}) {
    const figure = item('figure','');
    figure.className = 'exam-solution';
    if (brightness) figure.dataset.brightness = brightness;
    const diagram = item('div','');
    diagram.className = 'exam-solution-grid';
    if (!onSwitch && !onBulb && !onMaterial) diagram.setAttribute('aria-hidden','true');
    const pattern = {...question.pattern,...step.change};
    const board = Array.from({length:WIDTH * 3},(_, index) => pattern[index] || null);
    const result = analyze(board,Boolean(step.open),WIDTH);
    const source = board.findIndex(part => part?.kind === 'battery');
    const routes = result.paths.map(({cells}) => [source,...cells,source]);
    const connections = new Map();
    for (const route of routes) {
      for (let i = 0; i < route.length - 1; i++) {
        const a = route[i], b = route[i + 1];
        if (!connections.has(a)) connections.set(a,new Set());
        if (!connections.has(b)) connections.set(b,new Set());
        connections.get(a).add(b);
        connections.get(b).add(a);
      }
    }
    const edges = ['M24 24V0','M24 24H48','M24 24V48','M24 24H0'];
    for (let row = 0; row < 3; row++) {
      for (let column = 0; column < 4; column++) {
        const index = row * WIDTH + column;
        const part = board[index];
        const switchControl = onSwitch && part?.kind === 'switch';
        const original = question.pattern[index];
        const bulbControl = onBulb && original?.kind.startsWith('bulb');
        const materialControl = onMaterial && (part?.kind === 'wood' || part?.kind === 'graphite');
        const cell = item(switchControl || bulbControl || materialControl ? 'button' : 'span','');
        const missing = !part && Boolean(original);
        const interrupted = missing || part?.kind === 'wood' || (part?.kind === 'switch' && step.open);
        const linked = connections.get(index);
        cell.className = 'exam-solution-cell';
        if (part) {
          cell.innerHTML = symbol(part.kind,part.rotation,Boolean(step.open));
          labelExamPart(cell,part.kind);
          if ((onSwitch || onBulb || onMaterial || brightness) && part.kind.startsWith('bulb')) {
            const lit = result.powered.has(index);
            cell.toggleAttribute('data-lit-bulb',lit);
            if (!bulbControl) cell.setAttribute('role','img');
            const light = !lit ? ' ดับ' : brightness === 'series' ? ' สว่างน้อยกว่า' : brightness === 'single' ? ' สว่างกว่า' : ' สว่าง';
            cell.setAttribute('aria-label',PARTS[part.kind][0] + light);
          }
          if (onMaterial && part.kind === 'buzzer') {
            const sounding = result.powered.has(index);
            cell.toggleAttribute('data-buzzer-on',sounding);
            cell.setAttribute('role','img');
            cell.setAttribute('aria-label',sounding ? 'ออดดัง' : 'ออดเงียบ');
          }
          if (linked && part.kind === 'tee') {
            const activeArms = edges.filter((_,direction) => linked.has(neighbor(index,direction,WIDTH,board.length)));
            cell.insertAdjacentHTML('beforeend','<svg class="symbol exam-live-arms" aria-hidden="true" viewBox="0 0 48 48"><path d="' +
              activeArms.join(' ') + '"/></svg>');
          } else if (linked) cell.classList.add('exam-live-segment');
        }
        if (interrupted) {
          cell.classList.add('exam-circuit-break');
          if (missing) cell.innerHTML = '<svg class="symbol" viewBox="0 0 48 48"><path d="M0 24H14 M34 24H48 M20 20L28 28 M28 20L20 28"/></svg>';
          const mark = item('b','!');
          mark.className = 'exam-break-label';
          cell.append(mark);
        }
        if (switchControl) {
          cell.type = 'button';
          cell.classList.add('exam-switch');
          cell.setAttribute('aria-label','สวิตช์ไฟ');
          cell.setAttribute('aria-pressed',String(!step.open));
          cell.append(item('span',step.open ? 'OFF' : 'ON'));
          cell.onclick = onSwitch;
        }
        if (bulbControl) {
          const name = PARTS[original.kind][0];
          cell.type = 'button';
          cell.classList.add('exam-bulb-toggle');
          cell.dataset.bulbIndex = index;
          cell.disabled = !missing && Boolean(step.change);
          cell.setAttribute('aria-label',missing ? 'ใส่' + name + ' คืน' : 'ถอด' + name +
            (result.powered.has(index) ? ' · สว่าง' : ' · ดับ'));
          if (missing) labelExamPart(cell,original.kind);
          cell.onclick = () => onBulb(index);
        }
        if (materialControl) {
          cell.type = 'button';
          cell.classList.add('exam-material-toggle');
          cell.dataset.materialIndex = index;
          cell.setAttribute('aria-label',PARTS[part.kind][0] + ' · แตะสลับตำแหน่ง');
          cell.append(item('span',PARTS[part.kind][0]));
          cell.onclick = () => onMaterial(index);
        }
        diagram.append(cell);
      }
    }
    if (routes.length) diagram.insertAdjacentHTML('beforeend',examSolutionFlow(board,routes,maskId));
    figure.append(item('figcaption',caption),diagram);
    return figure;
  }
  function interactiveExamDiagram(question, title, maskId) {
    const panel = item('div','');
    panel.className = 'exam-switch-demo';
    const instruction = item('p','แตะสวิตช์ในผังเพื่อสลับ ON/OFF');
    instruction.className = 'exam-switch-instruction';
    const status = item('p','');
    status.className = 'exam-switch-status';
    status.setAttribute('role','status');
    let open = true;
    let figure;
    function render(focusSwitch = false) {
      const next = examSolutionDiagram(question,{open},title,{maskId,onSwitch:() => {
        open = !open;
        render(true);
      }});
      if (figure) figure.replaceWith(next);
      else panel.append(next,status);
      figure = next;
      const bulbs = [...figure.querySelectorAll('[data-lit-bulb]')].map(cell => cell.getAttribute('aria-label'));
      status.textContent = (open ? 'OFF' : 'ON') + ' · ' + bulbs.join(' · ');
      if (focusSwitch) figure.querySelector('.exam-switch').focus({preventScroll:true});
    }
    panel.append(instruction);
    render();
    return panel;
  }
  function examBuzzerSound() {
    if (muted || !window.AudioContext) return;
    try {
      audio ||= new AudioContext();
      audio.resume().then(() => {
        if (muted) return;
        const now = audio.currentTime;
        const wave = audio.createOscillator();
        const volume = audio.createGain();
        wave.type = 'triangle';
        wave.frequency.value = 420;
        volume.gain.setValueAtTime(.07,now);
        volume.gain.exponentialRampToValueAtTime(.001,now + .32);
        wave.connect(volume).connect(audio.destination);
        wave.start(now);
        wave.stop(now + .32);
      }).catch(() => {});
    } catch { /* The diagram still shows whether the buzzer is on. */ }
  }
  function interactiveMaterialDiagram(question) {
    const panel = item('div','');
    panel.className = 'exam-material-demo';
    const instruction = item('p','แตะไม้หรือไส้ดินสอในผังเพื่อสลับตำแหน่ง');
    instruction.className = 'exam-switch-instruction';
    const status = item('p','');
    status.className = 'exam-switch-status';
    status.setAttribute('role','status');
    const sound = item('button','ฟังเสียงออด');
    sound.type = 'button';
    sound.className = 'exam-listen-buzzer';
    sound.onclick = examBuzzerSound;
    const [wood,graphite] = ['wood','graphite'].map(kind => Object.keys(question.pattern)
      .find(index => question.pattern[index].kind === kind));
    const swapped = {[wood]:question.pattern[graphite],[graphite]:question.pattern[wood]};
    let exchanged = false;
    let figure;
    function render(focusIndex) {
      const step = exchanged ? {change:swapped} : {};
      const next = examSolutionDiagram(question,step,'ตัวนำและฉนวนคนละแขนง',{
        maskId:'exam-flow-material',onMaterial:index => {
          exchanged = !exchanged;
          render(index);
        }
      });
      if (figure) figure.replaceWith(next);
      else panel.append(next,status,sound);
      figure = next;
      const lit = Boolean(figure.querySelector('[data-lit-bulb]'));
      const sounding = Boolean(figure.querySelector('[data-buzzer-on]'));
      status.textContent = (lit ? 'หลอด A ติด' : 'หลอด A ดับ') + ' · ' + (sounding ? 'ออดดัง' : 'ออดเงียบ');
      sound.hidden = !sounding || muted;
      if (focusIndex !== undefined) {
        figure.querySelector('[data-material-index="' + focusIndex + '"]').focus({preventScroll:true});
        if (sounding) examBuzzerSound();
      }
    }
    panel.append(instruction);
    render();
    return panel;
  }
  function interactiveBulbDiagram(question) {
    const panel = item('div','');
    panel.className = 'exam-bulb-demo';
    const instruction = item('p','แตะหลอด A–D เพื่อถอดทีละดวง แตะช่องเดิมเพื่อใส่คืน');
    instruction.className = 'exam-switch-instruction';
    const status = item('p','');
    status.className = 'exam-switch-status';
    status.setAttribute('role','status');
    let removed = null;
    let figure;
    function render(focusIndex) {
      const step = removed === null ? {} : {change:{[removed]:null}};
      const next = examSolutionDiagram(question,step,'ถอดหลอดจากสายร่วม',{maskId:'exam-flow-remove-bulb',onBulb:index => {
        removed = removed === index ? null : index;
        render(index);
      }});
      if (figure) figure.replaceWith(next);
      else panel.append(next,status);
      figure = next;
      const bulbs = [...figure.querySelectorAll('.exam-bulb-toggle')].map(cell => {
        const index = Number(cell.dataset.bulbIndex);
        const label = PARTS[question.pattern[index].kind][0];
        return label + (index === removed ? ' ถอดออก' : cell.hasAttribute('data-lit-bulb') ? ' สว่าง' : ' ดับ');
      });
      status.textContent = bulbs.join(' · ');
      if (focusIndex !== undefined) figure.querySelector('[data-bulb-index="' + focusIndex + '"]').focus({preventScroll:true});
    }
    panel.append(instruction);
    render();
    return panel;
  }
  function interactiveBrightnessDiagram(question) {
    const panel = item('div','');
    panel.className = 'exam-brightness-demo';
    const choices = item('div','');
    choices.className = 'exam-brightness-options';
    choices.setAttribute('role','group');
    choices.setAttribute('aria-label','เลือกวงจรเพื่อเปรียบเทียบความสว่าง');
    const labels = ['A กับ P ต่ออนุกรม','P ดวงเดียว'];
    const buttons = labels.map((label,index) => {
      const button = item('button',label);
      button.type = 'button';
      button.onclick = () => render(index);
      return button;
    });
    const status = item('p','');
    status.className = 'exam-switch-status';
    status.setAttribute('role','status');
    let figure;
    function render(index) {
      buttons.forEach((button,option) => button.setAttribute('aria-pressed',String(option === index)));
      const next = examSolutionDiagram(question,question.steps[index],labels[index],{
        maskId:'exam-flow-brightness',brightness:index === 0 ? 'series' : 'single'
      });
      if (figure) figure.replaceWith(next);
      else panel.append(next,status);
      figure = next;
      status.textContent = index === 0 ? 'หลอด P สว่างน้อยกว่า · กระแสในวงจรน้อยลง' :
        'หลอด P สว่างกว่า · กระแสในวงจรมากขึ้น';
    }
    choices.append(...buttons);
    panel.append(choices);
    render(0);
    return panel;
  }
  function examSolutionIllustration(question,index) {
    const group = item('div','');
    group.className = 'exam-solution-group';
    const legend = item('p','');
    legend.className = 'exam-solution-legend';
    legend.append(item('span','เส้นเขียว · กระแสไหล'),item('span','! สีส้ม · จุดวงจรเปิด'));
    group.append(legend);
    if (index < 3) {
      if (index === 2) group.append(interactiveExamDiagram(examQuestions[1],'ข้อ 2 · สวิตช์คนละแขนงกับมอเตอร์','exam-flow-compare-motor'));
      group.append(interactiveExamDiagram(question,'ข้อ ' + (index + 1) + ' · ทดลองสวิตช์','exam-flow-' + index));
      return group;
    }
    if (index === 4) {
      group.append(interactiveBulbDiagram(question));
      return group;
    }
    if (index === 5) group.append(interactiveBrightnessDiagram(question));
    else group.append(interactiveMaterialDiagram(question));
    return group;
  }
  function revealExamDiagram(figure, controls = figure) {
    const dialog = get('exam-summary');
    const frame = dialog.getBoundingClientRect();
    const circuit = figure.getBoundingClientRect();
    const controlBounds = controls.getBoundingClientRect();
    const top = frame.top + 8;
    const bottom = top + dialog.clientHeight - 16;
    const first = circuit.bottom - controlBounds.top <= bottom - top ? controlBounds.top : circuit.top;
    if (first < top) dialog.scrollTop += first - top;
    else if (circuit.bottom > bottom) dialog.scrollTop += circuit.bottom - bottom;
  }
  function showExamSummary(lastAnswer = '') {
    const explanation = get('exam-summary-answer');
    explanation.hidden = !lastAnswer;
    explanation.textContent = lastAnswer ? '✓ ตอบถูก · ' + lastAnswer : '';
    get('exam-summary-score').textContent = 'ผ่านครบ ' + examPassed.size + ' / ' + examQuestions.length + ' ข้อ';
    get('exam-summary-list').replaceChildren(...examQuestions.map((question,index) => {
      const row = item('li','');
      const status = item('strong','✓ ผ่าน');
      const details = item('details','');
      const toggle = item('summary','ดูเฉลย');
      toggle.setAttribute('aria-label','ดูเฉลย ' + question.title);
      const answer = item('p','คำตอบที่ถูก · ' + String.fromCharCode(65 + question.key) + ' · ' + question.answers[question.key]);
      answer.className = 'exam-correct-answer';
      let illustration = examSolutionIllustration(question,index);
      const reset = item('button','คืนค่าเริ่มต้น');
      reset.type = 'button';
      reset.className = 'exam-reset-diagram';
      reset.setAttribute('aria-label','คืนค่าเริ่มต้น ข้อ ' + (index + 1));
      const actions = item('div','');
      actions.className = 'exam-reset-actions';
      const notice = item('span','');
      notice.className = 'exam-reset-notice';
      notice.setAttribute('role','status');
      let noticeTimer;
      reset.onclick = () => {
        const original = examSolutionIllustration(question,index);
        illustration.replaceWith(original);
        illustration = original;
        notice.textContent = 'คืนค่าแล้ว';
        clearTimeout(noticeTimer);
        noticeTimer = setTimeout(() => { notice.textContent = ''; },1800);

        if (window.matchMedia('(max-width: 760px)').matches) {
          requestAnimationFrame(() => {
            const figure = original.querySelector('.exam-solution');
            if (!figure || !details.open || !original.isConnected) return;
            revealExamDiagram(figure,actions);
          });
        }
      };
      actions.append(reset,notice);
      details.append(toggle,answer,actions,illustration,item('p',question.explain));
      const navigation = item('div','');
      navigation.className = 'exam-solution-navigation';
      for (const [offset,label,sibling] of [
        [-1,'ดูเฉลยข้อก่อนหน้า','previousElementSibling'],
        [1,'ดูเฉลยข้อถัดไป','nextElementSibling']
      ]) {
        if (index + offset < 0 || index + offset >= examQuestions.length) continue;
        const button = item('button',label);
        button.type = 'button';
        if (offset < 0) button.className = 'exam-previous-solution';
        button.onclick = () => {
          const destination = row[sibling].querySelector('details');
          destination.open = true;
          const figure = destination.querySelector('.exam-solution');
          figure.tabIndex = -1;
          figure.focus({preventScroll:true});
          revealExamDiagram(figure);
        };
        navigation.append(button);
      }
      const backToList = item('button','กลับไปเลือกรายการข้อ');
      backToList.type = 'button';
      backToList.className = 'exam-back-to-list';
      backToList.onclick = () => {
        const list = get('exam-summary-list');
        for (const expanded of list.querySelectorAll('details[open]')) expanded.open = false;
        const dialog = get('exam-summary');
        dialog.scrollTop += list.getBoundingClientRect().top - dialog.getBoundingClientRect().top - 8;
        list.querySelector('summary').focus({preventScroll:true});
      };
      navigation.append(backToList);
      details.append(navigation);
      row.append(item('span',question.title),status,details);
      return row;
    }));
    get('exam-summary').showModal();
  }
  get('open-exam-summary').onclick = () => showExamSummary();
  get('open-exam').onclick = () => {
    const pending = stages.findIndex(stage => stage.goal === 'exam' && !examPassed.has(stage.index));
    load(pending >= 0 ? pending : stages.findIndex(stage => stage.goal === 'exam'));
    get('stage-select').focus({preventScroll:true});
  };
  function runCircuit(grade = true) {
    const stage = currentStage();
    const alreadyObserved = observedOriginal(stage);
    result = analyze(board, switchOpen, columns);
    const {paths, powered, shorted, sources} = result;
    const contains = (path, kind) => path.cells.some(i => board[i].kind === kind);
    if (grade && stage.goal === 'material' && !paths.length && board.some(part => part?.kind === 'plastic')) {
      const metalBoard = board.map(part => part?.kind === 'plastic' ? {...part, kind:'metal'} : part);
      observations.insulator ||= analyze(metalBoard, switchOpen, columns).paths.some(path =>
        contains(path,'plastic') && contains(path,'bulb'));
    }
    if (grade && stage.goal === 'fan') {
      const closed = switchOpen ? analyze(board, false, columns) : result;
      const open = switchOpen ? result : analyze(board, true, columns);
      const fanControlled = [...closed.powered].some(i => board[i].kind === 'fan' && !open.powered.has(i)) &&
        !open.shorted && closed.paths.some(path => contains(path,'switch') && contains(path,'fan'));
      if (fanControlled && (!switchOpen || observations.fanOn)) observations[switchOpen ? 'fanOff' : 'fanOn'] = true;
    }
    if (grade) observations.short ||= shorted;
    const status = shorted ? 'ลัดวงจร' : powered.size ? 'ทำงาน ' + powered.size + ' ชิ้น' : 'วงจรเปิด';
    let message = shorted ? 'พบเส้นทางเชื่อมสองขั้วที่เลี่ยงอุปกรณ์ทั้งหมด ระบบจำลองตัดไฟแล้ว' :
      powered.size ? 'เส้นทางปิดทำให้อุปกรณ์ที่สว่างบนกระดานทำงาน' :
      'ยังไม่มีเส้นทางปิดผ่านอุปกรณ์ ลองตรวจทิศทางขั้ว สายต่อ และสวิตช์';
    if (sources !== 1) message = 'วงจรนี้ต้องใช้ถ่านไฟฉาย 1 แผ่น ขณะนี้มี ' + sources + ' แผ่น';
    if (result.limited) message = 'วงจรมีเส้นทางให้ตรวจจำนวนมาก ลองลดทางแยกก่อนทดสอบอีกครั้ง';
    const filled = completedTargets();
    const finished = filled === targets.size;
    if (!finished) message += ' ทำถูกแล้ว ' + filled + '/' + targets.size + ' จุด';
    get('power').textContent = result.limited ? 'ตรวจได้ไม่ครบ' : sources === 1 ? status : 'ตรวจแหล่งจ่าย';
    if (!grade) {
      get('result').textContent = message + ' · กดทดสอบวงจรเพื่อบันทึกผล';
      renderBoard();
      return;
    }
    testPending = false;
    if (stage.goal === 'exam' || stage.goal === 'materials') {
      const trial = findExamTrial(stage, board, columns, switchOpen);
      if (trial < 0) {
        message += ' · ตรวจผังอ้างอิงและเงื่อนไขในรายการทดลอง';
      } else if (stage.goal === 'exam' && trial > 0 && !trials.has(0)) {
        message = 'ทดสอบวงจรตามภาพในรายการแรกก่อน แล้วจึงเปลี่ยนเงื่อนไข';
      } else {
        const devices = [...powered].sort((a,b) => a-b).map(i => PARTS[board[i].kind][0]);
        let outcome = devices.length ? devices.join(', ') + ' ทำงาน' : 'ไม่มีอุปกรณ์ทำงาน';
        if (stage.goal === 'materials') outcome = powered.size ? 'หลอดติด · ตัวนำไฟฟ้า' : 'หลอดดับ · ฉนวนไฟฟ้า';
        if (stage.index === 5) outcome += trial === 0 ? ' · P สว่างน้อยกว่า' : ' · P สว่างมากกว่า';
        trials.set(trial,outcome);
        renderTrialLog(stage);
        if (trials.size === stage.steps.length) {
          message = 'ทดลองครบแล้ว ตอบคำถามจากผลที่สังเกตได้';
          showQuiz(stage);
        } else message = 'บันทึกผลแล้ว ลองเงื่อนไขถัดไปในรายการ';
      }
    } else if (stage.goal === 'assessment') {
      get('next').hidden = true;
      get('next').removeAttribute('data-stage-next');
      const correct = finished && matchesAssessment(stage.type, board, result, columns);
      get('feedback').dataset.tone = correct ? 'right' : 'wrong';
      get('feedback').textContent = correct ? 'ผ่านข้อนี้แล้ว! ' + stage.explanation :
        'ยังไม่ตรงกับภาพ ลองตรวจจำนวนอุปกรณ์และเส้นทางของแต่ละแขนง แล้วทดสอบอีกครั้ง';
      answerSound(correct);
      if (correct) {
        message = 'ต่อวงจรถูกต้องแล้ว ตอบคำถามเพื่อรับคะแนน';
        showQuiz(stage);
      }
    } else if (current < stageCount && finished && meetsGoal(stage.goal, board, result, switchOpen, observations)) {
      message += ' ภารกิจสำเร็จ ตอบคำถามเพื่อผ่านด่าน';
      if (stage.goal === 'fan' && switchOpen) message = 'พัดลมหยุดเมื่อเปิดสวิตช์ ทดสอบครบทั้งสองสถานะแล้ว ตอบคำถามเพื่อผ่านด่าน';
      const repaired = observedOriginal(stage);
      if (repaired) message = 'หลอดไฟสว่างแล้ว วงจรปิดและมีกระแสไฟฟ้าไหลผ่านหลอด';
      showQuiz(stage,!repaired);
      buddy('happy', repaired ? 'หลอดไฟสว่างแล้ว! กดตอบคำถามเมื่อพร้อมนะ' :
        'ทำวงจรสำเร็จแล้ว! เลือกคำตอบของด่านได้เลย');
    } else if (current < stageCount) {
      hideQuestion();
      if (finished && stage.goal === 'material' && !observations.insulator) message = 'ใช้พลาสติกแล้วกดทดสอบก่อน จากนั้นจึงเปลี่ยนเป็นคลิปโลหะ';
      else if (finished && stage.goal === 'repair' && !observations.short) message = 'กดคืนค่าเริ่มต้น แล้วทดสอบวงจรเดิมก่อนลบสายทางลัด';
      else if (finished && stage.goal === 'fan') message += observations.fanOn ? ' · สลับเป็น OFF แล้วกดทดสอบอีกครั้ง' : ' · เริ่มจากสวิตช์ ON แล้วกดทดสอบ';
      else message += ' ลองตรวจเป้าหมายของด่านอีกครั้ง';
      buddy(shorted ? 'think' : 'ready', shorted ? 'เจอทางลัดแล้ว! มองหาสายที่ข้ามอุปกรณ์นะ' : 'สังเกตบล็อกและขั้วที่หันเข้าหากัน แล้วลองอีกครั้ง');
    }
    renderTestInstruction(stage);
    get('result').textContent = message;
    renderBoard();
    if (!get('repair-success').hidden && window.matchMedia('(max-width: 760px)').matches) {
      requestAnimationFrame(() => {
        if (stage !== currentStage() || get('repair-success').hidden) return;
        get('board').querySelector('.active[data-part="bulb"]')?.scrollIntoView({block:'nearest',inline:'nearest'});
      });
    }
    if (!alreadyObserved && observedOriginal(stage) && window.matchMedia('(max-width: 760px)').matches) {
      requestAnimationFrame(() => {
        if (stage !== currentStage()) return;
        if (stage.goal === 'material') get('palette').scrollLeft = 0;
        get('board').querySelector('[data-edit-target]')?.scrollIntoView({block:'nearest',inline:'nearest'});
      });
    }
  }
  get('run').onclick = () => runCircuit();
  function showStagePassed(explanation, label = 'ผ่านด่านแล้ว', hasNext = true) {
    const badge = item('strong','✓ ' + label);
    badge.className = 'stage-pass-badge';
    const feedback = get('feedback');
    feedback.dataset.tone = 'right';
    feedback.replaceChildren(badge,document.createTextNode(explanation));
    const next = get('next');
    next.hidden = !hasNext;
    if (hasNext) {
      next.setAttribute('data-stage-next','');
      next.focus({preventScroll:true});
      get('stage-result-actions').scrollIntoView({block:'nearest'});
    }
  }
  function checkAnswer(answer, button) {
    const stage = currentStage();
    const correct = answer === stage.key;
    const feedback = get('feedback');
    answerSound(correct);
    if (!correct) {
      button.dataset.tone = 'wrong';
      feedback.dataset.tone = 'wrong';
      feedback.textContent = 'ยังไม่ถูก ลองตอบใหม่ได้เลย';
      buddy('think', 'ลองนึกถึงผลที่เห็นตอนทดสอบวงจร แล้วเลือกอีกครั้งนะ');
      return;
    }
    const exam = stage.goal === 'exam';
    const previouslyComplete = exam && examComplete();
    if (exam && !examPassed.has(stage.index)) {
      examPassed.add(stage.index);
      saveActivityCompletion();
    }
    if (stage.goal === 'assessment' && !assessmentPassed.has(stage.index)) {
      assessmentPassed.add(stage.index);
      saveActivityCompletion();
    }
    if (stage.goal === 'materials') {
      get('next').textContent = 'ดูผลการเรียน';
      if (!materialsPassed) {
        materialsPassed = true;
        saveActivityCompletion();
      }
    }
    if (current < stageCount) recordPracticePass(current);
    if (current === stageCount - 1 && practicePassed.size < stageCount) get('next').textContent = 'ไปด่านที่ยังไม่ผ่าน';
    [...get('options').children].forEach(option => { option.disabled = true; });
    button.dataset.tone = 'right';
    if (exam && examComplete()) get('next').textContent = 'ดูสรุปผล';
    showStagePassed(stage.explain,exam ? 'ตอบถูก' : 'ผ่านด่านแล้ว');
    buddy('happy', exam && examComplete() ? 'เก่งมาก! ตะลุยข้อสอบครบทั้งหกข้อแล้ว' :
      practicePassed.size === stageCount ? 'เก่งมาก! ผ่านครบทุกด่านแล้ว' : 'ติ๊ง! ตอบถูกแล้ว');
    renderNav();
    if (exam && !previouslyComplete && examComplete()) {
      presentQuestion(false);
      showExamSummary(stage.explain);
    }
  }
  get('next').onclick = () => {
    if (currentStage().goal === 'materials') {
      presentQuestion(false);
      showLearningReport();
      return;
    }
    if (currentStage().goal === 'exam') {
      if (examComplete()) {
        presentQuestion(false);
        showExamSummary();
      } else {
        const pending = (stage,index) => stage.goal === 'exam' && index !== current && !examPassed.has(stage.index);
        const later = stages.findIndex((stage,index) => index > current && pending(stage,index));
        load(later >= 0 ? later : stages.findIndex(pending));
        window.scrollTo(0,0);
      }
      return;
    }
    if (get('next').hasAttribute('data-award-next') ||
        (current === stageCount - 1 && practicePassed.size === stageCount)) {
      hideQuestion();
      get('make-award').focus();
      get('make-award').click();
    } else {
      load(current === stageCount - 1 ? nextPracticeIndex() : current + 1);
      window.scrollTo(0,0);
    }
  };
  function learningReport() {
    const groups = [
      {title:'ด่านฝึก',key:'practice',activities:[]},
      {title:'ทดลองตัวนำและฉนวน',key:'materials',activities:[]},
      {title:'ทดสอบภาคปฏิบัติ',key:'assessment',activities:[]},
      {title:'ตะลุยข้อสอบ',key:'exam',activities:[]}
    ];
    stages.forEach((stage,index) => {
      const key = index < stageCount ? 'practice' : stage.goal;
      const group = groups.find(entry => entry.key === key);
      if (group) group.activities.push({title:stage.title,index,complete:activityPassed(stage,index)});
    });
    let points = 0;
    let total = 0;
    for (const group of groups) {
      group.points = group.activities.filter(activity => activity.complete).length;
      points += group.points;
      total += group.activities.length;
    }
    return {groups,points,total,complete:points === total};
  }
  function saveActivityCompletion() {
    if (!learningCompletedAt && learningReport().complete) learningCompletedAt = Date.now();
    save();
  }
  function learningCompletionDate() {
    return learningCompletedAt ? 'วันที่ผ่านครบ ' + new Date(learningCompletedAt).toLocaleDateString('th-TH',{
      dateStyle:'long',timeZone:'Asia/Bangkok'
    }) : 'วันที่ผ่านครบ · รุ่นเดิมไม่ได้บันทึก';
  }
  function learningStatus(complete) {
    return complete ? 'ผ่านแล้ว' : 'ยังไม่ผ่าน';
  }
  function showLearningReport(jumpToPending = false) {
    const {groups,total,points,complete} = learningReport();
    get('learning-report-score').textContent = player + ' · คะแนนกิจกรรม ' + points + ' / ' + total + ' · เหลือ ' + (total - points) + ' กิจกรรม';
    const date = get('learning-report-date');
    date.hidden = !complete;
    date.textContent = complete ? learningCompletionDate() : '';
    get('learning-report-list').replaceChildren(...groups.map(({title,points,activities}) => {
      const section = item('section','');
      section.className = 'learning-report-group';
      const heading = item('h3',title + ' · ' + points + ' / ' + activities.length);
      const list = item('ul','');
      for (const {title,index,complete} of activities) {
        const row = item('li','');
        row.className = 'learning-activity';
        const name = item('strong',title);
        const status = item('span',(complete ? '✓ ' : '') + learningStatus(complete));
        status.className = complete ? 'learning-status complete' : 'learning-status';
        row.append(name,status);
        if (!complete) {
          const open = item('button','ไปทำกิจกรรม');
          open.type = 'button';
          open.setAttribute('aria-label','ไปทำกิจกรรม ' + title);
          open.onclick = () => {
            get('learning-report').close();
            load(index);
            window.scrollTo(0,0);
            get('stage-select').focus({preventScroll:true});
          };
          row.append(open);
        }
        list.append(row);
      }
      section.append(heading,list);
      return section;
    }));
    get('learning-report-complete').hidden = !complete;
    get('report-preview-button').hidden = !complete;
    const dialog = get('learning-report');
    dialog.showModal();
    const next = jumpToPending && dialog.querySelector('.learning-activity button');
    if (next) {
      const row = next.closest('.learning-activity');
      row.setAttribute('data-next-activity','');
      row.setAttribute('aria-current','step');
      dialog.scrollTop += row.getBoundingClientRect().top - dialog.getBoundingClientRect().top - 12;
      next.focus({preventScroll:true});
    } else {
      dialog.scrollTop = 0;
      get('learning-report-title').focus({preventScroll:true});
    }
  }
  function drawLearningReport() {
    const {groups,points,total} = learningReport();
    const canvas = get('learning-report-print');
    const ink = canvas.getContext('2d');
    const text = (value,x,y,size,weight,color,maxWidth) => {
      ink.font = weight + ' ' + size + 'px "Noto Sans Thai", sans-serif';
      ink.fillStyle = color;
      ink.fillText(value,x,y,maxWidth);
    };
    ink.fillStyle = '#ffffff';
    ink.fillRect(0,0,canvas.width,canvas.height);
    ink.fillStyle = '#14513a';
    ink.fillRect(0,0,canvas.width,112);
    text('ผลการเรียน เมืองจิ๋ว พลังไฟ',44,72,45,800,'#fff',912);
    text('ชื่อนักเรียน ' + player,44,171,37,800,'#143f32',912);
    text(learningCompletionDate(),44,218,29,650,'#294c43',912);
    text('คะแนน ' + points + '/' + total + ' · ผ่านครบแล้ว',44,266,35,800,'#14513a',912);
    let top = 306;
    let number = 0;
    for (const {title,points:groupPoints,activities} of groups) {
      ink.fillStyle = '#dff3e8';
      ink.fillRect(44,top,912,44);
      text(title + ' · ' + groupPoints + '/' + activities.length,57,top+32,29,800,'#143f32',885);
      top += 47;
      for (const activity of activities) {
        number++;
        if (number % 2 === 0) {
          ink.fillStyle = '#f3f8f5';
          ink.fillRect(44,top,912,43);
        }
        text(number + '.',57,top+32,28,700,'#35594c',46);
        text(activity.title,108,top+32,29,650,'#14362d',668);
        text(learningStatus(activity.complete),806,top+32,28,800,activity.complete ? '#0c5a3b' : '#80520a',140);
        top += 43;
      }
      top += 11;
    }
    return canvas;
  }
  get('learning-report-button').onclick = () => showLearningReport();
  get('return-learning-report').onclick = () => showLearningReport(true);
  let reportZoom = 100;
  const reportViewport = get('report-preview-scroll');
  const reportFingers = new Map();
  let reportGesture, reportTapStart, previousReportTap;
  function setReportZoom(zoom) {
    reportZoom = Math.max(100,Math.min(250,zoom));
    get('report-preview-image').style.setProperty('--report-zoom',reportZoom + '%');
    get('report-zoom-value').textContent = Math.round(reportZoom) + '%';
    get('report-zoom-out').disabled = reportZoom === 100;
    get('report-zoom-in').disabled = reportZoom === 250;
  }
  function reportTouchPosition() {
    const [first,second] = reportFingers.values();
    if (!first) return null;
    if (!second) return first;
    return {
      x:(first.x + second.x) / 2,
      y:(first.y + second.y) / 2,
      distance:Math.max(1,Math.hypot(first.x - second.x,first.y - second.y))
    };
  }
  function startReportGesture() {
    const touch = reportTouchPosition();
    reportGesture = touch && {...touch,zoom:reportZoom,left:reportViewport.scrollLeft,top:reportViewport.scrollTop};
  }
  function finishReportTap(event) {
    if (reportTapStart?.id !== event.pointerId) return;
    const start = reportTapStart;
    reportTapStart = null;
    const now = performance.now();
    if (now - start.time > 300 || Math.hypot(event.clientX - start.x,event.clientY - start.y) > 10) {
      previousReportTap = null;
      return;
    }
    const last = previousReportTap;
    if (!last || now - last.time > 350 || Math.hypot(event.clientX - last.x,event.clientY - last.y) > 32) {
      previousReportTap = {x:event.clientX,y:event.clientY,time:now};
      return;
    }
    previousReportTap = null;
    const frame = reportViewport.getBoundingClientRect();
    const x = event.clientX - frame.left - reportViewport.clientLeft;
    const y = event.clientY - frame.top - reportViewport.clientTop;
    const oldZoom = reportZoom;
    const left = reportViewport.scrollLeft;
    const top = reportViewport.scrollTop;
    setReportZoom(oldZoom === 100 ? 200 : 100);
    const ratio = reportZoom / oldZoom;
    reportViewport.scrollLeft = (left + x) * ratio - x;
    reportViewport.scrollTop = (top + y) * ratio - y;
  }
  reportViewport.addEventListener('pointerdown',event => {
    if (event.pointerType !== 'touch' || reportFingers.size >= 2) return;
    if (reportFingers.size === 0 && event.target === get('report-preview-image')) {
      reportTapStart = {id:event.pointerId,x:event.clientX,y:event.clientY,time:performance.now()};
    } else {
      reportTapStart = null;
      previousReportTap = null;
    }
    reportViewport.setPointerCapture(event.pointerId);
    reportFingers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    startReportGesture();
  });
  reportViewport.addEventListener('pointermove',event => {
    if (!reportFingers.has(event.pointerId) || !reportGesture) return;
    if (reportTapStart?.id === event.pointerId &&
        Math.hypot(event.clientX - reportTapStart.x,event.clientY - reportTapStart.y) > 10) {
      reportTapStart = null;
      previousReportTap = null;
    }
    reportFingers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    const touch = reportTouchPosition();
    if (reportGesture.distance) {
      setReportZoom(reportGesture.zoom * touch.distance / reportGesture.distance);
    }
    const ratio = reportZoom / reportGesture.zoom;
    const frame = reportViewport.getBoundingClientRect();
    const left = frame.left + reportViewport.clientLeft;
    const top = frame.top + reportViewport.clientTop;
    reportViewport.scrollLeft = (reportGesture.left + reportGesture.x - left) * ratio - (touch.x - left);
    reportViewport.scrollTop = (reportGesture.top + reportGesture.y - top) * ratio - (touch.y - top);
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) {
    reportViewport.addEventListener(type,event => {
      if (!reportFingers.delete(event.pointerId)) return;
      if (type === 'pointerup') finishReportTap(event);
      else {
        reportTapStart = null;
        previousReportTap = null;
      }
      startReportGesture();
    });
  }
  get('report-preview').addEventListener('close',() => {
    reportFingers.clear();
    reportGesture = null;
    reportTapStart = null;
    previousReportTap = null;
  });
  const reportImageFilename = 'ผลการเรียน-เมืองจิ๋วพลังไฟ.png';
  get('report-preview-button').onclick = () => {
    if (!learningReport().complete) return;
    get('report-share-status').textContent = '';
    get('report-preview-image').src = drawLearningReport().toDataURL('image/png');
    setReportZoom(100);
    get('report-preview').showModal();
    reportViewport.scrollTop = 0;
    reportViewport.scrollLeft = 0;
  };
  get('report-zoom-out').onclick = () => setReportZoom(reportZoom - 25);
  get('report-zoom-in').onclick = () => setReportZoom(reportZoom + 25);
  get('report-zoom-fit').onclick = () => setReportZoom(100);
  get('report-png').onclick = () => {
    const link = item('a','');
    link.download = reportImageFilename;
    link.href = get('report-preview-image').src;
    document.body.append(link);
    link.click();
    link.remove();
  };
  get('report-share').onclick = async () => {
    const button = get('report-share');
    const status = get('report-share-status');
    const fallback = 'กดบันทึกผลเป็น PNG แล้วแนบภาพในแชต LINE ของครู';
    status.textContent = '';
    if (!navigator.share || !navigator.canShare) {
      status.textContent = fallback;
      return;
    }
    try {
      const dataUrl = get('report-preview-image').src;
      const encoded = dataUrl.slice(dataUrl.indexOf(',') + 1);
      const bytes = Uint8Array.from(atob(encoded),character => character.charCodeAt(0));
      const file = new File([bytes],reportImageFilename,{type:'image/png'});
      const data = {files:[file]};
      if (!navigator.canShare(data)) {
        status.textContent = fallback;
        return;
      }
      button.disabled = true;
      await navigator.share(data);
    } catch (error) {
      if (error.name !== 'AbortError') status.textContent = fallback;
    } finally {
      button.disabled = false;
    }
  };
  get('report-pdf').onclick = () => {
    drawLearningReport();
    document.body.dataset.print = 'learning-report';
    window.print();
  };
  get('teacher-key-button').onclick = () => {
    get('teacher-unlock').hidden = false;
    get('teacher-answers').hidden = true;
    get('teacher-pin').value = '';
    get('teacher-error').textContent = '';
    get('teacher-key').showModal();
  };
  get('teacher-unlock').onsubmit = async event => {
    event.preventDefault();
    const field = get('teacher-pin');
    const dialog = get('teacher-key');
    try {
      const digest = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(field.value.trim()));
      if (!dialog.open) return;
      field.value = '';
      const hash = Array.from(new Uint8Array(digest),byte => byte.toString(16).padStart(2,'0')).join('');
      if (hash !== 'bcaac105c75e7c19ae4e3d6417975722a986d53a115fa7e697235f880797cbbd') {
        get('teacher-error').textContent = 'รหัสไม่ถูกต้อง ลองใหม่ได้';
        field.focus();
        return;
      }
      const rows = stages.filter(stage => stage.goal).map(stage => {
        const row = item('li','');
        row.append(item('strong',stage.title));
        if (stage.answers) row.append(item('p',stage.q),item('p','คำตอบ · ' + stage.answers[stage.key]),item('p',stage.explain));
        else row.append(...matches.map(([,label,,description]) => item('p',label + ' · ' + description)));
        return row;
      });
      get('teacher-answers').replaceChildren(...rows);
      get('teacher-answers').hidden = false;
      get('teacher-unlock').hidden = true;
    } catch {
      get('teacher-error').textContent = 'เปิดเฉลยไม่ได้ในเบราว์เซอร์นี้ ให้เปิดผ่าน HTTPS หรือ localhost';
    }
  };
  const certificate = get('certificate-art');
  const certificateMascot = new Image();
  const certificateLogo = new Image();
  function drawCertificate(name, date, elapsed, mascotReady = false) {
    const ink = certificate.getContext('2d');
    const {width,height} = certificate;
    const navy = '#173554';
    const gold = '#c99a43';
    const paper = ink.createLinearGradient(0,0,width,height);
    paper.addColorStop(0,'#ffffff');
    paper.addColorStop(.65,'#f7fdff');
    paper.addColorStop(1,'#e4f6ff');
    ink.fillStyle = paper;
    ink.fillRect(0,0,width,height);
    for (const [fill,points] of [
      ['#123e64',[[0,0],[460,0],[0,310]]],
      ['#238bc0',[[80,0],[660,0],[330,72]]],
      ['#72d8ed',[[365,0],[850,0],[650,59],[240,59]]],
      ['#123e64',[[1800,1200],[1375,1200],[1800,921]]],
      ['#238bc0',[[1710,1200],[1090,1200],[1465,1132]]],
      ['#72d8ed',[[1450,1200],[940,1200],[1150,1140],[1600,1140]]]
    ]) {
      ink.fillStyle = fill;
      ink.beginPath();
      points.forEach(([x,y],index) => index ? ink.lineTo(x,y) : ink.moveTo(x,y));
      ink.closePath();
      ink.fill();
    }
    ink.lineWidth = 5;
    ink.strokeStyle = navy;
    ink.strokeRect(35,35,width - 70,height - 70);
    ink.lineWidth = 2;
    ink.strokeStyle = gold;
    ink.strokeRect(53,53,width - 106,height - 106);
    for (const [x,y,sx,sy] of [[78,78,1,1],[1722,78,-1,1],[78,1122,1,-1],[1722,1122,-1,-1]]) {
      ink.save();
      ink.translate(x,y);
      ink.scale(sx,sy);
      ink.beginPath();
      ink.moveTo(0,105);
      ink.lineTo(0,35);
      ink.lineTo(35,0);
      ink.lineTo(105,0);
      ink.stroke();
      ink.restore();
    }
    if (mascotReady) {
      const logoWidth = certificateLogo.naturalWidth;
      const logoHeight = certificateLogo.naturalHeight;
      ink.drawImage(certificateLogo,logoWidth * .12,logoHeight * .115,logoWidth * .72,logoHeight * .70,139,116,208,202);
      const x = 1400, y = 106, artWidth = 260, artHeight = 230;
      const imageWidth = certificateMascot.naturalWidth;
      const imageHeight = certificateMascot.naturalHeight;
      ink.save();
      ink.beginPath();
      ink.roundRect(x,y,artWidth,artHeight,24);
      ink.clip();
      ink.drawImage(certificateMascot,imageWidth * .15,imageHeight * .245,imageWidth * .69,
        imageHeight * .455,x,y,artWidth,artHeight);
      ink.restore();
      ink.beginPath();
      ink.roundRect(x,y,artWidth,artHeight,24);
      ink.lineWidth = 3;
      ink.strokeStyle = gold;
      ink.stroke();
    }
    ink.fillStyle = navy;
    ink.beginPath();
    ink.arc(width / 2,190,76,0,2 * Math.PI);
    ink.fill();
    ink.fillStyle = '#ffdb79';
    ink.beginPath();
    ink.moveTo(912,128);
    ink.lineTo(858,198);
    ink.lineTo(893,198);
    ink.lineTo(883,250);
    ink.lineTo(940,177);
    ink.lineTo(904,177);
    ink.closePath();
    ink.fill();
    ink.textAlign = 'center';
    ink.textBaseline = 'middle';
    const line = (value, y, size, weight, color = navy, limit = 1520) => {
      ink.fillStyle = color;
      ink.font = weight + ' ' + size + 'px "Noto Sans Thai", sans-serif';
      const actual = ink.measureText(value).width;
      if (actual > limit) ink.font = weight + ' ' + Math.floor(size * limit / actual) + 'px "Noto Sans Thai", sans-serif';
      ink.fillText(value,width / 2,y,limit);
    };
    line('เมืองจิ๋ว พลังไฟ',304,39,750,'#216455');
    line('ใบประกาศนักต่อวงจร',406,86,850);
    line('ขอมอบใบประกาศฉบับนี้ให้แก่',513,36,500);
    line(name,633,94,850,'#176852',1480);
    ink.beginPath();
    ink.moveTo(260,709);
    ink.lineTo(1540,709);
    ink.stroke();
    line('ผ่านกิจกรรมต่อวงจรไฟฟ้าครบทั้ง ' + stageCount + ' ด่าน',778,44,750);
    line('วันที่ผ่านครบ ' + date,855,38,650);
    line('เวลาที่ใช้ ' + elapsed + ' นาที:วินาที',916,29,500);
    line('ลงนาม นางโสภิตรา จิตชู',1014,42,750);
    line('ผู้ออกแบบระบบ',1070,27,500,'#15567d');
    certificate.setAttribute('aria-label','ใบประกาศนักต่อวงจร มอบให้ ' + name + ' ผ่านครบ ' + stageCount +
      ' ด่าน วันที่ ' + date + ' ลงนาม นางโสภิตรา จิตชู' + (mascotReady ? ' พร้อมภาพน้องวงจร' : ''));
  }
  get('make-award').onclick = async () => {
    if (!player || practicePassed.size !== stageCount) return;
    const name = player;
    const date = new Date(completedAt).toLocaleDateString('th-TH',{dateStyle:'long',timeZone:'Asia/Bangkok'});
    const elapsed = formatTime(completedAt - startedAt);
    const ready = [certificateMascot,certificateLogo].every(image => image.complete && image.naturalWidth > 0);
    get('save-certificate').disabled = !ready;
    get('certificate-status').textContent = ready ? '' : 'กำลังโหลดภาพประกอบ';
    drawCertificate(name,date,elapsed,ready);
    const preview = get('certificate');
    if (!preview.open) preview.showModal();
    if (!certificateMascot.getAttribute('src')) certificateMascot.src = 'nong-wong-chon.jpeg';
    if (!certificateLogo.getAttribute('src')) certificateLogo.src = 'certificate-logo.png';
    try {
      await Promise.all([certificateMascot.decode(),certificateLogo.decode()]);
      if (player !== name || !get('certificate').open) return;
      drawCertificate(name,date,elapsed,true);
      get('save-certificate').disabled = false;
      get('certificate-status').textContent = '';
      await document.fonts?.ready;
      if (player === name && get('certificate').open) drawCertificate(name,date,elapsed,true);
    } catch {
      certificateMascot.removeAttribute('src');
      certificateLogo.removeAttribute('src');
      if (player === name && get('certificate').open) {
        get('certificate-status').textContent = 'โหลดภาพประกอบไม่สำเร็จ กดรับใบประกาศอีกครั้งเพื่อลองใหม่';
      }
    }
  };
  get('save-certificate').onclick = () => {
    const link = item('a','');
    link.download = 'ใบประกาศ-เมืองจิ๋วพลังไฟ.png';
    link.href = certificate.toDataURL('image/png');
    document.body.append(link);
    link.click();
    link.remove();
  };
  function renderSound() {
    get('sound').textContent = muted ? '🔇 เปิดเสียง' : '🔊 ปิดเสียง';
    get('sound').setAttribute('aria-pressed', String(!muted));
  }
  try { muted = localStorage.getItem('circuit-quest-muted') === 'true'; }
  catch { /* Default to sound enabled. */ }
  renderSound();
  get('sound').onclick = () => {
    muted = !muted;
    renderSound();
    try { localStorage.setItem('circuit-quest-muted', String(muted)); }
    catch { /* The setting still applies to the current page. */ }
  };
  const nameInput = get('player-name');
  nameInput.oninput = () => nameInput.setCustomValidity('');
  get('start-form').onsubmit = event => {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (!name) {
      nameInput.setCustomValidity('กรุณากรอกชื่อก่อนเริ่มกิจกรรม');
      nameInput.reportValidity();
      return;
    }
    player = name;
    let saved = progressByName.get(player);
    legacyPassed = 0;
    try {
      saved ||= JSON.parse(localStorage.getItem('circuit-quest-v3:' + player) || 'null');
      if (!saved?.passed) {
        const older = JSON.parse(localStorage.getItem('circuit-quest-v2:' + player) || 'null');
        if (Number.isInteger(older?.passed)) legacyPassed = Math.max(0,Math.min(stageCount - 1,older.passed));
        saved ||= older && {passed:0, startedAt:older.startedAt};
      }
    }
    catch { /* Continue with in-memory progress. */ }
    const previousCount = Number.isInteger(saved?.passed) ? Math.max(0,Math.min(stageCount,saved.passed)) : 0;
    practicePassed = new Set(Array.isArray(saved?.practice) ?
      saved.practice.filter(index => Number.isInteger(index) && index >= 0 && index < stageCount) :
      Array.from({length:previousCount},(_,index) => index));
    materialsPassed = Boolean(saved?.materialsPassed);
    assessmentPassed = new Set(Array.isArray(saved?.assessedQuiz) ?
      saved.assessedQuiz.filter(index => Number.isInteger(index) && index >= 0 && index < assessments.length) : []);
    examPassed = new Set(Array.isArray(saved?.exams) ? saved.exams.filter(index =>
      Number.isInteger(index) && index >= 0 && index < examQuestions.length) : []);
    startedAt = saved?.startedAt || Date.now();
    completedAt = practicePassed.size === stageCount ? saved?.completedAt || Date.now() : 0;
    learningCompletedAt = Number.isFinite(saved?.learningCompletedAt) && saved.learningCompletedAt > 0 ? saved.learningCompletedAt : 0;
    save();
    updateTimer();
    get('player').textContent = player;
    get('timer').hidden = false;
    get('change-player').hidden = false;
    get('enrollment').hidden = true;
    get('stage-picker').hidden = false;
    get('activity').hidden = false;
    document.body.classList.add('playing');
    get('brand-buddy').append(get('buddy'));
    const firstPending = nextPracticeIndex();
    load(firstPending >= 0 ? firstPending : stageCount - 1);
    window.scrollTo(0,0);
    get('stage-select').focus({preventScroll:true});
  };
  get('change-player').onclick = () => {
    player = '';
    practicePassed = new Set();
    get('player').textContent = '';
    renderProgress();
    get('timer').hidden = true;
    get('activity').hidden = true;
    get('stage-picker').hidden = true;
    document.body.classList.remove('playing');
    get('hero-buddy').append(get('buddy'));
    if (get('certificate').open) get('certificate').close();
    get('change-player').hidden = true;
    get('enrollment').hidden = false;
    nameInput.value = '';
    buddy('ready', 'สวัสดี! ลงชื่อแล้วมาประกอบวงจรด้วยกันนะ');
    nameInput.focus();
  };
  get('print-certificate').onclick = () => {
    const output = get('certificate-print');
    const ink = output.getContext('2d');
    ink.clearRect(0,0,output.width,output.height);
    ink.drawImage(certificate,0,0);
    document.body.dataset.print = 'certificate';
    window.print();
  };
  window.addEventListener('afterprint', () => delete document.body.dataset.print);
  setInterval(updateTimer, 250);
  const header = document.querySelector('.top');
  const footer = document.querySelector('footer');
  const positionStickyPalette = () => document.documentElement.style.setProperty('--game-header', header.offsetHeight + 'px');
  positionStickyPalette();
  new ResizeObserver(positionStickyPalette).observe(header);
  new ResizeObserver(renderFlow).observe(get('board'));
  function fitBoardToWorkspace() {
    const element = get('board');
    if (get('activity').hidden || element.hidden) return;
    const style = getComputedStyle(element);
    const gap = parseFloat(style.rowGap) || 0;
    const edges = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    const top = element.getBoundingClientRect().top + window.scrollY;
    const height = window.innerHeight - top - footer.offsetHeight - get('result').offsetHeight - 12;
    const width = element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const horizontalLimit = Math.floor((width - (columns - 1) * (parseFloat(style.columnGap) || 0)) / columns);
    const next = Math.max(16, Math.min(64, horizontalLimit,
      Math.max(21, Math.floor((height - edges - (rows - 1) * gap) / rows)))) + 'px';
    if (element.style.getPropertyValue('--workspace-cell') !== next) {
      element.style.setProperty('--workspace-cell', next);
    }
  }
  let fitFrame = 0;
  function scheduleBoardFit() {
    cancelAnimationFrame(fitFrame);
    fitFrame = requestAnimationFrame(fitBoardToWorkspace);
  }
  const fitObserver = new ResizeObserver(scheduleBoardFit);
  for (const id of ['activity','placement-help','stage-picker']) fitObserver.observe(get(id));
  fitObserver.observe(footer);
  window.addEventListener('resize',scheduleBoardFit);
}
