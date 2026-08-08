// Dữ liệu mẫu ban đầu cho Website Cùng Em Học Tin

export const initialClasses = [
  { id: 'class-3a', name: 'Lớp 3A', grade: 3, studentCount: 5, schoolYear: '2025-2026' },
  { id: 'class-3b', name: 'Lớp 3B', grade: 3, studentCount: 4, schoolYear: '2025-2026' },
  { id: 'class-4a', name: 'Lớp 4A', grade: 4, studentCount: 4, schoolYear: '2025-2026' },
];

export const initialStudents = [
  { id: 'stu-101', fullName: 'Nguyễn Văn An', classId: 'class-3a', className: 'Lớp 3A', totalScore: 350, avatar: '👦', badges: ['🥇 Thần Đồng Gõ Phím', '🐝 Bậc Thầy Luyện Chuột'] },
  { id: 'stu-102', fullName: 'Trần Thị Bảo Ngọc', classId: 'class-3a', className: 'Lớp 3A', totalScore: 310, avatar: '👧', badges: ['⭐ Rồng Con Thông Thái'] },
  { id: 'stu-103', fullName: 'Lê Hoàng Nam', classId: 'class-3b', className: 'Lớp 3B', totalScore: 290, avatar: '👦', badges: ['⚙️ KTS Phần Cứng'] },
  { id: 'stu-104', fullName: 'Phạm Phương Anh', classId: 'class-3a', className: 'Lớp 3A', totalScore: 260, avatar: '👧', badges: ['🐝 Bậc Thầy Luyện Chuột'] },
  { id: 'stu-105', fullName: 'Vũ Đức Minh', classId: 'class-4a', className: 'Lớp 4A', totalScore: 240, avatar: '👦', badges: ['🥇 Thần Đồng Gõ Phím'] },
  { id: 'stu-106', fullName: 'Đặng Mai Chi', classId: 'class-3b', className: 'Lớp 3B', totalScore: 220, avatar: '👧', badges: ['⭐ Rồng Con Thông Thái'] },
  { id: 'stu-107', fullName: 'Bùi Tuấn Anh', classId: 'class-4a', className: 'Lớp 4A', totalScore: 190, avatar: '👦', badges: [] },
  { id: 'stu-108', fullName: 'Đỗ Hà Phương', classId: 'class-3b', className: 'Lớp 3B', totalScore: 170, avatar: '👧', badges: [] }
];

export const initialQuestions = [
  {
    id: 'q-1',
    topic: 'Máy tính em làm quen',
    questionText: 'Thiết bị nào của máy tính dùng để hiển thị hình ảnh, chữ viết và kết quả công việc?',
    options: ['Màn hình', 'Bàn phím', 'Con chuột', 'Thùng máy (CPU)'],
    correctOption: 0,
    difficulty: 'easy'
  },
  {
    id: 'q-2',
    topic: 'Bàn phím & Chuột',
    questionText: 'Để chọn một biểu tượng trên màn hình máy tính, em thực hiện thao tác nào với chuột?',
    options: ['Nhấp đúp chuột', 'Nhấp chuột trái 1 lần', 'Nhấp chuột phải', 'Kéo thả chuột'],
    correctOption: 1,
    difficulty: 'easy'
  },
  {
    id: 'q-3',
    topic: 'Bàn phím & Chuột',
    questionText: 'Hai phím nào trên bàn phím có gai giúp em đặt hai ngón trỏ đúng vị trí xuất phát?',
    options: ['Phím A và phím L', 'Phím F và phím J', 'Phím G và phím H', 'Phím Space và phím Enter'],
    correctOption: 1,
    difficulty: 'medium'
  },
  {
    id: 'q-4',
    topic: 'Máy tính em làm quen',
    questionText: 'Bộ phận nào được coi là "nội tạng" hay "bộ não" điều khiển mọi hoạt động của máy tính?',
    options: ['Bàn phím', 'Chuột', 'Màn hình', 'Thùng máy chứa bộ vi xử lý (CPU)'],
    correctOption: 3,
    difficulty: 'easy'
  },
  {
    id: 'q-5',
    topic: 'Internet an toàn',
    questionText: 'Khi lên mạng Internet, em NÊN làm điều nào sau đây để giữ an toàn?',
    options: [
      'Chia sẻ mật khẩu cá nhân cho bạn bè',
      'Không tiết lộ tên thật, địa chỉ nhà hay số điện thoại cho người lạ',
      'Tải các tệp lạ bất kỳ khi xem quảng cáo',
      'Kết bạn với tất cả người lạ trên mạng'
    ],
    correctOption: 1,
    difficulty: 'medium'
  },
  {
    id: 'q-6',
    topic: 'Thuật toán & Lập trình',
    questionText: 'Thuật toán (Algorithm) trong Tin học có nghĩa là gì?',
    options: [
      'Một bài hát vui nhộn',
      'Dãy các bước hướng dẫn cụ thể theo thứ tự để hoàn thành công việc',
      'Một loại trò chơi máy tính',
      'Một thiết bị phần cứng'
    ],
    correctOption: 1,
    difficulty: 'hard'
  }
];

export const initialLessons = [
  {
    id: 'lesson-1',
    title: 'Bài 1: Khám Phá Máy Tính Kì Diệu',
    description: 'Tìm hiểu 4 bộ phận chính của máy tính để bàn và cách bật/tắt máy an toàn.',
    icon: '🖥️',
    color: 'from-blue-500 to-indigo-600',
    slides: [
      {
        title: 'Chào mừng các em đến với thế giới Tin học!',
        content: 'Máy tính là người bạn thông minh giúp em học tập, vẽ tranh, nghe nhạc và khám phá tri thức thế giới.',
        imageIcon: '🌟'
      },
      {
        title: '4 Bộ phận cơ bản của máy tính',
        content: '1. Màn hình (Xem kết quả) \n2. Thùng máy (Bộ não xử lý) \n3. Bàn phím (Gõ chữ, số) \n4. Chuột (Điều khiển con trỏ).',
        imageIcon: '💻'
      },
      {
        title: 'Tư thế ngồi học chuẩn',
        content: 'Lưng thẳng, mắt cách màn hình từ 50-80cm, chân đặt thoải mái trên sàn nhà để bảo vệ mắt và cột sống.',
        imageIcon: '🧘'
      }
    ],
    gameType: 'hardware' // Thợ xây phần cứng
  },
  {
    id: 'lesson-2',
    title: 'Bài 2: Làm Quên Với Chuột Máy Tính',
    description: 'Thực hành các thao tác di chuyển, nhấp chuột, nhấp đúp và kéo thả đối tượng.',
    icon: '🖱️',
    color: 'from-amber-500 to-orange-600',
    slides: [
      {
        title: 'Cách cầm chuột đúng cách',
        content: 'Đặt bàn tay thả lỏng lên chuột, ngón trỏ đặt ở phím chuột trái, ngón giữa đặt ở phím chuột phải.',
        imageIcon: '🖐️'
      },
      {
        title: '5 Thao tác chuột cơ bản',
        content: '• Di chuyển chuột \n• Nhấp chuột trái \n• Nhấp chuột phải \n• Nhấp đúp chuột \n• Kéo thả chuột.',
        imageIcon: '🐝'
      }
    ],
    gameType: 'mouse' // Ong vàng luyện chuột
  },
  {
    id: 'lesson-3',
    title: 'Bài 3: Gõ Phím Nhanh Như Chớp',
    description: 'Luyện tập đặt ngón tay đúng vị trí trên hàng phím cơ sở và phản xạ gõ bàn phím.',
    icon: '⌨️',
    color: 'from-emerald-500 to-teal-600',
    slides: [
      {
        title: 'Hàng phím cơ sở (Home Row)',
        content: 'Vị trí xuất phát của 10 ngón tay: A S D F (tay trái) và J K L ; (tay phải). Nhớ 2 phím có gai F và J nhé!',
        imageIcon: '⌨️'
      },
      {
        title: 'Bí kíp gõ phím nhanh',
        content: 'Không nhìn bàn phím khi gõ, dùng ngón cái gõ phím Space (Phím cách dài nhất).',
        imageIcon: '⚡'
      }
    ],
    gameType: 'typing' // Bong bóng gõ phím
  },
  {
    id: 'lesson-4',
    title: 'Bài 4: Thử Thách Đố Vui Tin Học',
    description: 'Tổng hợp câu hỏi trắc nghiệm kiểm tra kiến thức và thi đua tích điểm huy hiệu.',
    icon: '🏆',
    color: 'from-purple-500 to-pink-600',
    slides: [
      {
        title: 'Ôn tập kiến thức đã học',
        content: 'Cùng tham gia thử thách trắc nghiệm với Rồng Con để chinh phục các huy hiệu danh giá nhất!',
        imageIcon: '🐲'
      }
    ],
    gameType: 'quiz' // Rồng con đố vui
  }
];
