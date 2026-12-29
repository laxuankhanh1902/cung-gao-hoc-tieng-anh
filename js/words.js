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

const GAO=[
  eng('gao','house-gao','home','Đồ đạc trong nhà','Unit 13, 14',[
    m('cun','Len quấn rồi!','Dọn nhà cùng Mimi cún','Gâu gâu! Mimi rượt cuộn len chạy khắp nhà, giờ len quấn đầy người mà đồ đạc thì lộn tùng phèo. Gạo dọn giúp Mimi nhé!','Tìm đồ bị lộn xộn','Xếp đồ về đúng chỗ','Gâu gâu! Nhà gọn rồi, len cũng gỡ xong. Cảm ơn Gạo nhiều!')],'house'),
  eng('gao','body','clinic','Cơ thể','Unit 4',[
    m('vang','Đau quá, meo!','Khám bệnh cho Hạt Tiêu','Meo! Hạt Tiêu thấy không khỏe. Bác sĩ Gạo khám cho Hạt Tiêu nhé!','Tìm chỗ Hạt Tiêu bị đau','Dán băng cho Hạt Tiêu','Meo! Hạt Tiêu khỏe re rồi nè. Cảm ơn bác sĩ Gạo!')],'body'),
  eng('gao','food','kitchen','Đồ ăn, thức uống','Unit 15',[
    m('mimi','Mimi đói!','Nấu bữa ngon cho Mimi mèo','Meo! Vào bếp bà Ngoại là bụng Mimi kêu ọt ọt. Gạo nấu gì ngon cho Mimi nhé!','Chọn món vào giỏ','Bày ra đĩa cho Mimi mèo ăn','Meo! Ngon quá. Gạo nấu ăn khéo ghê!'),
    m('vang','Đói meo!','Cho Hạt Tiêu ăn no','Meo! Hạt Tiêu nè. Hạt Tiêu đói meo rồi, Gạo cho Hạt Tiêu ăn với!','Chọn món vào giỏ','Bày ra đĩa cho Hạt Tiêu ăn','Meo! Hạt Tiêu no căng bụng rồi. Có pate là Hạt Tiêu giúp Gạo liền!')],'food'),
  eng('gao','animals','forest','Con vật','Unit 16',[
    m('mimi','Cứu Mimi với!','Cứu Mimi mèo trên cây','Meo! Mimi nè. Mimi trèo lên cây nhà chú Khánh dì Kim, giờ không xuống được. Gạo cứu Mimi với!','Gọi các bạn đến giúp Mimi mèo','Cùng bắc thang cho Mimi mèo','Meo! Mimi xuống được rồi. Có pate là Mimi giúp Gạo liền!')],'pets'),
  math('gao','times67-gao','toys','Bảng nhân 6, 7','Toán 3',[
    m('cun','Vòng đứng rồi!','Quay lại vòng đu quay','Gâu gâu! Đang chơi vui thì vòng đu quay đứng yên. Gạo nhân đúng là nó quay lại đó!','Đưa quà lên cabin','Cho vòng quay chạy','Gâu gâu! Vòng quay chạy rồi. Gạo thuộc bảng nhân 6 giỏi ghê!','times6','teddy-bear candy ball heart kite'),
    m('mimi','Mimi muốn chơi','Phát quà ở khu vui chơi','Meo! Cabin nào cũng phải có quà bằng nhau. Gạo đếm bằng bảng nhân 7 giúp Mimi nhé!','Lấy quà cho từng cabin','Đưa quà lên vòng quay','Meo! Cabin nào cũng có quà rồi. Gạo nhân nhanh quá trời!','times7','doll cookie star candy gem')]),
  eng('gao','things-gao','school','Đồ dùng học tập','Unit 8',[
    m('vang','Trễ học rồi!','Soạn cặp cho Hạt Tiêu','Meo! Hạt Tiêu sắp vào lớp mà chưa soạn đồ dùng. Gạo chỉ cho Hạt Tiêu với!','Tìm đồ dùng học tập','Ghim lên bảng cho dễ nhớ','Meo! Đủ đồ dùng rồi. Hạt Tiêu cũng đi học như Gạo nè!')],'things'),
  math('gao','divide-gao','tea','Phép chia','Toán 3',[
    m('mimi','Chia bánh sao?','Chia bánh ở tiệc trà','Meo! Bà Dì làm nhiều bánh lắm. Gạo chia đều ra đĩa cho cả nhà giúp Mimi nhé!','Chia bánh thành phần bằng nhau','Bày bánh lên bàn trà','Meo! Ai cũng có phần bằng nhau. Gạo chia khéo ghê!','divide','cookie cake candy bread cookie')]),
  eng('gao','hobbies-gao','stage','Sở thích','Unit 5',[
    m('cun','Mimi run quá!','Mimi cún lên sân khấu','Gâu gâu! Mimi sắp diễn mà chưa biết chọn tiết mục nào. Gạo dạy Mimi nhé!','Chọn tiết mục cho Mimi cún','Đưa tiết mục lên bục','Gâu gâu! Khán giả vỗ tay quá trời. Cảm ơn cô giáo Gạo!')],'hobbies'),
  math('gao','add1000-gao','newhouse','Cộng, trừ đến 1000','Toán 3',[
    m('vang','Kẹt thùng rồi!','Xây tường nhà mới','Meo! Hạt Tiêu đếm gạch hoài không xong nên ngủ luôn trong thùng. Gạo cộng số gạch giúp nhé!','Cộng số gạch cho đủ','Đưa đồ vào nhà mới','Meo! Tường nhà mới đẹp quá. Gạo cộng giỏi ghê!','add1000','brick door window brick lamp'),
    m('cun','Lạc rồi, gâu!','Dọn đồ vào nhà mới','Gâu gâu! Mimi chui vào thùng rồi quên lối ra. Gạo tính xem còn mấy món chưa dọn nhé!','Trừ số đồ đã dọn','Xếp đồ vào từng phòng','Gâu gâu! Nhà mới gọn gàng rồi. Mimi có chỗ ngủ rồi nè!','sub1000','bed chair lamp desk book')]),

  eng('gao','toys-gao','nest','Đồ chơi','Unit 17',[
    m('mimi','Kẹt vỏ trứng!','Đồ chơi cho khủng long con','Meo! Khủng long con sắp nở mà Mimi lại chui nhầm vào vỏ trứng. Gạo tìm đồ chơi đón em bé nhé!','Tìm đồ chơi đặt quanh tổ','Xếp đồ chơi vào tổ','Meo! Mimi chui ra được rồi. Khủng long con thích đồ chơi của Gạo lắm!'),
    m('cun','Vỏ trứng kẹt!','Thêm đồ chơi cho tổ trứng','Gâu gâu! Mimi núp trong vỏ trứng rồi kẹt luôn. Gạo tìm thêm đồ chơi rồi kéo Mimi ra với!','Tìm đồ chơi đặt quanh tổ','Xếp đồ chơi vào tổ','Gâu gâu! Mimi ra rồi. Mimi chơi chung với khủng long con đây!')],'toys'),
  math('gao','compare-gao','volcano','So sánh số','Toán 3',[
    m('vang','Tro đầy mình!','Đường đá qua núi lửa','Meo! Núi lửa hắt xì một cái, Hạt Tiêu dính tro đầy mình. Gạo so sánh số để tìm đường đá nhé!','Tìm viên đá có số đúng','Lót đá làm đường đi','Meo! Hạt Tiêu qua được rồi. Số lớn cỡ nào Gạo cũng so sánh được!','compare4','rock gem rock star rock')]),
  eng('gao','outdoor-gao','falls','Hoạt động ngoài trời','Unit 19',[
    m('cun','Mimi sợ nước!','Đi chơi bên thác nước','Gâu gâu! Mimi muốn qua thác chơi mà sợ ướt. Gạo rủ các bạn ra chơi cùng Mimi nhé!','Tìm trò chơi ngoài trời','Nhờ khủng long chở qua thác','Gâu gâu! Khủng long cổ dài chở vui quá. Cảm ơn Gạo nha!')],'outdoor'),
  math('gao','missing-gao','cave','Tìm số còn thiếu','Toán 3',[
    m('mimi','Tối quá, meo!','Kho báu trong hang','Meo! Hang này giấu ngọc mà cửa nào cũng thiếu một số. Gạo tìm số giúp Mimi nhé!','Tìm số để mở hốc đá','Chất kho báu lên xe','Meo! Đầy một xe kho báu. Gạo tìm số tài thiệt!','missing','gem crown pearl ring star')]),
  eng('gao','zoo-gao','fern','Ở sở thú','Unit 20',[
    m('vang','Lạc đường rồi!','Các bạn thú trốn tìm','Meo! Hạt Tiêu chơi trốn tìm rồi lạc giữa rừng dương xỉ. Gạo gọi các bạn thú tìm Hạt Tiêu với!','Tìm bạn thú sau lá cây','Dắt các bạn ra đường','Meo! Đông đủ hết rồi. Lần sau Hạt Tiêu trốn gần thôi!')],'zoo'),
  math('gao','problems-gao','herobase','Bài toán có lời văn','Toán 3',[
    m('cun','Mimi cần giúp!','Siêu nhân Gạo giải toán','Gâu gâu! Nhiều bạn gửi lời nhờ giúp tới căn cứ lắm. Siêu nhân Gạo đọc rồi giải cùng Mimi nhé!','Giải từng lời nhờ giúp','Nạp năng lượng cho căn cứ','Gâu gâu! Căn cứ sáng đèn rồi. Siêu nhân Gạo số một!','problems','star shield medal gem heart')]),

  eng('gao','jobs-gao','castle','Nghề nghiệp','Unit 12',[
    m('mimi','Mimi kẹt tháp!','Tìm người giúp lâu đài','Meo! Lâu đài to đùng mà không có ai làm việc, bụng công chúa Mimi réo ầm ầm rồi. Gạo tìm người giúp Mimi nhé!','Tìm người giúp lâu đài','Mời mọi người lên bậc thang','Meo! Lâu đài đông vui rồi, có cả đầu bếp nữa. Cảm ơn công chúa Gạo!')],'jobs'),
  math('gao','perimeter-gao','rose','Chu vi','Toán 3',[
    m('vang','Vướng gai rồi!','Hàng rào vườn hồng','Meo! Hạt Tiêu vướng vào bụi hồng rồi. Gạo tính chu vi để làm hàng rào quanh vườn nhé!','Tính chu vi khu vườn','Kết hoa lên cổng','Meo! Vườn hồng có hàng rào xinh rồi. Hạt Tiêu hết vướng gai!','perimeter','rose flower rose heart rose')]),
  eng('gao','colours-gao','jewel','Màu sắc','Unit 9',[
    m('cun','Ngọc rối rồi!','Phân loại đá quý','Gâu gâu! Mimi làm rối hết chuỗi ngọc. Gạo tìm đúng màu rồi xếp lại giúp Mimi nhé!','Tìm đúng màu đá quý','Bày lên kệ trang sức','Gâu gâu! Kệ lấp lánh quá. Gạo chọn màu đẹp ghê!'),
    m('mimi','Vòng rối, meo!','Thêm màu cho vòng cổ','Meo! Mimi muốn có vòng cổ thật nhiều màu. Gạo chọn thêm màu cho Mimi nhé!','Tìm đúng màu đá quý','Bày lên kệ trang sức','Meo! Mimi lấp lánh như công chúa rồi nè!')],'colours'),
  math('gao','times89-gao','dress','Bảng nhân 8, 9','Toán 3',[
    m('vang','Quấn chỉ rồi!','Đính cườm lên váy','Meo! Hạt Tiêu nghịch chỉ nên bị quấn quanh bụng. Gạo đếm cườm bằng bảng nhân 8 giúp nhé!','Đếm cườm cho từng váy','Treo váy lên móc','Meo! Váy lấp lánh quá. Nhà may của Gạo đẹp nhất vương quốc!','times8','pearl button heart pearl star'),
    m('mimi','Mimi quấn chỉ!','Đơm nút áo cho công chúa','Meo! Áo nào cũng cần 9 chiếc nút. Gạo tính số nút giúp Mimi nhé!','Tính số nút cần dùng','Treo áo lên móc','Meo! Áo đủ nút hết rồi. Gạo thuộc bảng nhân 9 luôn!','times9','button heart button gem button')]),
  eng('gao','family-gao','unicorn','Gia đình','Unit 11',[
    m('cun','Mimi nhớ nhà!','Kỳ lân tìm gia đình','Gâu gâu! Mimi với kỳ lân đi xa nên nhớ nhà quá. Gạo gọi cả nhà lên xe đón tụi mình nhé!','Tìm người trong gia đình','Mời cả nhà lên xe','Gâu gâu! Cả nhà đông đủ rồi. Gạo thương cả nhà ghê!')],'family'),
  math('gao','clock-gao','ball','Xem đồng hồ','Toán 3',[
    m('mimi','Mấy giờ rồi?','Dạ hội trước nửa đêm','Meo! Công chúa phải về trước khi đồng hồ điểm mười hai giờ. Gạo xem giờ giúp Mimi nhé!','Xem đồng hồ cho đúng','Thắp nến cho dạ hội','Meo! Mình về kịp giờ rồi. Gạo xem đồng hồ giỏi quá!','clock5','clock crown ring clock candle')])
];

const BAP=[
  eng('bap','house-bap','home','Đồ đạc trong nhà','Unit 13, 14',[
    m('vang','Cứu Hạt Tiêu!','Siêu nhân gỡ len','Meo! Hạt Tiêu vồ cuộn len, ai dè bị cuộn len vồ lại. Siêu nhân Bắp dọn nhà rồi gỡ len cho Hạt Tiêu nhé!','Tìm đồ bị lộn xộn','Xếp đồ về đúng chỗ','Meo! Hạt Tiêu thoát rồi. Siêu nhân Bắp giỏi quá!')],'house'),
  eng('bap','body-bap','clinic','Cơ thể','Unit 4',[
    m('cun','Mimi đau, gâu!','Bác sĩ Bắp khám cho Mimi cún','Gâu gâu! Mimi chạy nhanh quá nên té. Bác sĩ Bắp khám cho Mimi nhé!','Tìm chỗ Mimi cún bị đau','Dán băng cho Mimi cún','Gâu gâu! Mimi hết đau rồi. Bác sĩ Bắp giỏi quá!')],'body'),
  math('bap','count-bap','kitchen','Đếm đến 10','Toán 1',[
    m('vang','Đói meo!','Đếm món ăn trong bếp','Meo! Hạt Tiêu đói rồi. Bắp đếm đồ ăn trong bếp bà Ngoại giúp Hạt Tiêu nhé!','Đếm món cho vào giỏ','Bày ra đĩa','Meo! Đủ món rồi. Bắp đếm giỏi ghê!','count','egg cookie fish cake bread')]),
  eng('bap','pets-bap','forest','Con vật','Unit 16',[
    m('mimi','Cao quá, meo!','Siêu nhân cứu Mimi mèo','Meo! Mimi mắc kẹt trên cây cao. Siêu nhân Bắp gọi các bạn tới cứu Mimi với!','Gọi các bạn đến giúp','Bắc thang cho Mimi mèo','Meo! Mimi xuống được rồi. Siêu nhân Bắp giỏi quá!')],'pets'),
  math('bap','hear-bap','toys','Nghe số tiếng Anh','Toán 1',[
    m('cun','Vòng đứng rồi!','Bấm số cho vòng quay','Gâu gâu! Vòng quay chỉ nghe số tiếng Anh thôi. Bắp nghe rồi bấm số giúp Mimi nhé!','Nghe rồi chọn số','Cho vòng quay chạy','Gâu gâu! Quay vèo vèo luôn. Tai Bắp thính ghê!','hear','ball train car kite robot')]),
  eng('bap','rooms-bap','school','Trường học','Unit 6',[
    m('mimi','Lớp ở đâu?','Dắt Mimi mèo đi thăm trường','Meo! Trường to quá, Mimi không biết phòng nào với phòng nào. Bắp dắt Mimi đi nhé!','Tìm từng phòng','Ghim hình lên bảng','Meo! Mimi biết hết các phòng rồi. Mai Mimi đi học với Bắp!')],'rooms'),
  math('bap','compare-bap','tea','Nhiều hơn, ít hơn','Toán 1',[
    m('vang','Bên nào nhiều?','Đĩa bánh nào nhiều hơn','Meo! Hạt Tiêu muốn đĩa có nhiều bánh hơn. Bắp nhìn giúp Hạt Tiêu nhé!','So sánh hai đĩa bánh','Bày bánh lên bàn','Meo! Đúng đĩa Hạt Tiêu thích rồi. Bắp tinh mắt ghê!','groups','cookie candy cake cookie candy'),
    m('mimi','Số nào lớn?','Cá sấu há miệng','Meo! Dấu này giống miệng cá sấu, luôn há về số lớn hơn. Bắp đặt dấu giúp Mimi nhé!','So sánh hai số','Bày bánh lên bàn','Meo! Đặt dấu đúng hết rồi. Bắp thông minh quá!','signs','cake cookie bread candy cake')]),
  eng('bap','breaks-bap','stage','Giờ ra chơi','Unit 10',[
    m('cun','Mimi muốn chơi','Hội thao của Bắp','Gâu gâu! Hội thao sắp bắt đầu mà Mimi chưa biết chơi môn nào. Bắp chọn giúp Mimi nhé!','Tìm môn thể thao','Đưa lên bục trao giải','Gâu gâu! Môn nào cũng vui. Bắp xứng đáng huy chương vàng!')],'breaks'),
  math('bap','shapes-bap','newhouse','Hình khối quanh em','Toán 1',[
    m('mimi','Kẹt thùng rồi!','Lắp nhà bằng các hình','Meo! Nhà mới được lắp từ hình tròn, hình vuông, hình tam giác. Bắp tìm hình giúp Mimi nhé!','Tìm đúng hình','Lắp hình vào nhà','Meo! Nhà xong rồi. Bắp là kỹ sư nhí đó!','shapes','circle square triangle rectangle circle')]),

  math('bap','add-bap','nest','Phép cộng','Toán 1',[
    m('cun','Kẹt trứng rồi!','Đếm trứng khủng long','Gâu gâu! Tổ này nhiều trứng khủng long quá. Bắp cộng số trứng giúp Mimi nhé!','Cộng số trứng','Đặt trứng vào tổ','Gâu gâu! Đủ trứng rồi. Khủng long mẹ cảm ơn Bắp đó!','add6','dino-egg dino-egg dino-egg dino-egg dino-egg'),
    m('vang','Trứng nở rồi!','Khủng long con ra đời','Meo! Trứng nở rồi, khủng long con chạy khắp nơi. Bắp cộng xem có mấy bạn nhé!','Đếm khủng long con','Dắt các bạn về tổ','Meo! Các bạn về tổ hết rồi. Bắp cộng nhanh ghê!','add10','dino dino-egg dino dino-egg dino')]),
  eng('bap','food-bap','volcano','Đồ ăn, thức uống','Unit 15',[
    m('mimi','Mimi dính tro!','Bữa trưa ở núi lửa','Meo! Núi lửa nóng quá, nướng đồ ăn được luôn. Bắp chọn món cho Mimi nhé!','Tìm món Mimi mèo thích','Bày món lên đá nóng','Meo! Món nào cũng thơm. Bắp là đầu bếp núi lửa!'),
    m('cun','Khủng long đói','Nấu cho khủng long','Gâu gâu! Khủng long con đói bụng, kêu vang cả núi. Bắp nấu thêm món với Mimi nhé!','Tìm thêm món ăn','Bày món lên đá nóng','Gâu gâu! Khủng long no rồi, hết kêu rồi. Bắp giỏi quá!')],'food'),
  math('bap','sequence-bap','falls','Dãy số','Toán 1',[
    m('vang','Sợ ướt lắm!','Đếm bước qua thác','Meo! Muốn qua thác phải bước theo đúng dãy số. Bắp tìm số còn thiếu giúp Hạt Tiêu nhé!','Tìm số còn thiếu','Nhờ khủng long chở qua thác','Meo! Qua được rồi mà không ướt miếng nào. Cảm ơn Bắp!','sequence','leaf rock leaf fish leaf')]),
  eng('bap','colours-bap','cave','Màu sắc','Unit 9',[
    m('cun','Tối thui, gâu!','Đá màu trong hang','Gâu gâu! Hang khủng long có nhiều đá màu lắm. Bắp gọi đúng màu là đá sáng lên đó!','Tìm đá đúng màu','Chất đá lên xe','Gâu gâu! Hang sáng rực rồi. Bắp là nhà thám hiểm thứ thiệt!'),
    m('vang','Còn đá nữa!','Đá màu cuối cùng','Meo! Hạt Tiêu thấy còn mấy viên đá màu nữa. Bắp tìm hết rồi mình ra khỏi hang nhé!','Tìm đá đúng màu','Chất đá lên xe','Meo! Đủ mọi màu rồi. Mình lên xe về thôi!')],'colours'),
  math('bap','subtract-bap','fern','Phép trừ','Toán 1',[
    m('mimi','Bạn trốn rồi!','Khủng long trốn tìm','Meo! Mấy bạn khủng long đang chơi trốn tìm. Bắp tính xem còn mấy bạn ở ngoài nhé!','Trừ số bạn đi trốn','Dắt các bạn ra đường','Meo! Tìm được hết rồi. Bắp trừ giỏi ghê!','sub6','dino dino dino dino dino'),
    m('cun','Mất xương rồi!','Tìm xương cho Mimi cún','Gâu gâu! Mimi có nhiều xương mà rơi mất trong rừng. Bắp tính xem còn mấy khúc nhé!','Tính số xương còn lại','Gom xương ra đường','Gâu gâu! Xương đây rồi. Mimi thương Bắp nhất!','sub10','bone bone bone bone bone')]),
  eng('bap','toys-bap','herobase','Đồ chơi','Unit 17',[
    m('vang','Gọi siêu nhân!','Trang bị cho siêu nhân','Meo! Siêu nhân Hạt Tiêu chưa có món đồ nào. Bắp chọn đồ cho căn cứ nhé!','Tìm món đồ siêu nhân cần','Đặt đồ vào ống sáng','Meo! Căn cứ đầy đồ chơi rồi. Siêu nhân Bắp muôn năm!'),
    m('mimi','Mimi bay nè!','Đoàn xe siêu nhân','Meo! Siêu nhân Mimi cần xe để đi cứu bạn. Bắp gọi tên từng chiếc xe nhé!','Tìm xe cho siêu nhân','Đưa xe vào ống sáng','Meo! Đoàn xe sẵn sàng rồi. Đi cứu bạn thôi, Bắp ơi!')],'toys'),

  math('bap','clock-bap','castle','Xem giờ đúng','Toán 1',[
    m('mimi','Kẹt trên tháp!','Đồng hồ trên tháp','Meo! Cửa tháp chỉ mở khi mình đọc đúng giờ. Hiệp sĩ Bắp xem đồng hồ giúp Mimi nhé!','Xem đồng hồ','Bước lên cầu thang','Meo! Cửa tháp mở rồi. Cảm ơn hiệp sĩ Bắp!','clock1','clock crown shield clock star')]),
  eng('bap','family-bap','rose','Gia đình','Unit 11',[
    m('cun','Mimi vướng gai','Treo ảnh cả nhà','Gâu gâu! Cổng hoa này để treo ảnh gia đình đó. Bắp tìm ảnh cả nhà giúp Mimi nhé!','Tìm người trong ảnh','Treo ảnh lên cổng hoa','Gâu gâu! Cả nhà cười tươi quá. Có cả chị Gạo nữa nè, Bắp ơi!')],'family'),
  math('bap','tens-bap','jewel','Chục và đơn vị','Toán 1',[
    m('vang','Ngọc rơi rồi!','Xâu hạt thành chục','Meo! Hạt Tiêu làm rơi hạt ngọc khắp nhà. Bắp xâu 10 hạt thành một chuỗi rồi đếm nhé!','Đếm chục và đơn vị','Bày hạt lên kệ','Meo! Không thiếu hạt nào. Bắp đếm tới 20 luôn!','tens','pearl gem pearl ring pearl')]),
  eng('bap','jobs-bap','dress','Nghề nghiệp','Unit 12',[
    m('mimi','Mimi quấn chỉ!','Tiệm đồ hóa trang','Meo! Mimi muốn hóa trang mà không biết chọn nghề nào. Bắp chọn giúp Mimi nhé!','Tìm đồ hóa trang','Treo đồ lên móc','Meo! Bộ nào cũng ngầu. Lớn lên Bắp muốn làm nghề gì?')],'jobs'),
  math('bap','mix-bap','unicorn','Cộng và trừ','Toán 1',[
    m('cun','Xe trống rồi!','Chất quà lên xe kỳ lân','Gâu gâu! Kỳ lân chở quà mà cứ rơi hoài. Bắp cộng trừ xem còn mấy món nhé!','Cộng trừ số quà','Chất quà lên xe','Gâu gâu! Xe đầy quà rồi. Bắp cộng trừ đều giỏi!','mix10','star heart candy ball star')]),
  eng('bap','hobbies-bap','ball','Sở thích','Unit 5',[
    m('vang','Buồn quá, meo!','Tiết mục cho dạ hội','Meo! Dạ hội im re, chưa ai biểu diễn hết. Bắp chọn tiết mục cho vui nhé!','Tìm tiết mục','Thắp nến cho dạ hội','Meo! Dạ hội vui quá trời. Bắp quậy vui nhất nhà!')],'hobbies')
];
export const TOPICS=[...GAO,...BAP];

// Thứ tự là thứ tự trên đường đi, đi hết bản đồ này thì qua bản đồ sau.
const at=(id,name)=>({id,name,look:id,topic:Object.fromEntries(Object.keys(KIDS).map(k=>[k,TOPICS.find(t=>t.kid===k&&t.scene===id).id]))});
export const MAPS=[
  {id:'lang',name:'Làng mình',places:[
    at('home','Nhà mình'),
    at('clinic','Bệnh viện'),
    at('kitchen','Nhà bà Ngoại'),
    {id:'garden',name:'Nhà bà Nội',look:'garden',topic:'review'},
    at('toys','Khu vui chơi'),
    at('forest','Nhà chú Khánh\ndì Kim'),
    at('school','Trường học'),
    at('tea','Nhà bà Dì'),
    at('stage','Sân khấu'),
    at('newhouse','Nhà mới')]},
  {id:'dino',name:'Đảo khủng long',places:[
    at('nest','Tổ trứng'),
    at('volcano','Núi lửa'),
    at('falls','Thác nước'),
    at('cave','Hang kho báu'),
    at('fern','Rừng dương xỉ'),
    at('herobase','Căn cứ\nsiêu nhân')]},
  {id:'castle',name:'Vương quốc công chúa',places:[
    at('castle','Lâu đài'),
    at('rose','Vườn hồng'),
    at('jewel','Tiệm trang sức'),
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
