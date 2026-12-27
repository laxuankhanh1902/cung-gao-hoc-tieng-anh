// Từ và mẫu câu theo sách Tiếng Anh 3 Global Success.
// Muốn thêm từ: thêm một dòng vào `words` và đặt hình SVG vào thư mục img/.
// hint: true thì hình luôn kèm nghĩa tiếng Việt, dùng cho hình khó đoán.
const w=(en,vi,ex,exVi,more={})=>({en,vi,ex,exVi,img:en.replace(/ /g,'-')+'.svg',...more});

export const TOPICS=[
  {id:'body',name:'Cơ thể',unit:'Unit 4',scene:'clinic',
   missions:[{who:'vang',sos:'Vàng đau quá!',title:'Khám bệnh cho Vàng',ask:'Meo! Vàng thấy không khỏe. Bác sĩ Gạo khám cho Vàng nhé!',step1:'Tìm chỗ Vàng bị đau',step2:'Dán băng cho Vàng',done:'Meo! Vàng khỏe re rồi nè. Cảm ơn bác sĩ Gạo!'}],
   words:[
    w('eye','mắt','Open your eyes!','Mở mắt ra nào!',{img:'eyes.svg'}),
    w('ear','tai','Touch your ear!','Chạm vào tai nào!',{img:'ears.svg'}),
    w('mouth','miệng','Open your mouth!','Há miệng ra nào!'),
    w('hand','bàn tay','It\'s a hand.','Đó là một bàn tay.'),
    w('nose','mũi','Touch your nose!','Chạm vào mũi nào!')]},
  {id:'food',name:'Đồ ăn, thức uống',unit:'Unit 15',scene:'kitchen',
   missions:[
    {who:'mimi',sos:'Mimi đói!',title:'Nấu bữa ngon cho Mimi',ask:'Meo! Vào bếp bà Ngoại là bụng Mimi kêu ọt ọt. Gạo nấu gì ngon cho Mimi nhé!',step1:'Chọn món vào giỏ',step2:'Bày ra đĩa cho Mimi ăn',done:'Meo! Ngon quá. Gạo nấu ăn khéo ghê!'},
    {who:'vang',sos:'Đói meo!',title:'Cho Vàng ăn no',ask:'Meo! Vàng nè. Vàng đói meo rồi, Gạo cho Vàng ăn với!',step1:'Chọn món vào giỏ',step2:'Bày ra đĩa cho Vàng ăn',done:'Meo! Vàng no căng bụng rồi. Có pate là Vàng giúp Gạo liền!'}],
   words:[
    w('rice','cơm','I\'d like some rice, please.','Cho tớ xin ít cơm nhé.'),
    w('egg','trứng','I\'d like some eggs, please.','Cho tớ xin ít trứng nhé.'),
    w('fish','cá','Would you like some fish?','Bạn ăn cá nhé?'),
    w('milk','sữa','I\'d like some milk, please.','Cho tớ xin ít sữa nhé.'),
    w('bread','bánh mì','Would you like some bread?','Bạn ăn bánh mì nhé?'),
    w('chicken','thịt gà','I\'d like some chicken, please.','Cho tớ xin ít thịt gà nhé.'),
    w('meat','thịt','Would you like some meat?','Bạn ăn thịt nhé?'),
    w('juice','nước hoa quả','Would you like some juice?','Bạn uống nước hoa quả nhé?'),
    w('water','nước','I\'d like some water, please.','Cho tớ xin ít nước nhé.',{hint:true}),
    w('bean','đậu','I\'d like some beans, please.','Cho tớ xin ít đậu nhé.',{hint:true})]},
  {id:'animals',name:'Con vật',unit:'Unit 16',scene:'forest',
   missions:[{who:'mimi',sos:'Cứu Mimi với!',title:'Cứu Mimi trên cây',ask:'Meo! Mimi nè. Mimi trèo lên cây nhà chú Khánh dì Kim, giờ không xuống được. Gạo cứu Mimi với!',step1:'Gọi các bạn đến giúp Mimi',step2:'Cùng bắc thang cho Mimi',done:'Meo! Mimi xuống được rồi. Có pate là Mimi giúp Gạo liền!'}],
   words:[
    w('cat','mèo','I have two cats.','Tớ có hai con mèo.'),
    w('dog','chó','I have a dog.','Tớ có một con chó.'),
    w('bird','chim','Do you have any birds?','Bạn có con chim nào không?'),
    w('rabbit','thỏ','Do you have any rabbits?','Bạn có con thỏ nào không?'),
    w('parrot','vẹt','Do you have any parrots?','Bạn có con vẹt nào không?')]}
];

// Nhiệm vụ ôn từ đã học, chơi lại bao nhiêu lần cũng được, pate nhân đôi.
export const REVIEW={title:'Kiếm pate cho Vàng và Mimi',ask:'Meo! Vàng ngửi thấy mùi pate trong vườn nhà bà Nội. Gạo tìm giúp nhé! Mỗi hộp pate là Vàng và Mimi giúp Gạo một lần đó.',step1:'Tìm pate trong bụi hoa',step2:'Gom pate lại',done:'Nhiều pate quá! Vàng và Mimi mê lắm đây!',review:true};
export const HELP=1; // số hộp pate cho một lần nhờ mèo

// Thứ tự trên con đường làng. Chưa có topic thì bản đồ ghi "Sắp mở".
export const PLACES=[
  {id:'home',name:'Nhà bé Gạo',look:'home'},
  {id:'clinic',name:'Bệnh viện',look:'clinic',topic:'body'},
  {id:'kitchen',name:'Nhà bà Ngoại',look:'kitchen',topic:'food'},
  {id:'garden',name:'Nhà bà Nội',look:'garden',topic:'review'},
  {id:'forest',name:'Nhà chú Khánh\ndì Kim',look:'forest',topic:'animals'},
  {id:'toys',name:'Khu vui chơi',look:'toys'},
  {id:'school',name:'Trường học',look:'school'},
  {id:'tea',name:'Nhà bà Dì',look:'tea'},
  {id:'stage',name:'Sân khấu',look:'stage'},
  {id:'newhouse',name:'Nhà mới',look:'newhouse'}
];

export const GIFTS=[
  {id:'princess',kind:'dress',name:'Váy công chúa'},
  {id:'bow',kind:'cat',name:'Nơ hồng cho Mimi'},
  {id:'heartlamp',kind:'room',name:'Đèn trái tim'},
  {id:'catbed',kind:'room',name:'Ổ nằm cho mèo'}
];

// Lời khen bằng tiếng Anh, có file thu sẵn trong audio/.
export const PRAISE=['Great job!','Well done!','Wonderful!','You are amazing!'];
export const YAY='Yay! You did it!', ALMOST='Almost!';
