// Bản đồ, nhiệm vụ và từ vựng theo sách Tiếng Anh 3 Global Success.
// Hai bé học chung danh sách từ trong WORDS, mỗi bé có câu chuyện riêng trong TOPICS.
// Muốn thêm từ: thêm một dòng vào WORDS và đặt hình SVG vào thư mục img/.
// hint: true thì hình luôn kèm nghĩa tiếng Việt, dùng cho hình khó đoán.
const w=(en,vi,ex,exVi,more={})=>({en,vi,ex,exVi,img:en.replace(/ /g,'-')+'.svg',...more});

export const KIDS={gao:{name:'Gạo',grade:3},bap:{name:'Bắp',grade:1}};

const WORDS={
  body:[
    w('eye','mắt','Open your eyes!','Mở mắt ra nào!',{img:'eyes.svg'}),
    w('ear','tai','Touch your ear!','Chạm vào tai nào!',{img:'ears.svg'}),
    w('mouth','miệng','Open your mouth!','Há miệng ra nào!'),
    w('hand','bàn tay','It\'s a hand.','Đó là một bàn tay.'),
    w('nose','mũi','Touch your nose!','Chạm vào mũi nào!')],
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
    w('parrot','vẹt','Do you have any parrots?','Bạn có con vẹt nào không?')],
  rooms:[
    w('library','thư viện','Let\'s go to the library.','Mình đến thư viện đi.'),
    w('classroom','lớp học','This is our classroom.','Đây là lớp học của chúng tớ.',{hint:true}),
    w('playground','sân chơi','Is this our playground?','Đây là sân chơi của mình à?'),
    w('gym','phòng thể dục','Let\'s go to the gym.','Mình đến phòng thể dục đi.',{hint:true}),
    w('music room','phòng âm nhạc','Is that our music room?','Kia là phòng âm nhạc của mình à?',{hint:true})],
  things:[
    w('book','quyển sách','I have a book.','Tớ có một quyển sách.'),
    w('pen','bút mực','Do you have a pen?','Bạn có bút mực không?'),
    w('ruler','thước kẻ','I have a ruler.','Tớ có một cây thước kẻ.'),
    w('eraser','cục tẩy','Do you have an eraser?','Bạn có cục tẩy không?'),
    w('school bag','cặp sách','I have a school bag.','Tớ có một chiếc cặp sách.')],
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
    w('cooking','nấu ăn','It\'s cooking.','Đó là nấu ăn.')],
  breaks:[
    w('chess','cờ vua','I play chess at break time.','Giờ ra chơi tớ chơi cờ vua.'),
    w('basketball','bóng rổ','I play basketball.','Tớ chơi bóng rổ.'),
    w('volleyball','bóng chuyền','I play volleyball.','Tớ chơi bóng chuyền.'),
    w('badminton','cầu lông','I play badminton.','Tớ chơi cầu lông.'),
    w('table tennis','bóng bàn','I play table tennis.','Tớ chơi bóng bàn.')],
  family:[
    w('mother','mẹ','This is my mother.','Đây là mẹ tớ.'),
    w('father','bố','This is my father.','Đây là bố tớ.'),
    w('sister','chị gái, em gái','That\'s my sister.','Kia là chị gái tớ.'),
    w('brother','anh trai, em trai','That\'s my brother.','Kia là em trai tớ.'),
    w('family','gia đình','This is my family.','Đây là gia đình tớ.',{hint:true})],
  jobs:[
    w('doctor','bác sĩ','She\'s a doctor.','Cô ấy là bác sĩ.'),
    w('farmer','nông dân','She\'s a farmer.','Cô ấy là nông dân.'),
    w('worker','công nhân','Is she a worker?','Cô ấy là công nhân à?'),
    w('singer','ca sĩ','She\'s a singer.','Cô ấy là ca sĩ.'),
    w('cook','đầu bếp','Is she a cook?','Cô ấy là đầu bếp à?')],
  house:[
    w('bed','giường','The bed is big.','Chiếc giường to.'),
    w('door','cửa ra vào','The door is new.','Cánh cửa mới.'),
    w('window','cửa sổ','The window is small.','Cửa sổ nhỏ.'),
    w('desk','bàn học','There\'s a desk here.','Ở đây có một chiếc bàn học.'),
    w('chair','ghế','The chair is there.','Chiếc ghế ở đằng kia.')],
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
    w('skipping','nhảy dây','She\'s skipping.','Bạn ấy đang nhảy dây.')],
  zoo:[
    w('tiger','con hổ','I can see a tiger.','Tớ nhìn thấy một con hổ.'),
    w('monkey','con khỉ','I can see a monkey.','Tớ nhìn thấy một con khỉ.'),
    w('elephant','con voi','I can see an elephant.','Tớ nhìn thấy một con voi.'),
    w('horse','con ngựa','What can you see? A horse.','Bạn nhìn thấy gì? Một con ngựa.'),
    w('peacock','con công','The peacock is dancing.','Con công đang múa.')]
};

// Hình dễ nhầm, không để chung một câu hỏi.
export const MIXUPS=[['red','pink'],['red','orange'],['pink','purple'],['orange','brown'],['walking','running'],['basketball','volleyball']];

// who: con vật cần giúp. vang là Hạt Tiêu, mimi là Mimi mèo, cun là Mimi cún. Con vật nói thì xưng Mimi,
// người khác nhắc tới thì ghi rõ Mimi mèo hoặc Mimi cún. Cảnh forest luôn vẽ Mimi mèo trên cây.
const m=(who,sos,title,ask,step1,step2,done,math,things)=>({who,sos,title,ask,step1,step2,done,...math&&{math,things:things.split(' ').map(x=>x+'.svg')}});
const topic=kind=>(kid,id,scene,name,unit,missions,list)=>({id,kid,kind,name,unit,scene,missions,...list&&{words:WORDS[list]}});
const eng=topic('words'), math=topic('math');

// Xếp theo sách: tiếng Anh theo số Unit, toán theo thứ tự bài trong Toán 1 và Toán 3 (Kết nối tri thức).
const GAO=[
  math('gao','add1000-gao','home','Cộng, trừ đến 1000','Toán 3',[
    m('cun','Len quấn rồi!','Dọn nhà cùng Mimi cún','Gâu gâu! Mimi rượt cuộn len chạy khắp nhà, giờ len quấn đầy người mà đồ đạc thì lộn tùng phèo. Gạo cộng đúng là tìm ra đồ liền!','Cộng để tìm đồ','Xếp đồ về đúng chỗ','Gâu gâu! Nhà gọn rồi, len cũng gỡ xong. Cảm ơn Gạo nhiều!','add1000','bed door window desk chair'),
    m('vang','Lại bừa rồi!','Cuộn len quay lại','Meo! Hạt Tiêu chỉ ngó cuộn len có một cái thôi mà nhà lại bừa ra rồi. Gạo làm phép trừ để dọn giúp Hạt Tiêu nhé!','Trừ để tìm đồ','Xếp đồ về đúng chỗ','Meo! Gọn rồi. Hạt Tiêu hứa mai mới nghịch tiếp. Gạo trừ giỏi ghê!','sub1000','chair window bed door desk')]),
  eng('gao','body','clinic','Cơ thể','Unit 4',[
    m('vang','Đau quá, meo!','Khám bệnh cho Hạt Tiêu','Meo! Hạt Tiêu thấy không khỏe. Bác sĩ Gạo khám cho Hạt Tiêu nhé!','Tìm chỗ Hạt Tiêu bị đau','Dán băng cho Hạt Tiêu','Meo! Hạt Tiêu khỏe re rồi nè. Cảm ơn bác sĩ Gạo!')],'body'),
  math('gao','times67-gao','toys','Bảng nhân 6, 7','Toán 3',[
    m('cun','Vòng đứng rồi!','Quay lại vòng đu quay','Gâu gâu! Đang chơi vui thì vòng đu quay đứng yên. Gạo nhân đúng là nó quay lại đó!','Đưa quà lên cabin','Cho vòng quay chạy','Gâu gâu! Vòng quay chạy rồi. Gạo thuộc bảng nhân 6 giỏi ghê!','times6','teddy-bear candy ball heart kite'),
    m('mimi','Mimi muốn chơi','Phát quà ở khu vui chơi','Meo! Cabin nào cũng phải có quà bằng nhau. Gạo đếm bằng bảng nhân 7 giúp Mimi nhé!','Lấy quà cho từng cabin','Đưa quà lên vòng quay','Meo! Cabin nào cũng có quà rồi. Gạo nhân nhanh quá trời!','times7','doll cookie star candy gem')]),
  eng('gao','hobbies-gao','stage','Sở thích','Unit 5',[
    m('cun','Mimi run quá!','Mimi cún lên sân khấu','Gâu gâu! Mimi sắp diễn mà chưa biết chọn tiết mục nào. Gạo dạy Mimi nhé!','Chọn tiết mục cho Mimi cún','Đưa tiết mục lên bục','Gâu gâu! Khán giả vỗ tay quá trời. Cảm ơn cô giáo Gạo!')],'hobbies'),
  eng('gao','things-gao','school','Đồ dùng học tập','Unit 8',[
    m('vang','Trễ học rồi!','Soạn cặp cho Hạt Tiêu','Meo! Hạt Tiêu sắp vào lớp mà chưa soạn đồ dùng. Gạo chỉ cho Hạt Tiêu với!','Tìm đồ dùng học tập','Ghim lên bảng cho dễ nhớ','Meo! Đủ đồ dùng rồi. Hạt Tiêu cũng đi học như Gạo nè!')],'things'),
  math('gao','times89-gao','tea','Bảng nhân 8, 9','Toán 3',[
    m('mimi','Bày bánh sao?','Bày bánh cho tiệc trà','Meo! Bà Dì làm bánh, đĩa nào cũng 8 cái. Gạo nhân nhanh xem có bao nhiêu bánh giúp Mimi nhé!','Nhân với 8 để lấy bánh','Bày bánh lên bàn trà','Meo! Đủ bánh cho cả nhà rồi. Gạo thuộc bảng nhân 8 luôn!','times8','cookie cake candy bread cookie'),
    m('cun','Khách tới rồi!','Thêm bánh cho khách','Gâu gâu! Khách tới đông quá, giờ mỗi đĩa phải có 9 cái. Gạo nhân tiếp giúp Mimi nhé!','Nhân với 9 để lấy bánh','Bày bánh lên bàn trà','Gâu gâu! Ai cũng no căng. Gạo nhân 9 nhanh ghê!','times9','cake candy cookie cake bread')]),
  eng('gao','colours-gao','kitchen','Màu sắc','Unit 9',[
    m('mimi','Bánh xám xịt!','Làm bánh cầu vồng','Meo! Bà Ngoại làm bánh cầu vồng mà Mimi lỡ làm đổ hết màu. Gạo tìm lại màu cho bánh giúp Mimi nhé!','Tìm màu cho vào giỏ','Bày màu ra đĩa','Meo! Bánh đẹp như cầu vồng thiệt. Gạo khéo tay ghê!'),
    m('vang','Thiếu màu rồi!','Thêm màu cho bánh','Meo! Bánh còn thiếu mấy màu nữa. Gạo tìm nốt nhé, Hạt Tiêu canh bánh cho!','Tìm màu cho vào giỏ','Bày màu ra đĩa','Meo! Đủ màu rồi. Hạt Tiêu canh kỹ lắm, chỉ liếm có một miếng thôi. Cảm ơn Gạo!')],'colours'),
  eng('gao','family-gao','forest','Gia đình','Unit 11',[
    m('mimi','Cứu Mimi với!','Cả nhà cứu Mimi mèo','Meo! Mimi trèo lên cây nhà chú Khánh dì Kim, giờ không xuống được. Gạo gọi cả nhà ra cứu Mimi với!','Gọi cả nhà ra giúp','Cùng bắc thang cho Mimi mèo','Meo! Mimi xuống được rồi. Cả nhà Gạo giỏi quá!')],'family'),
  math('gao','divide-gao','newhouse','Phép chia','Toán 3',[
    m('vang','Kẹt thùng rồi!','Chia đồ vào nhà mới','Meo! Hạt Tiêu chui vào thùng đồ ngủ quên, giờ ra không được. Gạo chia đều đồ vào các phòng giúp nhé!','Chia đồ thành phần bằng nhau','Xếp đồ vào từng phòng','Meo! Phòng nào cũng đủ đồ, Hạt Tiêu cũng ra khỏi thùng rồi. Gạo chia khéo ghê!','divide','lamp chair bed desk book')]),
  math('gao','missing-gao','nest','Tìm số còn thiếu','Toán 3',[
    m('cun','Kẹt trứng rồi!','Tìm trứng đi lạc','Gâu gâu! Mimi ngó vô tổ khủng long, ai dè kẹt luôn trong vỏ trứng. Gạo tìm số còn thiếu là trứng về đủ tổ đó!','Tìm số còn thiếu','Đặt trứng vào tổ','Gâu gâu! Đủ trứng rồi, Mimi cũng chui ra rồi. Khủng long mẹ cảm ơn Gạo đó!','missing','dino-egg dino dino-egg dino dino-egg')]),
  eng('gao','jobs-gao','herobase','Nghề nghiệp','Unit 12',[
    m('vang','Gọi siêu nhân!','Lập đội siêu nhân','Meo! Căn cứ siêu nhân trống trơn, chỉ có mình Hạt Tiêu ngồi canh. Gạo tìm thêm người giỏi vào đội nhé!','Tìm người vào đội','Mời vào ống sáng','Meo! Có bác sĩ, có đầu bếp, có cả ca sĩ luôn. Đội của Gạo xịn ghê!')],'jobs'),
  eng('gao','house-gao','fern','Đồ đạc trong nhà','Unit 13, 14',[
    m('mimi','Mimi buồn ngủ','Làm nhà trong rừng','Meo! Mimi chơi trốn tìm trong rừng mệt quá, muốn có cái nhà để ngủ. Gạo tìm đồ trong nhà cho Mimi nhé!','Tìm đồ cho ngôi nhà','Đưa đồ ra đường','Meo! Có giường, có cả cửa sổ ngắm khủng long. Cảm ơn Gạo nhiều!')],'house'),
  math('gao','problems-gao','cave','Bài toán có lời văn','Toán 3',[
    m('cun','Tối thui, gâu!','Câu đố trong hang','Gâu gâu! Hang này nhiều câu đố lắm, giải đúng là đá phát sáng. Gạo đọc đề rồi giải giúp Mimi nhé!','Giải câu đố','Chất đá lên xe','Gâu gâu! Hang sáng rực rồi. Không câu nào làm khó được Gạo!','problems','gem rock gem pearl gem')]),
  eng('gao','food','volcano','Đồ ăn, thức uống','Unit 15',[
    m('mimi','Mimi đói!','Bữa trưa ở núi lửa','Meo! Ngửi mùi khói núi lửa là bụng Mimi kêu ọt ọt. Gạo chọn món nướng cho Mimi nhé!','Chọn món ăn','Bày món lên đá nóng','Meo! Món nào cũng thơm. Gạo nấu ăn khéo ghê!'),
    m('vang','Đói meo!','Thêm món cho Hạt Tiêu','Meo! Mimi ăn hết phần của Hạt Tiêu rồi. Gạo nướng thêm món cho Hạt Tiêu với!','Chọn thêm món ăn','Bày món lên đá nóng','Meo! Hạt Tiêu no căng bụng rồi. Cảm ơn đầu bếp Gạo!')],'food'),
  eng('gao','animals','falls','Con vật','Unit 16',[
    m('vang','Sợ ướt lắm!','Qua thác cùng các bạn thú','Meo! Hạt Tiêu sợ ướt lông nên không dám qua thác. Gạo gọi các bạn thú tới đi cùng cho vui nhé!','Gọi tên các bạn thú','Nhờ khủng long chở qua thác','Meo! Qua được rồi, lông vẫn khô ráo. Cảm ơn Gạo!')],'pets'),
  eng('gao','toys-gao','castle','Đồ chơi','Unit 17',[
    m('mimi','Mimi kẹt tháp!','Đồ chơi của công chúa Mimi mèo','Meo! Công chúa Mimi ở trên tháp mà chẳng có gì chơi, buồn thiu. Gạo tìm đồ chơi cho Mimi nhé!','Tìm đồ chơi','Đưa đồ lên bậc thang','Meo! Vui quá, Mimi chơi tới tối luôn. Cảm ơn công chúa Gạo!'),
    m('cun','Cho Mimi chơi!','Đoàn xe của hoàng tử Mimi cún','Gâu gâu! Hoàng tử Mimi cũng muốn chơi, mà chỉ thích xe với tàu thôi. Gạo tìm giúp Mimi nhé!','Tìm xe và tàu','Đưa đồ lên bậc thang','Gâu gâu! Brừm brừm! Mimi lái hết một lượt rồi. Cảm ơn Gạo!')],'toys'),
  math('gao','compare-gao','jewel','So sánh số','Toán 3',[
    m('vang','Ngọc rơi rồi!','Xếp lại tiệm trang sức','Meo! Hạt Tiêu lỡ làm rơi hết bảng giá. Gạo so sánh các số để xếp lại trang sức giúp Hạt Tiêu nhé!','So sánh các số','Bày trang sức lên kệ','Meo! Tiệm lấp lánh trở lại rồi. Gạo so sánh nhanh ghê!','compare4','ring crown gem pearl ring')]),
  math('gao','perimeter-gao','rose','Chu vi','Toán 3',[
    m('vang','Vướng gai rồi!','Hàng rào vườn hồng','Meo! Hạt Tiêu vướng vào bụi hồng rồi. Gạo tính chu vi để làm hàng rào quanh vườn nhé!','Tính chu vi khu vườn','Kết hoa lên cổng','Meo! Vườn hồng có hàng rào xinh rồi. Hạt Tiêu hết vướng gai!','perimeter','rose flower rose heart rose')]),
  eng('gao','outdoor-gao','dress','Hoạt động ngoài trời','Unit 19',[
    m('mimi','Mimi quấn chỉ!','May đồ đi chơi','Meo! Cả nhà sắp đi chơi ngoài trời mà Mimi chưa biết may đồ cho trò nào. Gạo chọn giúp Mimi nhé!','Chọn trò chơi ngoài trời','Treo đồ lên móc','Meo! Đồ chạy bộ, đồ đạp xe, bộ nào cũng xinh. Gạo đi chơi với Mimi nha!')],'outdoor'),
  eng('gao','zoo-gao','unicorn','Ở sở thú','Unit 20',[
    m('cun','Xe trống rồi!','Xe kỳ lân đi sở thú','Gâu gâu! Kỳ lân chở cả nhà đi sở thú, mời thêm các bạn thú lên xe nữa. Gạo gọi đúng tên giúp Mimi nhé!','Gọi tên các bạn thú','Mời các bạn lên xe','Gâu gâu! Cả con voi cũng lên xe được luôn. Gạo giỏi quá!')],'zoo'),
  math('gao','clock-gao','ball','Xem đồng hồ','Toán 3',[
    m('mimi','Mấy giờ rồi?','Dạ hội trước nửa đêm','Meo! Công chúa phải về trước khi đồng hồ điểm mười hai giờ. Gạo xem giờ giúp Mimi nhé!','Xem đồng hồ cho đúng','Thắp nến cho dạ hội','Meo! Mình về kịp giờ rồi. Gạo xem đồng hồ giỏi quá!','clock5','clock crown ring clock candle')])
];

const BAP=[
  math('bap','count-bap','home','Đếm đến 10','Toán 1',[
    m('vang','Cứu Hạt Tiêu!','Siêu nhân gỡ len','Meo! Hạt Tiêu vồ cuộn len, ai dè bị cuộn len vồ lại. Siêu nhân Bắp đếm cho đúng để gỡ len cho Hạt Tiêu nhé!','Đếm để tìm đồ','Xếp đồ về đúng chỗ','Meo! Hạt Tiêu thoát rồi. Siêu nhân Bắp đếm giỏi quá!','count','bed door window desk chair')]),
  eng('bap','body-bap','clinic','Cơ thể','Unit 4',[
    m('cun','Mimi đau, gâu!','Bác sĩ Bắp khám cho Mimi cún','Gâu gâu! Mimi chạy nhanh quá nên té. Bác sĩ Bắp khám cho Mimi nhé!','Tìm chỗ Mimi cún bị đau','Dán băng cho Mimi cún','Gâu gâu! Mimi hết đau rồi. Bác sĩ Bắp giỏi quá!')],'body'),
  math('bap','hear-bap','toys','Nghe số tiếng Anh','Toán 1',[
    m('cun','Vòng đứng rồi!','Bấm số cho vòng quay','Gâu gâu! Vòng quay chỉ nghe số tiếng Anh thôi. Bắp nghe rồi bấm số giúp Mimi nhé!','Nghe rồi chọn số','Cho vòng quay chạy','Gâu gâu! Quay vèo vèo luôn. Tai Bắp thính ghê!','hear','ball train car kite robot')]),
  eng('bap','hobbies-bap','stage','Sở thích','Unit 5',[
    m('cun','Mimi run quá!','Mimi cún lên sân khấu','Gâu gâu! Mimi sắp diễn mà run quá, chưa biết làm gì. Bắp chọn tiết mục giúp Mimi nhé!','Chọn tiết mục','Đưa tiết mục lên bục','Gâu gâu! Khán giả vỗ tay quá trời. Cảm ơn đạo diễn Bắp!')],'hobbies'),
  eng('bap','rooms-bap','school','Trường học','Unit 6',[
    m('mimi','Lớp ở đâu?','Dắt Mimi mèo đi thăm trường','Meo! Trường to quá, Mimi không biết phòng nào với phòng nào. Bắp dắt Mimi đi nhé!','Tìm từng phòng','Ghim hình lên bảng','Meo! Mimi biết hết các phòng rồi. Mai Mimi đi học với Bắp!')],'rooms'),
  math('bap','compare-bap','tea','Nhiều hơn, ít hơn','Toán 1',[
    m('vang','Bên nào nhiều?','Đĩa bánh nào nhiều hơn','Meo! Hạt Tiêu muốn đĩa có nhiều bánh hơn. Bắp nhìn giúp Hạt Tiêu nhé!','So sánh hai đĩa bánh','Bày bánh lên bàn','Meo! Đúng đĩa Hạt Tiêu thích rồi. Bắp tinh mắt ghê!','groups','cookie candy cake cookie candy'),
    m('mimi','Số nào lớn?','Cá sấu há miệng','Meo! Dấu này giống miệng cá sấu, luôn há về số lớn hơn. Bắp đặt dấu giúp Mimi nhé!','So sánh hai số','Bày bánh lên bàn','Meo! Đặt dấu đúng hết rồi. Bắp thông minh quá!','signs','cake cookie bread candy cake')]),
  eng('bap','colours-bap','kitchen','Màu sắc','Unit 9',[
    m('vang','Bánh xám xịt!','Tô màu bánh khủng long','Meo! Bà Ngoại làm bánh khủng long mà chưa có màu gì hết. Bắp tìm màu cho bánh nhé, Hạt Tiêu đói rồi!','Tìm màu cho vào giỏ','Bày màu ra đĩa','Meo! Bánh khủng long ngầu quá, Hạt Tiêu không nỡ ăn luôn. Cảm ơn Bắp!'),
    m('cun','Thiếu màu rồi!','Thêm màu cho bánh','Gâu gâu! Cái đuôi khủng long còn thiếu mấy màu nữa. Bắp tìm nốt giúp Mimi nhé!','Tìm màu cho vào giỏ','Bày màu ra đĩa','Gâu gâu! Đủ màu rồi. Mimi cắn thử cái đuôi được chưa, Bắp ơi?')],'colours'),
  eng('bap','breaks-bap','forest','Giờ ra chơi','Unit 10',[
    m('mimi','Cao quá, meo!','Bóng mắc trên cây','Meo! Giờ ra chơi, bóng bay lên cây. Mimi leo lên lấy rồi không xuống được. Siêu nhân Bắp cứu Mimi với!','Gọi tên trò chơi','Bắc thang cho Mimi mèo','Meo! Mimi với bóng đều xuống rồi. Siêu nhân Bắp giỏi quá!')],'breaks'),
  math('bap','shapes-bap','newhouse','Hình khối quanh em','Toán 1',[
    m('mimi','Kẹt thùng rồi!','Lắp nhà bằng các hình','Meo! Nhà mới được lắp từ hình tròn, hình vuông, hình tam giác. Bắp tìm hình giúp Mimi nhé!','Tìm đúng hình','Lắp hình vào nhà','Meo! Nhà xong rồi. Bắp là kỹ sư nhí đó!','shapes','circle square triangle rectangle circle')]),
  math('bap','add-bap','nest','Phép cộng','Toán 1',[
    m('cun','Kẹt trứng rồi!','Đếm trứng khủng long','Gâu gâu! Tổ này nhiều trứng khủng long quá. Bắp cộng số trứng giúp Mimi nhé!','Cộng số trứng','Đặt trứng vào tổ','Gâu gâu! Đủ trứng rồi. Khủng long mẹ cảm ơn Bắp đó!','add6','dino-egg dino-egg dino-egg dino-egg dino-egg'),
    m('vang','Trứng nở rồi!','Khủng long con ra đời','Meo! Trứng nở rồi, khủng long con chạy khắp nơi. Bắp cộng xem có mấy bạn nhé!','Đếm khủng long con','Dắt các bạn về tổ','Meo! Các bạn về tổ hết rồi. Bắp cộng nhanh ghê!','add10','dino dino-egg dino dino-egg dino')]),
  eng('bap','family-bap','herobase','Gia đình','Unit 11',[
    m('cun','Gọi siêu nhân!','Gia đình siêu nhân','Gâu gâu! Cả nhà Bắp ai cũng là siêu nhân hết. Bắp gọi từng người về căn cứ giúp Mimi nhé!','Gọi cả nhà','Mời vào ống sáng','Gâu gâu! Cả nhà siêu nhân đủ mặt, có cả chị Gạo nữa nè. Bắp ngầu quá!')],'family'),
  math('bap','subtract-bap','fern','Phép trừ','Toán 1',[
    m('mimi','Bạn trốn rồi!','Khủng long trốn tìm','Meo! Mấy bạn khủng long đang chơi trốn tìm. Bắp tính xem còn mấy bạn ở ngoài nhé!','Trừ số bạn đi trốn','Dắt các bạn ra đường','Meo! Tìm được hết rồi. Bắp trừ giỏi ghê!','sub6','dino dino dino dino dino'),
    m('cun','Mất xương rồi!','Tìm xương cho Mimi cún','Gâu gâu! Mimi có nhiều xương mà rơi mất trong rừng. Bắp tính xem còn mấy khúc nhé!','Tính số xương còn lại','Gom xương ra đường','Gâu gâu! Xương đây rồi. Mimi thương Bắp nhất!','sub10','bone bone bone bone bone')]),
  eng('bap','jobs-bap','cave','Nghề nghiệp','Unit 12',[
    m('vang','Tối quá, meo!','Đội thám hiểm hang','Meo! Hang khủng long tối thui, đi một mình Hạt Tiêu sợ lắm. Bắp rủ thêm người đi cùng nhé!','Tìm người vào đội','Mời mọi người lên xe','Meo! Có bác sĩ, có đầu bếp, hết sợ rồi. Lớn lên Bắp muốn làm nghề gì?')],'jobs'),
  math('bap','mix-bap','volcano','Cộng và trừ','Toán 1',[
    m('mimi','Mimi dính tro!','Nướng bánh ở núi lửa','Meo! Núi lửa nóng quá, nướng bánh được luôn. Mà Mimi ăn vụng nên đếm lộn hết rồi. Bắp cộng trừ giúp Mimi nhé!','Cộng trừ cho đúng','Bày bánh lên đá nóng','Meo! Không lộn cái nào nữa. Bắp cộng trừ đều giỏi!','mix10','bread cookie cake cookie bread')]),
  math('bap','tens-bap','falls','Chục và đơn vị','Toán 1',[
    m('vang','Sợ ướt lắm!','Nhặt ngọc bên thác','Meo! Hạt Tiêu làm rơi túi ngọc bên thác mà không dám xuống nước. Bắp xâu 10 hạt thành một chuỗi rồi đếm giúp nhé!','Đếm chục và đơn vị','Nhờ khủng long chở ngọc qua thác','Meo! Không thiếu hạt nào, lông cũng không ướt. Bắp đếm tới 20 luôn!','tens','pearl gem pearl ring pearl')]),
  eng('bap','house-bap','castle','Đồ đạc trong nhà','Unit 13, 14',[
    m('mimi','Mimi kẹt tháp!','Phòng của hiệp sĩ Bắp','Meo! Phòng hiệp sĩ trên tháp trống trơn, không có chỗ ngủ luôn. Bắp tìm đồ cho phòng giúp Mimi nhé!','Tìm đồ cho phòng','Đưa đồ lên bậc thang','Meo! Có giường rồi, Mimi ngủ trước nha. Cảm ơn hiệp sĩ Bắp!')],'house'),
  math('bap','sequence-bap','jewel','Dãy số','Toán 1',[
    m('vang','Ngọc rơi rồi!','Xâu ngọc theo dãy số','Meo! Mỗi hạt ngọc có một số, xâu đúng dãy mới đẹp. Bắp tìm số còn thiếu giúp Hạt Tiêu nhé!','Tìm số còn thiếu','Bày ngọc lên kệ','Meo! Chuỗi ngọc đẹp quá. Bắp nhìn dãy số là biết liền!','sequence','gem pearl ring gem pearl')]),
  eng('bap','food-bap','rose','Đồ ăn, thức uống','Unit 15',[
    m('mimi','Mimi đói!','Thực đơn vườn hồng','Meo! Vườn hồng mở tiệc mà chưa có thực đơn, Mimi đói muốn xỉu. Bắp chọn món cho Mimi nhé!','Chọn món ăn','Treo thực đơn lên cổng hoa','Meo! Món nào Mimi cũng muốn ăn. Bắp chọn khéo ghê!'),
    m('cun','Thêm món, gâu!','Thêm món cho Mimi cún','Gâu gâu! Thực đơn còn thiếu mấy món Mimi thích. Bắp tìm thêm giúp Mimi nhé!','Tìm thêm món ăn','Treo thực đơn lên cổng hoa','Gâu gâu! Đủ món rồi, Mimi vui quá chạy ba vòng luôn. Cảm ơn Bắp!')],'food'),
  eng('bap','pets-bap','dress','Con vật','Unit 16',[
    m('mimi','Mimi quấn chỉ!','May áo cho các bạn thú','Meo! Các bạn thú muốn có áo siêu nhân mà Mimi may hoài toàn bị quấn chỉ. Bắp gọi từng bạn vào thử áo nhé!','Gọi tên các bạn thú','Treo áo lên móc','Meo! Ai cũng có áo rồi, Mimi cũng gỡ được chỉ. Cảm ơn Bắp!')],'pets'),
  eng('bap','toys-bap','unicorn','Đồ chơi','Unit 17',[
    m('cun','Xe trống rồi!','Kỳ lân chở đồ chơi','Gâu gâu! Xe kỳ lân đi phát đồ chơi mà trên xe trống trơn. Bắp chất đồ chơi lên giúp Mimi nhé!','Tìm đồ chơi','Chất đồ chơi lên xe','Gâu gâu! Xe đầy rồi. Mimi chỉ mượn quả bóng một chút thôi nha Bắp!'),
    m('vang','Thiếu xe rồi!','Kỳ lân kéo đoàn xe','Meo! Kỳ lân khỏe lắm, kéo được cả xe tải với máy bay luôn. Bắp tìm đủ xe cho Hạt Tiêu nhé!','Tìm xe và tàu','Chất hết lên xe','Meo! Xe chở xe, vui ghê. Bắp là trưởng đoàn xe đó!')],'toys'),
  math('bap','clock-bap','ball','Xem giờ đúng','Toán 1',[
    m('cun','Trễ giờ rồi!','Đồng hồ đêm dạ hội','Gâu gâu! Dạ hội sắp bắt đầu mà Mimi không biết xem giờ. Bắp xem đồng hồ giúp Mimi nhé!','Xem đồng hồ','Thắp nến cho dạ hội','Gâu gâu! Đúng giờ luôn, mình vào nhảy thôi. Cảm ơn Bắp!','clock1','clock crown star clock heart')])
];
export const TOPICS=[...GAO,...BAP];

// Thứ tự là thứ tự trên đường đi, đi hết bản đồ này thì qua bản đồ sau.
const at=(id,name)=>({id,name,look:id,topic:Object.fromEntries(Object.keys(KIDS).map(k=>[k,TOPICS.find(t=>t.kid===k&&t.scene===id).id]))});
export const MAPS=[
  {id:'lang',name:'Làng mình',places:[
    at('home','Nhà mình'),
    at('clinic','Bệnh viện'),
    at('toys','Khu vui chơi'),
    at('stage','Sân khấu'),
    {id:'garden',name:'Nhà bà Nội',look:'garden',topic:'review'},
    at('school','Trường học'),
    at('tea','Nhà bà Dì'),
    at('kitchen','Nhà bà Ngoại'),
    at('forest','Nhà chú Khánh\ndì Kim'),
    at('newhouse','Nhà mới')]},
  {id:'dino',name:'Đảo khủng long',places:[
    at('nest','Tổ trứng'),
    at('herobase','Căn cứ\nsiêu nhân'),
    at('fern','Rừng dương xỉ'),
    at('cave','Hang kho báu'),
    at('volcano','Núi lửa'),
    at('falls','Thác nước')]},
  {id:'castle',name:'Vương quốc công chúa',places:[
    at('castle','Lâu đài'),
    at('jewel','Tiệm trang sức'),
    at('rose','Vườn hồng'),
    at('dress','Nhà may váy'),
    at('unicorn','Đồng cỏ kỳ lân'),
    at('ball','Dạ hội')]}
];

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
export const VOICE=[...new Set([...TOPICS.flatMap(t=>t.words??[]).flatMap(x=>[x.en,x.ex]),...PRAISE,YAY,ALMOST,'Hello! Let\'s play!',...MATH_CLIPS])];
