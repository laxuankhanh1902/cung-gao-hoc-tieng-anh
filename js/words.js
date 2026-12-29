// Bản đồ, nhiệm vụ và từ vựng theo sách Tiếng Anh 3 Global Success.
// Hai bé học chung danh sách từ trong WORDS. Câu chuyện nằm ở stories.js, thứ tự bài nằm ở LAND.
// Muốn thêm từ: thêm một dòng vào WORDS và đặt hình SVG vào thư mục img/.
// hint: true thì hình luôn kèm nghĩa tiếng Việt, dùng cho hình khó đoán.
const w=(en,vi,ex,exVi,more={})=>({en,vi,ex,exVi,img:en.toLowerCase().replace(/ /g,'-')+'.svg',...more});

import {ENGLISH,MATH3,MATH1,BOSS} from './stories.js';
import {CLIPS} from './math.js';

export const KIDS={gao:{name:'Gạo',grade:3},bap:{name:'Bắp',grade:1}};

const WORDS={
  hello:[
    w('hello','xin chào','Hello, I\'m Ben.','Xin chào, tớ là Ben.',{hint:true}),
    w('hi','chào bạn','Hi, Ben!','Chào Ben!',{hint:true}),
    w('goodbye','tạm biệt','Goodbye, Ben.','Tạm biệt Ben.',{hint:true}),
    w('fine','khỏe','I\'m fine, thank you.','Tớ khỏe, cảm ơn bạn.',{hint:true}),
    w('thank you','cảm ơn','Thank you, Ben.','Cảm ơn Ben.',{hint:true})],
  names:[
    w('name','tên','What\'s your name?','Bạn tên là gì?',{hint:true}),
    w('birthday cake','bánh sinh nhật','It\'s my birthday cake.','Đó là bánh sinh nhật của tớ.'),
    w('six','sáu','I\'m six years old.','Tớ sáu tuổi.'),
    w('seven','bảy','I\'m seven years old.','Tớ bảy tuổi.'),
    w('eight','tám','I\'m eight years old.','Tớ tám tuổi.')],
  friends:[
    w('friend','bạn bè','This is my friend.','Đây là bạn tớ.',{hint:true}),
    w('teacher','giáo viên','Is that your teacher?','Kia là cô giáo của bạn à?'),
    w('Mr','thầy, chú','This is Mr Long.','Đây là thầy Long.',{hint:true}),
    w('Ms','cô','That\'s Ms Hoa.','Kia là cô Hoa.',{hint:true}),
    w('this','đây, ở gần','This is Ben.','Đây là Ben.',{hint:true}),
    w('that','kia, ở xa','Is that Mai?','Kia là Mai à?',{hint:true}),
    w('yes','đúng, có','Yes, it is.','Đúng rồi.',{hint:true}),
    w('no','không','No, it isn\'t.','Không phải đâu.',{hint:true})],
  commands:[
    w('stand up','đứng lên','Stand up, please.','Các em đứng lên nào.',{hint:true}),
    w('sit down','ngồi xuống','Sit down, please.','Các em ngồi xuống nào.',{hint:true}),
    w('come in','vào lớp','May I come in?','Em xin phép vào lớp ạ?',{hint:true}),
    w('go out','ra ngoài','May I go out?','Em xin phép ra ngoài ạ?',{hint:true}),
    w('open your book','mở sách ra','Open your book, please.','Các em mở sách ra nào.',{hint:true}),
    w('close your book','gấp sách lại','Close your book, please.','Các em gấp sách lại nào.',{hint:true}),
    w('speak English','nói tiếng Anh','May I speak English?','Em nói tiếng Anh được không ạ?',{hint:true}),
    w('speak Vietnamese','nói tiếng Việt','May I speak Vietnamese?','Em nói tiếng Việt được không ạ?',{hint:true})],
  myhouse:[
    w('living room','phòng khách','This is the living room.','Đây là phòng khách.'),
    w('bedroom','phòng ngủ','This is the bedroom.','Đây là phòng ngủ.'),
    w('kitchen','nhà bếp','Here\'s the kitchen.','Nhà bếp ở đây.'),
    w('bathroom','phòng tắm','Where\'s the bathroom?','Phòng tắm ở đâu?'),
    w('house','ngôi nhà','This is my house.','Đây là nhà tớ.'),
    w('table','cái bàn','The table is in the kitchen.','Cái bàn ở trong bếp.'),
    w('lamp','cái đèn','The lamp is on the table.','Cái đèn ở trên bàn.'),
    w('chair','cái ghế','Where\'s the chair?','Cái ghế ở đâu?')],
  doing:[
    w('writing','viết','I\'m writing.','Tớ đang viết.'),
    w('reading','đọc sách','I\'m reading.','Tớ đang đọc sách.'),
    w('singing','hát','She\'s singing.','Bạn ấy đang hát.'),
    w('dancing','nhảy múa','He\'s dancing.','Bạn ấy đang nhảy múa.'),
    w('drawing a picture','vẽ tranh','I\'m drawing a picture.','Tớ đang vẽ tranh.'),
    w('watching TV','xem ti vi','She\'s watching TV.','Bạn ấy đang xem ti vi.'),
    w('listening to music','nghe nhạc','He\'s listening to music.','Bạn ấy đang nghe nhạc.'),
    w('playing basketball','chơi bóng rổ','They\'re playing basketball.','Các bạn ấy đang chơi bóng rổ.')],
  body:[
    w('eye','mắt','Open your eyes!','Mở mắt ra nào!',{img:'eyes.svg'}),
    w('ear','tai','Touch your ear!','Chạm vào tai nào!',{img:'ears.svg'}),
    w('mouth','miệng','Open your mouth!','Há miệng ra nào!'),
    w('hand','bàn tay','It\'s a hand.','Đó là một bàn tay.'),
    w('nose','mũi','Touch your nose!','Chạm vào mũi nào!'),
    w('face','khuôn mặt','Touch your face!','Chạm vào mặt nào!'),
    w('hair','tóc','Touch your hair!','Chạm vào tóc nào!'),
    w('touch','chạm','Touch your nose!','Chạm vào mũi nào!',{hint:true}),
    w('open','mở','Open your mouth!','Há miệng ra nào!',{hint:true}),
    w('game','trò chơi','Let\'s play a game!','Mình chơi trò chơi đi!',{hint:true})],
  food:[
    w('rice','cơm','I\'d like some rice, please.','Cho tớ xin ít cơm nhé.'),
    w('egg','trứng','I\'d like some eggs, please.','Cho tớ xin ít trứng nhé.'),
    w('fish','cá','Would you like some fish?','Bạn ăn cá nhé?'),
    w('milk','sữa','I\'d like some milk, please.','Cho tớ xin ít sữa nhé.'),
    w('bread','bánh mì','Would you like some bread?','Bạn ăn bánh mì nhé?'),
    w('chicken','thịt gà','I\'d like some chicken, please.','Cho tớ xin ít thịt gà nhé.'),
    w('meat','thịt','Would you like some meat?','Bạn ăn thịt nhé?'),
    w('juice','nước hoa quả','Would you like some juice?','Bạn uống nước hoa quả nhé?'),
    w('water','nước','I\'d like some water, please.','Cho tớ xin ít nước nhé.',{hint:true}),
    w('bean','đậu','I\'d like some beans, please.','Cho tớ xin ít đậu nhé.',{hint:true})],
  pets:[
    w('cat','mèo','I have two cats.','Tớ có hai con mèo.'),
    w('dog','chó','I have a dog.','Tớ có một con chó.'),
    w('bird','chim','Do you have any birds?','Bạn có con chim nào không?'),
    w('rabbit','thỏ','Do you have any rabbits?','Bạn có con thỏ nào không?'),
    w('parrot','vẹt','Do you have any parrots?','Bạn có con vẹt nào không?'),
    w('goldfish','cá vàng','I have a goldfish.','Tớ có một con cá vàng.'),
    w('many','nhiều','How many cats do you have?','Bạn có bao nhiêu con mèo?',{hint:true}),
    w('some','một vài','I have some birds.','Tớ có một vài con chim.',{hint:true})],
  rooms:[
    w('library','thư viện','Let\'s go to the library.','Mình đến thư viện đi.'),
    w('classroom','lớp học','This is our classroom.','Đây là lớp học của chúng tớ.',{hint:true}),
    w('playground','sân chơi','Is this our playground?','Đây là sân chơi của mình à?'),
    w('gym','phòng thể dục','Let\'s go to the gym.','Mình đến phòng thể dục đi.',{hint:true}),
    w('music room','phòng âm nhạc','Is that our music room?','Kia là phòng âm nhạc của mình à?',{hint:true}),
    w('school','trường học','This is our school.','Đây là trường của chúng tớ.'),
    w('art room','phòng mỹ thuật','Is that our art room?','Kia là phòng mỹ thuật của mình à?',{hint:true}),
    w('computer room','phòng máy tính','Let\'s go to the computer room.','Mình đến phòng máy tính đi.',{hint:true})],
  things:[
    w('book','quyển sách','I have a book.','Tớ có một quyển sách.'),
    w('pen','bút mực','Do you have a pen?','Bạn có bút mực không?'),
    w('ruler','thước kẻ','I have a ruler.','Tớ có một cây thước kẻ.'),
    w('eraser','cục tẩy','Do you have an eraser?','Bạn có cục tẩy không?'),
    w('school bag','cặp sách','I have a school bag.','Tớ có một chiếc cặp sách.'),
    w('pencil','bút chì','I have a pencil.','Tớ có một cây bút chì.'),
    w('pencil case','hộp bút','Do you have a pencil case?','Bạn có hộp bút không?'),
    w('notebook','quyển vở','I have a notebook.','Tớ có một quyển vở.')],
  colours:[
    w('red','màu đỏ','It\'s red.','Nó màu đỏ.'),
    w('blue','màu xanh dương','It\'s blue.','Nó màu xanh dương.'),
    w('yellow','màu vàng','They\'re yellow.','Chúng màu vàng.'),
    w('green','màu xanh lá cây','It\'s green.','Nó màu xanh lá cây.'),
    w('white','màu trắng','They\'re white.','Chúng màu trắng.'),
    w('orange','màu cam','They\'re orange.','Chúng màu cam.'),
    w('pink','màu hồng','It\'s pink.','Nó màu hồng.'),
    w('purple','màu tím','They\'re purple.','Chúng màu tím.'),
    w('brown','màu nâu','It\'s brown.','Nó màu nâu.'),
    w('black','màu đen','They\'re black.','Chúng màu đen.')],
  hobbies:[
    w('singing','hát','I like singing.','Tớ thích hát.'),
    w('dancing','nhảy múa','I like dancing.','Tớ thích nhảy múa.'),
    w('drawing','vẽ','It\'s drawing.','Đó là vẽ tranh.',{hint:true}),
    w('swimming','bơi','I like swimming.','Tớ thích bơi.'),
    w('cooking','nấu ăn','It\'s cooking.','Đó là nấu ăn.'),
    w('running','chạy bộ','I like running.','Tớ thích chạy bộ.'),
    w('walking','đi bộ','I like walking.','Tớ thích đi bộ.'),
    w('painting','tô màu','I like painting.','Tớ thích tô màu.',{hint:true}),
    w('hobby','sở thích','What\'s your hobby?','Sở thích của bạn là gì?',{hint:true})],
  breaks:[
    w('chess','cờ vua','I play chess at break time.','Giờ ra chơi tớ chơi cờ vua.'),
    w('basketball','bóng rổ','I play basketball.','Tớ chơi bóng rổ.'),
    w('volleyball','bóng chuyền','I play volleyball.','Tớ chơi bóng chuyền.'),
    w('badminton','cầu lông','I play badminton.','Tớ chơi cầu lông.'),
    w('table tennis','bóng bàn','I play table tennis.','Tớ chơi bóng bàn.'),
    w('football','bóng đá','I play football.','Tớ chơi bóng đá.'),
    w('word puzzle','trò ô chữ','I do word puzzles.','Tớ chơi ô chữ.',{hint:true}),
    w('chatting','trò chuyện','I\'m chatting with my friends.','Tớ đang trò chuyện với các bạn.',{hint:true})],
  family:[
    w('mother','mẹ','This is my mother.','Đây là mẹ tớ.'),
    w('father','bố','This is my father.','Đây là bố tớ.'),
    w('sister','chị gái, em gái','That\'s my sister.','Kia là chị gái tớ.'),
    w('brother','anh trai, em trai','That\'s my brother.','Kia là em trai tớ.'),
    w('family','gia đình','This is my family.','Đây là gia đình tớ.',{hint:true}),
    w('eleven','mười một','My brother is eleven.','Anh trai tớ mười một tuổi.'),
    w('twelve','mười hai','My sister is twelve.','Chị gái tớ mười hai tuổi.'),
    w('thirteen','mười ba','He\'s thirteen years old.','Anh ấy mười ba tuổi.'),
    w('fourteen','mười bốn','She\'s fourteen years old.','Chị ấy mười bốn tuổi.'),
    w('fifteen','mười lăm','He\'s fifteen years old.','Anh ấy mười lăm tuổi.'),
    w('eighteen','mười tám','She\'s eighteen years old.','Chị ấy mười tám tuổi.'),
    w('nineteen','mười chín','He\'s nineteen years old.','Anh ấy mười chín tuổi.'),
    w('photo','tấm ảnh','This is my family photo.','Đây là tấm ảnh gia đình tớ.')],
  jobs:[
    w('doctor','bác sĩ','She\'s a doctor.','Cô ấy là bác sĩ.'),
    w('farmer','nông dân','She\'s a farmer.','Cô ấy là nông dân.'),
    w('worker','công nhân','Is she a worker?','Cô ấy là công nhân à?'),
    w('singer','ca sĩ','She\'s a singer.','Cô ấy là ca sĩ.'),
    w('cook','đầu bếp','Is she a cook?','Cô ấy là đầu bếp à?'),
    w('driver','tài xế','He\'s a driver.','Chú ấy là tài xế.'),
    w('nurse','y tá','She\'s a nurse.','Cô ấy là y tá.'),
    w('teacher','giáo viên','My mother is a teacher.','Mẹ tớ là giáo viên.')],
  house:[
    w('bed','giường','The bed is big.','Chiếc giường to.'),
    w('door','cửa ra vào','The door is new.','Cánh cửa mới.'),
    w('window','cửa sổ','The window is small.','Cửa sổ nhỏ.'),
    w('desk','bàn học','There\'s a desk here.','Ở đây có một chiếc bàn học.'),
    w('chair','ghế','The chair is there.','Chiếc ghế ở đằng kia.'),
    w('big','to','The room is big.','Căn phòng to.',{hint:true}),
    w('small','nhỏ','The room is small.','Căn phòng nhỏ.',{hint:true}),
    w('new','mới','It\'s a new shoe.','Đó là chiếc giày mới.',{hint:true}),
    w('old','cũ','It\'s an old shoe.','Đó là chiếc giày cũ.',{hint:true})],
  toys:[
    w('teddy bear','gấu bông','I have a teddy bear.','Tớ có một con gấu bông.'),
    w('doll','búp bê','She has a doll.','Bạn ấy có một con búp bê.'),
    w('kite','con diều','He has a kite.','Bạn ấy có một con diều.'),
    w('ball','quả bóng','I have a ball.','Tớ có một quả bóng.'),
    w('train','tàu hỏa','They have a train.','Các bạn ấy có một đoàn tàu hỏa.'),
    w('car','ô tô','I have a car.','Tớ có một chiếc ô tô.'),
    w('bus','xe buýt','She has a bus.','Bạn ấy có một chiếc xe buýt.'),
    w('truck','xe tải','He has a truck.','Bạn ấy có một chiếc xe tải.'),
    w('plane','máy bay','They have a plane.','Các bạn ấy có một chiếc máy bay.'),
    w('ship','tàu thủy','I have a ship.','Tớ có một chiếc tàu thủy.')],
  outdoor:[
    w('running','chạy bộ','She\'s running.','Bạn ấy đang chạy bộ.'),
    w('walking','đi bộ','She\'s walking.','Cô ấy đang đi bộ.'),
    w('cycling','đạp xe','I\'m cycling.','Tớ đang đạp xe.'),
    w('painting','tô màu','I\'m painting.','Tớ đang tô màu.',{hint:true}),
    w('skipping','nhảy dây','She\'s skipping.','Bạn ấy đang nhảy dây.'),
    w('skating','trượt patin','He\'s skating.','Bạn ấy đang trượt patin.'),
    w('flying a kite','thả diều','She\'s flying a kite.','Bạn ấy đang thả diều.'),
    w('playing badminton','chơi cầu lông','They\'re playing badminton.','Các bạn ấy đang chơi cầu lông.')],
  zoo:[
    w('tiger','con hổ','I can see a tiger.','Tớ nhìn thấy một con hổ.'),
    w('monkey','con khỉ','I can see a monkey.','Tớ nhìn thấy một con khỉ.'),
    w('elephant','con voi','I can see an elephant.','Tớ nhìn thấy một con voi.'),
    w('horse','con ngựa','What can you see? A horse.','Bạn nhìn thấy gì? Một con ngựa.'),
    w('peacock','con công','The peacock is dancing.','Con công đang múa.'),
    w('climbing','leo trèo','The monkey is climbing.','Con khỉ đang leo trèo.'),
    w('swinging','đu dây','The monkey is swinging.','Con khỉ đang đu dây.'),
    w('counting','đếm số','The parrot is counting.','Con vẹt đang đếm số.',{hint:true}),
    w('zoo','sở thú','Let\'s go to the zoo.','Mình đi sở thú đi.',{hint:true})]
};

// Hình dễ nhầm, không để chung một câu hỏi.
export const MIXUPS=[['red','pink'],['red','orange'],['pink','purple'],['orange','brown'],['walking','running'],['basketball','volleyball'],['hello','hi'],['name','friend'],['drawing a picture','writing'],['stand up','sit down'],['school','classroom'],['thirteen','eighteen'],['Mr','teacher'],['Ms','teacher']];

// ---------- Chương trình ----------
// Bài trong sách mà mỗi dạng toán dạy. Bài luyện tập chung và ôn tập nằm ở các trạm ôn tập.
export const LESSONS={
  gao:{num1000:[1],add1000:[2],sub1000:[2],missAdd:[3],table25:[4],table34:[5,6],polyline:[7],times6:[9],times7:[10],times8:[11],times9:[12],divide:[9,10,11,12],missMul:[13],missing:[13],fraction:[14],
    midcircle:[16,17],angles:[18],polygons:[19,20],solids:[21],mul2:[23],scale:[24,27],remainder:[25],div2:[26],problems:[28],twoStep:[28],measure:[30,31,32,34],thermo:[33,34],mul3:[36],div3:[37],express:[38],howMany:[39],
    num10000:[45],compare4:[46],roman:[47],round100:[48],perimeter:[50],area:[51,52],add10k:[54],sub10k:[55],mul4:[56],div4:[57],num100k:[59,60],round1000:[61],add100k:[63],sub100k:[64],clock5:[66,67],calendar:[66,67],money:[68],mul5:[70],div5:[71],data:[73,75],chance:[74]},
  bap:{count:[1,2],hear:[1,2],groups:[3],signs:[4],split:[5],shapes:[7],pattern:[8],add6:[10],add10:[10],sub6:[11],sub10:[11],mix10:[12],story10:[12],solids1:[14],where:[15],tens:[21],tens100:[21],signs100:[22],sequence:[23],chart100:[23],
    longer:[25],cm:[26],span:[27],add100a:[29],add100b:[30],sub100a:[31],sub100b:[32],mix100:[33],clock1:[34],week:[35],calendar1:[36]}
};
// Con đường chung của hai bé, đúng thứ tự trong sách. Mỗi nơi học một Unit tiếng Anh hoặc một cụm bài toán.
// words: nhóm từ trong WORDS. gao, bap: các dạng toán của từng bé.
const E=(unit,name,words)=>({unit,name,words}), M=(id,gaoName,gao,bapName,bap)=>({id,gao:{name:gaoName,skills:gao.split(' ')},bap:{name:bapName,skills:bap.split(' ')}});
const at=(id,name,learn)=>({id,name,look:id,learn}), garden={id:'garden',name:'Nhà bà Nội',look:'garden',topic:'review'};
const LAND=[
  {id:'lang',name:'Làng mình',boss:'Gà khổng lồ',places:[
    at('home','Nhà mình',E(1,'Chào hỏi','hello')),
    at('pond','Ao cá',M('num1000 count','Số đến 1000','num1000','Đếm đến 10','count')),
    garden,
    at('tea','Nhà bà Dì',E(2,'Tên và tuổi','names')),
    at('kitchen','Nhà bà Ngoại',M('add1000 hear','Cộng, trừ đến 1000','add1000 sub1000','Nghe số tiếng Anh','hear')),
    at('forest','Nhà chú Khánh\ndì Kim',E(3,'Bạn bè, thầy cô','friends'))]},
  {id:'pho',name:'Phố vui',boss:'Người máy',places:[
    at('toys','Khu vui chơi',M('missing compare','Tìm số còn thiếu','missAdd','So sánh trong phạm vi 10','groups signs')),
    at('clinic','Bệnh viện',E(4,'Cơ thể','body')),
    at('newhouse','Nhà mới',M('tables split','Nhân chia 2 đến 5, đo độ dài','table25 table34 polyline','Mấy và mấy','split')),
    at('stage','Sân khấu',E(5,'Sở thích','hobbies')),
    at('fire','Trạm cứu hỏa',M('times67 shapes','Bảng nhân 6, 7','times6 times7','Hình phẳng','shapes')),
    at('school','Trường học',E(6,'Trường học','rooms'))]},
  {id:'dino',name:'Đảo khủng long',boss:'Khủng long nhí',places:[
    at('nest','Tổ trứng',M('times89 pattern','Bảng nhân 8, 9','times8 times9','Xếp hình','pattern')),
    at('herobase','Căn cứ\nsiêu nhân',E(7,'Hiệu lệnh trong lớp','commands')),
    at('cave','Hang kho báu',M('divide add','Phép chia, tìm số','divide missMul missing','Phép cộng','add6 add10')),
    at('fern','Rừng dương xỉ',E(8,'Đồ dùng học tập','things')),
    at('volcano','Núi lửa',M('fraction subtract','Một phần mấy','fraction','Phép trừ','sub6 sub10')),
    at('falls','Thác nước',M('circle mix','Trung điểm, hình tròn','midcircle','Cộng và trừ','mix10'))]},
  {id:'castle',name:'Vương quốc công chúa',boss:'Rồng hồng',places:[
    at('castle','Lâu đài',M('angle story','Góc và hình nhiều cạnh','angles polygons','Bài toán có lời văn','story10')),
    at('dress','Nhà may váy',E(9,'Màu sắc','colours')),
    at('jewel','Tiệm trang sức',M('solid solid','Khối lập phương, khối hộp','solids','Khối lập phương, khối hộp','solids1')),
    at('unicorn','Đồng cỏ kỳ lân',E(10,'Giờ ra chơi','breaks')),
    at('rose','Vườn hồng',M('mul2 where','Nhân hai chữ số, gấp và giảm','mul2 scale','Vị trí quanh em','where')),
    at('ball','Dạ hội',E(11,'Gia đình','family'))]},
  {id:'sea',name:'Biển xanh',boss:'Bạch tuộc',places:[
    at('harbor','Bến cảng',M('remain tens','Chia có dư','remainder div2','Chục và đơn vị','tens')),
    at('submarine','Tàu ngầm',E(12,'Nghề nghiệp','jobs')),
    at('pirate','Đảo cướp biển',M('problems tens100','Bài toán có lời văn','problems twoStep','Số có hai chữ số','tens100')),
    at('mermaid','Phố tiên cá',E(13,'Ngôi nhà','myhouse')),
    at('reef','Rạn san hô',M('measure signs100','Đo dài, cân nặng, nhiệt độ','measure thermo','So sánh số có hai chữ số','signs100')),
    at('lighthouse','Hải đăng',E(14,'Phòng ngủ','house'))]},
  {id:'candy',name:'Xứ sở kẹo',boss:'Gấu dẻo',places:[
    at('candygate','Cổng kẹo',M('mul3 sequence','Nhân, chia ba chữ số','mul3 div3','Dãy số, bảng số đến 100','sequence chart100')),
    at('bakery','Tiệm bánh',E(15,'Bàn ăn','food')),
    at('choco','Sông\nsô-cô-la',M('express longer','Biểu thức, gấp mấy lần','express howMany','Dài hơn, ngắn hơn','longer')),
    at('cotton','Rừng kẹo bông',M('compare cm','Số có bốn chữ số','num10000 compare4','Đo bằng xăng-ti-mét','cm')),
    at('jellytrain','Tàu kẹo dẻo',E(16,'Thú cưng','pets')),
    at('icecream','Núi kem',M('roman span','Số La Mã, làm tròn số','roman round100','Ước lượng độ dài','span'))]},
  {id:'ice',name:'Xứ băng tuyết',boss:'Người tuyết',places:[
    at('igloo','Nhà cánh cụt',M('perimeter addtwo','Chu vi, diện tích','perimeter area','Cộng số có hai chữ số','add100a')),
    at('snowvil','Làng tuyết',E(17,'Đồ chơi','toys')),
    at('icelake','Hồ băng',M('add10k addtens','Cộng, trừ đến 10 000','add10k sub10k','Cộng hai số có hai chữ số','add100b')),
    at('slope','Dốc tuyết',E(18,'Đang làm gì','doing')),
    at('crystal','Hang pha lê',M('mul4 subtwo','Nhân, chia bốn chữ số','mul4 div4','Trừ số có hai chữ số','sub100a')),
    at('icecastle','Lâu đài băng',M('num100k subtens','Số đến 100 000','num100k round1000','Trừ hai số có hai chữ số','sub100b'))]},
  {id:'space',name:'Vũ trụ',boss:'Quái vật nhớ nhà',places:[
    at('launch','Bệ phóng',E(19,'Ngoài trời','outdoor')),
    at('moon','Mặt trăng',M('add100k mixtens','Cộng, trừ đến 100 000','add100k sub100k','Cộng trừ trong phạm vi 100','mix100')),
    at('station','Trạm vũ trụ',M('clock clock','Đồng hồ, lịch, tiền Việt Nam','clock5 calendar money','Xem giờ đúng','clock1')),
    at('alien','Phố người\nngoài hành tinh',E(20,'Ở sở thú','zoo')),
    at('ring','Vành đai sao',M('mul5 week','Nhân, chia năm chữ số','mul5 div5','Các ngày trong tuần','week')),
    at('robotland','Hành tinh\nngười máy',M('data calendar','Số liệu và khả năng','data chance','Xem lịch','calendar1'))]}
];

// Mã chủ đề đã có trong dữ liệu lưu của các bé, giữ nguyên để không mất tiến độ.
const OLD={gao:{body:'body',food:'food',pets:'animals'},bap:{}}, idOf=(kid,x)=>OLD[kid][x]??`${x}-${kid}`;
const tale=(kid,[who,sos,title,ask,step1,step2,done,things])=>{const say=x=>x.replaceAll('{be}',KIDS[kid].name); return {who,sos,title:say(title),ask:say(ask),step1:say(step1),step2:say(step2),done:say(done),...things&&{things:things.split(' ').map(x=>x+'.svg')}}};
const span=ns=>{const n=[...new Set(ns)].sort((a,b)=>a-b); return n.length>1?`bài ${n[0]} đến ${n.at(-1)}`:`bài ${n[0]}`};
function topicOf(kid,p){
  const L=p.learn, base={kid,scene:p.id};
  if(L.unit) return {...base,id:idOf(kid,L.words),kind:'words',name:L.name,unit:'Unit '+L.unit,words:WORDS[L.words],missions:ENGLISH[L.unit].map(x=>tale(kid,x))};
  const {name,skills}=L[kid], stories=kid==='gao'?MATH3:MATH1, ids=L.id.split(' ');
  return {...base,id:`${ids[kid==='gao'?0:1]}-${kid}`,kind:'math',name,unit:`Toán ${KIDS[kid].grade}, ${span(skills.flatMap(k=>LESSONS[kid][k]))}`,missions:skills.map(k=>({...tale(kid,stories[k]),math:k}))};
}
const topicsIn=kid=>LAND.flatMap(m=>{
  const mine=m.places.filter(p=>p.learn).map(p=>topicOf(kid,p));
  // Trạm ôn tập trộn từ, câu và toán của cả bản đồ.
  return [...mine,{kid,scene:'boss'+m.id,id:`boss-${m.id}-${kid}`,kind:'mix',name:'Ôn tập '+m.name,unit:'Trạm ôn tập',from:mine,missions:[tale(kid,BOSS[m.id])]}];
});
export const TOPICS=Object.keys(KIDS).flatMap(topicsIn);

// Thứ tự là thứ tự trên đường đi, đi hết bản đồ này thì qua bản đồ sau.
const link=id=>Object.fromEntries(Object.keys(KIDS).map(k=>[k,TOPICS.find(t=>t.kid===k&&t.scene===id).id]));
export const MAPS=LAND.map(({id,name,boss,places})=>({id,name,places:[...places.map(p=>p.topic?p:{id:p.id,name:p.name,look:p.look,topic:link(p.id)}),{id:'boss'+id,name:'Trạm\n'+boss,look:'boss'+id,boss:true,topic:link('boss'+id)}]}));

// Nhiệm vụ ôn từ đã học, chơi lại bao nhiêu lần cũng được, pate nhân đôi.
export const REVIEW={title:'Kiếm pate cho các bạn',ask:'Meo! Hạt Tiêu ngửi thấy mùi pate trong vườn nhà bà Nội. Mình cùng đi tìm nhé! Mỗi hộp pate là được các bạn giúp một lần đó.',step1:'Tìm pate trong bụi hoa',step2:'Gom pate lại',done:'Nhiều pate quá! Hạt Tiêu, Mimi mèo và Mimi cún mê lắm đây!',review:true};
export const HELP=1; // số hộp pate cho một lần nhờ giúp

// Lời khen bằng tiếng Anh, có file thu sẵn trong audio/.
export const PRAISE=['Great job!','Well done!','Wonderful!','You are amazing!'];
export const YAY='Yay! You did it!', ALMOST='Almost!';

// Câu đọc trong bài toán, ghép từ số và cụm ngắn. Chỉ dùng chữ cái, không dùng chữ số.
export const MATH_CLIPS=[
  ...'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),
  ...'twenty thirty forty fifty sixty seventy eighty ninety'.split(' '),
  ...'one two three four five six seven eight nine'.split(' ').flatMap(n=>[n+' hundred',n+' thousand']),
  'and','oh','o\'clock','plus','minus','times','divided by','is bigger than','is smaller than','is equal to',
  'How many?','How many are left?','How many in all?','How many for each?','What time is it?','What number is missing?','What is the perimeter?',
  'Which has more?','Which has fewer?','Which number is the biggest?','Which number is the smallest?','What shape is this?','Find the shape.',
  'circle','square','triangle','rectangle'];
// Mọi câu tiếng Anh cần thu giọng.
export const VOICE=[...new Set([...TOPICS.flatMap(t=>t.words??[]).flatMap(x=>[x.en,x.ex]),...PRAISE,YAY,ALMOST,'Hello! Let\'s play!',...MATH_CLIPS,...CLIPS])];
