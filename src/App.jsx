import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import kidPhoto from './assets/img/kid.png';
import nowPhoto from './assets/img/now.png';
import nowPhoto2 from './assets/img/now2.png';
import hoa1 from './assets/img/hoa1.png';
import hoa2 from './assets/img/hoa2.png';
import hoa3 from './assets/img/hoa3.png';
import myle1 from './assets/img/myle1.png';
import nuc1 from './assets/img/nuc1.png';
import nuc2 from './assets/img/nuc2.png';
import nuc3 from './assets/img/nuc3.png';
import nuc4 from './assets/img/nuc4.png';
import mem5 from './assets/img/mem5.png';
import nuc5 from './assets/img/nuc5.png';
import cake from './assets/img/cake.png';
import nuc6 from './assets/img/nuc6.png';
import nuc7 from './assets/img/nuc7.png';
import jack from './assets/img/jack.png';


import we from './assets/img/we.png';





import {
  Music,
  Volume2,
  VolumeX,
  Send,
  Sparkles,
  Heart,
  Settings,
  X,
  Check,
  Image as ImageIcon,
  Gift,
  Calendar,
  MapPin,
  RotateCcw,
  Play,
  Pause,
  ChevronDown,
  ArrowUp,
  List,
  MailOpen,
  MessageCircle
} from 'lucide-react';

/**
 * ============================================================================
 * CẤU HÌNH DỮ LIỆU MẶC ĐỊNH (BẠN CÓ THỂ THAY LINK ẢNH CỨNG TẠI ĐÂY KHI DEPLOY)
 * ============================================================================
 */
const DEFAULT_PHOTOS = {
  sec1_now: nowPhoto,   // Ảnh Mỹ Lệ hiện tại (sticker nón sinh nhật)
  sec1_now2: nowPhoto2 ,        // Ảnh Mỹ Lệ hiện tại thứ hai
  sec1_kid: kidPhoto,  // Ảnh Mỹ Lệ hồi nhỏ (sticker đen trắng)
  sec2_polaroid1: hoa1,  // Ảnh Polaroid 1 sổ lò xo (hộp quà / khoảnh khắc)
  sec2_polaroid2: hoa2,  // Ảnh Polaroid 2 sổ lò xo (bánh kem & nến)
  sec2_sticker: hoa3,    // Ảnh sticker chân dung góc dưới sổ lò xo
  sec3_center: myle1,     // Ảnh chân dung trung tâm Special Qualities
  sec4_mem1: nuc1,       // Ảnh kỷ niệm 1 (Favorite Memories)
  sec4_mem2: nuc2,       // Ảnh kỷ niệm 2
  sec4_mem3: nuc3,       // Ảnh kỷ niệm 3
  sec4_mem4: nuc4,       // Ảnh kỷ niệm 4
  sec5_mem5: mem5,       // Ảnh kỷ niệm 4

  sec5_portrait: nuc5,   // Ảnh Mỹ Lệ ở trang sách Birthday Wishes
  sec6_trad1: cake,      // Ảnh bánh sinh nhật trang Fun Traditions
  sec6_trad2: nuc6,      // Ảnh giày cao gót / outfit tiệc
  sec8_ahead: we,      // Ảnh chân dung đen trắng Looking Ahead
  sec9_party: nuc7,      // Ảnh bàn tiệc Celebration
  sec11_kidLeft: '',   // Ảnh hồi nhỏ bên trái Thank You
  sec11_kidRight: '',  // Ảnh hồi nhỏ bên phải Thank You
  jack_img : jack, // Ảnh Jack
};

const SOUND_TRACKS = Object.entries(
  import.meta.glob('./assets/sound/*.{mp3,wav,ogg,m4a,aac,flac}', {
    eager: true,
    query: '?url',
    import: 'default'
  })
)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([path, src]) => {
    const fileName = path.split('/').pop();
    return {
      src,
      name: fileName.replace(/\.[^/.]+$/, ''),
      startSeconds: path.includes("Dangrangto - 'thế giới của anh'") ? 45 : 0
    };
  });
const DEFAULT_TRACK = SOUND_TRACKS.find((track) => track.startSeconds > 0) || SOUND_TRACKS[0];

const sendWishEmail = async (wish) => {
  const endpoint = import.meta.env.VITE_WISH_API_URL;
  if (!endpoint) {
    throw new Error('Dịch vụ gửi email chưa được cấu hình.');
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(wish)
  });
  if (!response.ok) {
    throw new Error('Dịch vụ gửi email đang gặp sự cố.');
  }

  const result = await response.json();
  if (!result.ok) {
    if (result.error === 'rate_limited') {
      throw new Error('Bạn gửi quá nhanh, vui lòng đợi một chút rồi thử lại.');
    }
    throw new Error('Chưa gửi được lời chúc. Vui lòng thử lại sau.');
  }
};

const DEFAULT_TEXTS = {
  name: 'MỸ LỆ',
  ageLabel: 'Mỹ Lệ hiện tại nè',
  kidLabel: 'Mỹ Lệ lúc nhỏ nè',
  sec1Sub:
    'Chúc em một tuối mới rực rỡ ngập tràn hạnh phúc, thành công, tiếng cười và có thêm thật nhiều những ký ức không thể nào quên. Hôm nay là ngày đặc biệt với em, chúc em sang tuổi mới có một hành trình thật rực rỡ phía trước nha !!!',
  sec2Desc:
    'Hôm nay chúng ta cùng chúc mừng một cô bé tuyệt vời luôn mang đến năng lượng tích cực, sự ấm áp và niềm vui cho tất cả mọi người xung quanh. Sự hiện diện của em làm mọi khoảnh khắc trở nên tươi sáng hơn, và nụ cười của em có thể thắp sáng cả căn phòng.',
  qualitiesLeft: [
    'Tài năng, khéo léo & tinh tế, gì cũng đủ cả',
    'Luôn lan tỏa tích cực, gơn hài hước',
    'Chăm chỉ & quyết tâm, không bỏ cuộc ( hên xui :>)'
  ],
  qualitiesRight: [
    'Bộ trưởng bộ ngoại giao',
    'Hoa hậu thân thiện 2026',
    'Nhà chán tạo nội dung'
  ],
  memories: [
    { date: '16.02', caption: 'Tết Nguyên Đán 2026' },
    { date: '14.05', caption: 'Photo Booth - 500 days' },
    { date: '29.06', caption: 'Đi biển nè ' },
    { date: '29.11', caption: 'Ảnh Noel sớm' }
  ],
  memNote1:
    'Từ những chuyến đi đầy tiếng cười đến những phút giây bình yên bên người mọi người xung quanh, mỗi kỷ niệm trải qua đều góp phần viết nên câu chuyện thanh xuân, viết nên 1 năm 2026 của em.',
  memNote2:
    'Sinh nhật là dịp tổng kết để nhìn lại những khoảnh khắc diệu kỳ đã qua.',
  wishesBook: [
    {
      text: '“Chúc mừng sinh nhật em! Chúc em một tuổi mới ngập tràn hạnh phúc, rực rỡ thành công nhiều tiền và thật nhiều hành trình để bước đi nha.”',
      from: 'Thanh Phát'
    },
    {
      text: '“Cảm ơn em vì đã luôn là một người bạn gái tuyệt vời. Cảm ơn em vì đã luôn ở bên anh và làm anh cảm thấy được yêu thương.”',
      from: 'nắc ❤️'
    },
    {
      text: '“meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow ! ”',
      from: 'tôm + cá 🐈'
    }
  ],
  traditionsDesc:
    'Sinh nhật được đón chào theo thật nhiều cách đáng yêu trên khắp thế giới. Khoảnh khắc ý nghĩa nhất chính là quây quần bên chiếc bánh kem lung linh ánh nến, nhắm mắt ước một điều ước thật đẹp và cùng hát vang khúc ca Chúc Mừng Sinh Nhật trong tiếng cười rộn rã.',
  wishlist: [
    { title: 'Đồ xinh', icon: '🧸' },
    { title: 'Núc xinh', icon: '🌸' },
    { title: 'Skincare & mỹ phẩm', icon: '💄' },
    { title: 'Máy ảnh vintage', icon: '📷' }
  ],
  lookingAheadDesc:
    'Một tuổi mới mở ra những mục tiêu mới, trải nghiệm mới và cơ hội rực rỡ. Chúc em bước sang tuổi mới với thật nhiều khoảnh khắc bùng nổ, trưởng thành rạng rỡ và đạt được mọi ước mơ khiến em tự hào, còn nhiều điều chưa thực hiện được hay còn dang dở thì hãy cứ từ từ, không vội vã, mọi thứ sẽ đến đúng thời điểm của nó.Everything will be okay.',
  celebrationLocation: 'Số 6 Minh Phụng, Đông Hưng Thuận, TPHCM',
  celebrationTime: '00:00 • Thứ Hai Tuần Này',
  celebrationDesc:
    'Hôm nay là ngày để ăn mừng, mỉm cười và tận hưởng từng khoảnh khắc. Hãy ở bên những người em thương yêu bạn và biến sinh nhật này thành một kỷ niệm mãi khắc ghi!',
  thankYouDesc:
    'Cảm ơn mọi người đã trở thành một phần trong ngày sinh nhật đặc biệt này của Mỹ Lệ. Hãy cùng nhau tạo nên những ký ức thật đẹp nhé! Chúc tất cả mọi người luôn bình an và hạnh phúc!'
};

const INITIAL_GUESTBOOK = [
  {
    id: 'gb-1',
    name: 'Trương Nguyễn Thanh Phúc - Phúc Long Xuyên',
    message:
      `Chúc mừng sinh nhật chị Mỹ Lệ. 
Chúc tuổi 23 lộc nở đầy nhà, gia đạo an vui ấm no hạnh phúc. 
Chúc chị mạnh khoẻ gia đình sung túc, tấn tài tấn lộc sự nghiệp thành công. 
Chúc chị trẻ lâu đẹp như thiên lý, vạn sự như ý, hạnh phúc bền lâu.

Happy birthday Ms. Le

عيد ميلاد سعيد يا سيدة لي

Feliz aniversário, Sra. Le

Alles Gute zum Geburtstag, Frau Le

Buon compleanno signora Le

С днем рождения, мисс Ле

レさん、お誕生日おめでとうございます

Joyeux anniversaire Mme Le

Feliz cumpleaños, Sra. Le

레 씨, 생일 축하합니다.

生日快乐，Le女士

สุขสันต์วันเกิด คุณลี

រីករាយថ្ងៃកំណើត លេ!`,
    photo: '',
    likes: 12,
    liked: false,
    createdAt: 'Hôm nay'
  },
  {
    id: 'gb-2',
    name: 'Tuyết Trinh',
    message:
      'Chúc Mỹ Lệ tuổi mới luôn gặp những điều dịu dàng và tốt đẹp nhất. Mong rằng mỗi ngày đều có thật nhiều niềm vui, luôn giữ được nụ cười trên môi, làm gì cũng thuận lợi và những điều mong ước sẽ sớm thành hiện thực. Tuổi mới thật rực rỡ và đáng nhớ nhé! 💗🌷✨',
    photo: '',
    likes: 18,
    liked: true,
    createdAt: 'Hôm nay'
  },
  {
    id: 'gb-3',
    name: 'người lạ thoáng qua trên Thread',
    message:
      'Tuổi mới chúc em gái luôn giữ mãi sự ấm áp, lạc quan và gặp thật nhiều điều may mắn trên chặng đường sắp tới nhé!',
    photo: '',
    likes: 9,
    liked: false,
    createdAt: 'Hôm nay'
  },
  {
    id: 'gb-4',
    name: 'jack Thái Nguyên',
    message:
      'chúc em sinh nhật vui vẻ, tuổi mới gặp nhiều may mắn, hạnh phúc và thành công trong cuộc sống',
    photo: '',
    likes: 9,
    liked: false,
    createdAt: 'Hôm nay'
  },
   {
    id: 'gb-5',
    name: 'PHIẾN LÒ TÔN',
    message:
      'chúc cưng snvv nha :>>',
    photo: '',
    likes: 9,
    liked: false,
    createdAt: 'Hôm nay'
  },
  {
    id: 'gb-6',
    name: 'Huy Nguyễn',
    message:
      'chúc bạn tui sinh nhật vui vẻ,bạn là một người đáng tin và cảm ơn đã giúp tui vượt qua trong những khoảng thời gian khó khăn. Chúc bạn bình an, khỏe mạnh, thành cônng và hạnh phúc',
    photo: '',
    likes: 9,
    liked: false,
    createdAt: 'Hôm nay'
  },
  {
    id: 'gb-7',
    name: 'Bảo Dương',
    message:
    'Chúc mỹ lệ và phát răng long đầu bạc, Phát gặp mỹ lệ đúng là phúc 3 đời, Chúc mỹ lệ qua tuổi mới đừng ăn híp phát của tớ nữa',
    photo: '',
    likes: 9,
    liked: false,
    createdAt: 'Hôm nay'
  },
  {
    id: 'gb-8',
    name: 'Dương Thương',
    message:
    'Anh chúc Lệ tuổi mới với nhiều niềm vui, thuận lợi trong công việc, luôn vui tươi và hạnh phúc với ước mơ của mình !!!🥰',
    photo: '',
    likes: 2,
    liked: false,
    createdAt: 'Hôm nay'
  },{
    id: 'gb-9',
    name: 'Tiến Hưng',
    message:
    'Chúc mừng sinh nhật Mỹ Lệ. Chúc bạn tuổi mới thật nhiều sức khỏe, niềm vui và luôn gặp nhiều may mắn trong công việc và cuộc sống. Chúc cho bạn và người yêu bạn luôn vui vẻ và hạnh phúc bên nhau. Khi cưới nhớ gửi thiệp bạn nhé🎉🎉🎉',
    photo: '',
    likes: 5,
    liked: false,
    createdAt: 'Hôm nay'
  },
  {
    id: 'gb-10',
    name: 'người lạ thoáng qua trên Thread',
    message:
    'k bk bạn là ai nhưng chúc bạn sinh nhật vv :>>',
    photo: '',
    likes: 2,
    liked: false,
    createdAt: 'Hôm nay'
  },
];

const SECTIONS_NAV = [
  { id: 'sec-1', label: '1. Mở đầu' },
  { id: 'sec-2', label: '2. Ngôi sao' },
  { id: 'sec-3', label: '3. Tính cách' },
  { id: 'sec-4', label: '4. Kỷ niệm' },
  { id: 'sec-5', label: '5. Lời chúc' },
  { id: 'sec-6', label: '6. Nghi thức' },
  { id: 'sec-7', label: '7. Wishlist' },
  { id: 'sec-8', label: '8. Tương lai' },
  { id: 'sec-9', label: '9. Tiệc mừng' },
  { id: 'sec-10', label: '10. Gửi lời chúc' },
  { id: 'sec-11', label: '11. Thank You' }
];

/**
 * ============================================================================
 * TIỆN ÍCH NÉN ẢNH TỰ ĐỘNG (ĐỂ LƯU TRỮ LOCALSTORAGE MƯỢT MÀ TRÊN MOBILE)
 * ============================================================================
 */
function compressImageFile(file, maxDimension = 900, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * ============================================================================
 * BỘ PHÁT NHẠC WEB AUDIO API (GIAI ĐIỆU HAPPY BIRTHDAY HỘP NHẠC DỊU DÀNG)
 * ============================================================================
 */
class MusicBoxEngine {
  constructor() {
    this.ctx = null;
    this.gainMaster = null;
    this.isPlaying = false;
    this.timer = null;
    this.noteIndex = 0;
    this.volume = 0.7;
    this.melody = [
      { f: 261.63, d: 350 }, { f: 261.63, d: 200 }, { f: 293.66, d: 550 }, { f: 261.63, d: 550 }, { f: 349.23, d: 550 }, { f: 329.63, d: 1000 },
      { f: 261.63, d: 350 }, { f: 261.63, d: 200 }, { f: 293.66, d: 550 }, { f: 261.63, d: 550 }, { f: 392.00, d: 550 }, { f: 349.23, d: 1000 },
      { f: 261.63, d: 350 }, { f: 261.63, d: 200 }, { f: 523.25, d: 550 }, { f: 440.00, d: 550 }, { f: 349.23, d: 550 }, { f: 329.63, d: 550 }, { f: 293.66, d: 900 },
      { f: 466.16, d: 350 }, { f: 466.16, d: 200 }, { f: 440.00, d: 550 }, { f: 349.23, d: 550 }, { f: 392.00, d: 550 }, { f: 349.23, d: 1100 }
    ];
  }

  setVolume(val) {
    this.volume = val;
  }

  start() {
    if (this.isPlaying) return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.isPlaying = true;
    this.playNext();
  }

  playNext() {
    if (!this.isPlaying) return;
    const note = this.melody[this.noteIndex % this.melody.length];
    this.triggerBellNote(note.f, note.d / 1000);
    this.noteIndex++;
    this.timer = setTimeout(() => {
      this.playNext();
    }, note.d + 60);
  }

  triggerBellNote(freq, duration) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const peak = Math.max(0.001, 0.14 * this.volume);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration + 0.45);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.03 * this.volume, now);

    osc.connect(gain);
    osc2.connect(subGain);
    subGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.5);
    osc2.stop(now + duration + 0.5);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}

/**
 * ============================================================================
 * CÁC THÀNH PHẦN ĐỒ HỌA SCRAPBOOK & STICKER SVG
 * ============================================================================
 */
const PartyHatSVG = ({ className = '', variant = 'striped' }) => (
  <svg viewBox="0 0 80 100" className={className} fill="none">
    <circle cx="40" cy="12" r="8" fill="#9A4362" />
    {variant === 'flower' && (
      <g fill="#E89CB4">
        <circle cx="32" cy="10" r="4" />
        <circle cx="48" cy="10" r="4" />
        <circle cx="35" cy="18" r="4" />
        <circle cx="45" cy="18" r="4" />
      </g>
    )}
    <polygon points="40,16 12,92 68,92" fill="#FBE3E8" stroke="#E5B7C5" strokeWidth="1.5" />
    <path d="M33 34 L47 34" stroke="#9A4362" strokeWidth="3" strokeLinecap="round" />
    <path d="M27 50 L53 50" stroke="#D17A96" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M21 66 L59 66" stroke="#9A4362" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M16 82 L64 82" stroke="#D17A96" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const DoodleCakeSVG = ({ className = '', candlesBlownOut = false, animateCandles = false }) => (
  <svg viewBox="0 0 120 110" className={className} fill="none" stroke="#9A4362" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="36" y="24" width="6" height="20" rx="2" />
    <rect x="57" y="20" width="6" height="24" rx="2" />
    <rect x="78" y="24" width="6" height="20" rx="2" />
    {candlesBlownOut ? (
      <g className="animate-candle-smoke" stroke="#D17A96" strokeWidth="2">
        <path d="M39 20 C33 15, 45 12, 39 7" />
        <path d="M60 18 C54 13, 66 10, 60 5" />
        <path d="M81 20 C75 15, 87 12, 81 7" />
      </g>
    ) : (
      <g className={animateCandles ? 'animate-candle-flame' : ''}>
        <path d="M39 12 C36 17, 42 17, 39 12 Z" fill="#9A4362" />
        <path d="M60 8 C57 13, 63 13, 60 8 Z" fill="#9A4362" />
        <path d="M81 12 C78 17, 84 17, 81 12 Z" fill="#9A4362" />
      </g>
    )}
    <path d="M26 44 H94 V64 H26 Z" />
    <path d="M26 52 Q34 58 42 52 T58 52 T74 52 T94 52" />
    <path d="M16 64 H104 V90 H16 Z" />
    <path d="M16 74 Q26 82 36 74 T56 74 T76 74 T96 74 T104 74" />
    <path d="M8 92 Q60 98 112 92" strokeWidth="3.5" />
  </svg>
);

const HeroBirthdayCake = () => (
  <svg
    viewBox="0 0 200 200"
    className="h-full w-full overflow-visible drop-shadow-[0_8px_10px_rgba(122,45,73,0.2)]"
    role="img"
    aria-label="Bánh kem sinh nhật với một ngọn nến đang cháy"
  >
    <defs>
      <linearGradient id="hero-cake-frosting" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF9F2" />
        <stop offset="100%" stopColor="#F4D6DC" />
      </linearGradient>
      <linearGradient id="hero-cake-side" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F4A8BC" />
        <stop offset="100%" stopColor="#D87596" />
      </linearGradient>
      <linearGradient id="hero-cake-candle" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#F2B2C5" />
        <stop offset="50%" stopColor="#FFF6E9" />
        <stop offset="100%" stopColor="#E998AF" />
      </linearGradient>
    </defs>

    <g className="hero-cake-sparkle">
      <path d="M37 78v12m-6-6h12" stroke="#E4A84F" strokeWidth="3" strokeLinecap="round" />
    </g>
    <g className="hero-cake-sparkle hero-cake-sparkle-delay">
      <path d="M157 92v10m-5-5h10" stroke="#D17A96" strokeWidth="2.5" strokeLinecap="round" />
    </g>
    <circle className="hero-cake-sparkle hero-cake-sparkle-delay-long" cx="47" cy="111" r="3" fill="#E4A84F" />
    <circle className="hero-cake-sparkle hero-cake-sparkle-delay" cx="151" cy="68" r="2.5" fill="#E4A84F" />

    <ellipse cx="100" cy="174" rx="70" ry="10" fill="#FFF9F5" stroke="#D99BAD" strokeWidth="3" />
    <path d="M43 130h114v31c0 8-7 14-15 14H58c-8 0-15-6-15-14z" fill="url(#hero-cake-side)" stroke="#9A4362" strokeWidth="3" />
    <ellipse cx="100" cy="130" rx="57" ry="15" fill="url(#hero-cake-frosting)" stroke="#9A4362" strokeWidth="3" />
    <path d="M43 134c8 2 11 11 19 11 9 0 10-10 19-10s10 10 19 10 11-10 20-10 10 10 20 10 11-9 17-11" fill="none" stroke="#FFF9F2" strokeWidth="7" strokeLinecap="round" />
    <circle cx="68" cy="155" r="4" fill="#FFF0CF" />
    <circle cx="100" cy="160" r="4" fill="#FFF0CF" />
    <circle cx="132" cy="155" r="4" fill="#FFF0CF" />

    <path d="M67 98h66v29c0 7-6 12-13 12H80c-7 0-13-5-13-12z" fill="url(#hero-cake-side)" stroke="#9A4362" strokeWidth="3" />
    <ellipse cx="100" cy="98" rx="33" ry="11" fill="url(#hero-cake-frosting)" stroke="#9A4362" strokeWidth="3" />
    <path d="M67 101c6 2 8 8 13 8s7-7 13-7 7 7 13 7 7-7 13-7 8 6 14 7" fill="none" stroke="#FFF9F2" strokeWidth="6" strokeLinecap="round" />
    <circle cx="84" cy="122" r="3" fill="#FFF0CF" />
    <circle cx="116" cy="122" r="3" fill="#FFF0CF" />

    <rect x="91" y="46" width="18" height="51" rx="5" fill="url(#hero-cake-candle)" stroke="#9A4362" strokeWidth="2.5" />
    <path d="M92 59h16M92 71h16M92 83h16" stroke="#D87596" strokeWidth="3" opacity=".8" />
    <path d="M100 48V40" stroke="#6E3A35" strokeWidth="2.5" strokeLinecap="round" />
    <g className="hero-cake-flame">
      <path d="M100 38c-12-10-4-22 2-29 1 8 12 12 8 23-2 5-6 7-10 6z" fill="#FFB648" stroke="#E28B36" strokeWidth="2" />
      <path d="M102 34c-5-5-2-10 1-14 1 5 5 7 3 12-1 2-2 3-4 2z" fill="#FFF2AE" />
    </g>
    <path d="M85 94c4-5 8-5 12 0m7 0c4-5 8-5 12 0" fill="none" stroke="#D87596" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const DoodleConfettiHornSVG = ({ className = '' }) => (
  <svg viewBox="0 0 110 100" className={className} fill="none" stroke="#9A4362" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="15,82 42,46 58,64" />
    <line x1="28" y1="65" x2="46" y2="71" />
    <line x1="35" y1="56" x2="52" y2="62" />
    <path d="M52 42 Q66 25 82 32" />
    <path d="M62 52 Q82 44 96 56" />
    <path d="M58 65 Q76 68 88 80" />
    <polygon points="72,18 76,24 68,24" />
    <circle cx="90" cy="24" r="3" />
    <rect x="92" y="40" width="6" height="6" transform="rotate(20 92 40)" />
    <circle cx="70" cy="76" r="2.5" />
  </svg>
);

const HandArrowSVG = ({ className = '', flip = false }) => (
  <svg
    viewBox="0 0 70 40"
    className={`${className} ${flip ? 'scale-x-[-1]' : ''}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 12 Q28 32 60 24" />
    <path d="M52 17 L62 24 L53 31" />
  </svg>
);

const BinderClipSVG = ({ className = '' }) => (
  <svg viewBox="0 0 50 56" className={className} fill="none">
    <path d="M18 28 L14 10 C13 4 21 2 25 7 C29 2 37 4 36 10 L32 28" stroke="#7A6A72" strokeWidth="2.2" />
    <path d="M21 28 L18 12 C17 7 23 5 25 9 C27 5 33 7 32 12 L29 28" stroke="#A6959E" strokeWidth="1.6" />
    <rect x="8" y="26" width="34" height="22" rx="3" fill="#C46A8A" stroke="#8C3B58" strokeWidth="1.5" />
    <rect x="8" y="43" width="34" height="5" rx="2" fill="#A14767" />
  </svg>
);

const PushPinSVG = ({ className = '' }) => (
  <svg viewBox="0 0 36 40" className={className} fill="none">
    <line x1="18" y1="24" x2="18" y2="38" stroke="#8E7F85" strokeWidth="2.5" strokeLinecap="round" />
    <ellipse cx="18" cy="22" rx="11" ry="5" fill="#E9B8C7" stroke="#C98DA0" strokeWidth="1.2" />
    <rect x="13" y="10" width="10" height="12" rx="2" fill="#F2CBD7" />
    <ellipse cx="18" cy="9" rx="9" ry="4.5" fill="#F9DCE5" stroke="#D498AB" strokeWidth="1.2" />
  </svg>
);

const RippedDivider = ({ topColor = '#F7DCE4', bottomColor = '#FAF6F0', flip = false }) => (
  <div className="relative w-full overflow-hidden leading-none select-none" style={{ backgroundColor: topColor }}>
    <svg
      viewBox="0 0 600 28"
      preserveAspectRatio="none"
      className={`block h-6 w-full ${flip ? 'scale-x-[-1]' : ''}`}
    >
      <path
        d="M0,14 L32,8 L68,18 L110,6 L154,19 L196,9 L240,20 L285,7 L330,17 L375,8 L420,21 L465,10 L512,18 L556,7 L600,15 L600,28 L0,28 Z"
        fill={bottomColor}
      />
    </svg>
  </div>
);

/**
 * ============================================================================
 * HIỆU ỨNG XUẤT HIỆN KHI CUỘN DỌC (SCROLL REVEAL BLOCK)
 * ============================================================================
 */
const RevealBlock = ({ children, className = '', effect = 'up', delay = 0 }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let hiddenTransform = 'translate-y-6 opacity-0';
  if (effect === 'sticker') hiddenTransform = 'scale-90 translate-y-4 opacity-0';
  if (effect === 'left') hiddenTransform = '-translate-x-6 opacity-0';
  if (effect === 'right') hiddenTransform = 'translate-x-6 opacity-0';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : hiddenTransform
      } ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * ============================================================================
 * HIỆU ỨNG MỞ PHONG BÌ VÀ TẤM THIỆP
 * ============================================================================
 */
const EnvelopeIntroOverlay = ({ recipientName, onStartOpen, onComplete }) => {
  const [stage, setStage] = useState('closed');
  const timersRef = useRef([]);

  useEffect(() => {
    return () => timersRef.current.forEach((timer) => clearTimeout(timer));
  }, []);

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;

    onStartOpen?.();
    setStage('opening');
    timersRef.current = [
      window.setTimeout(() => setStage('rising'), 550),
      window.setTimeout(() => setStage('zooming'), 1750),
      window.setTimeout(() => onComplete?.(), 2850)
    ];
  };

  const isOpened = stage !== 'closed';
  const isRising = stage === 'rising' || stage === 'zooming';

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gingham-pastel px-4 py-6 select-none transition-all duration-1000 ease-in-out ${
        stage === 'zooming' ? 'pointer-events-none scale-110 opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, transparent 42%, rgba(122, 45, 73, 0.24) 100%)'
        }}
      />

      <div
        className={`relative z-20 mb-7 flex flex-col items-center text-center transition-all duration-700 ${
          isRising ? '-translate-y-6 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <h1
          lang="en"
          className="font-script text-4xl font-bold text-[#9A4362] drop-shadow-2xs sm:text-5xl"
        >
          Happy Birthday {recipientName}!
        </h1>
        <svg
          viewBox="0 0 260 32"
          className="mt-1 w-56 text-[#9A4362]/80 sm:w-64"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <path d="M10 18 Q55 26 88 15 C98 11 92 4 84 9 C76 14 86 24 115 18 C135 14 148 9 156 14 C162 18 152 23 148 18 C144 13 160 11 185 17 C210 23 232 16 250 14" />
        </svg>
      </div>

      <div
        onClick={handleOpenEnvelope}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            handleOpenEnvelope();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="Chạm vào phong bì để mở thiệp"
        style={{ perspective: '1200px' }}
        className={`group relative z-20 h-52 w-80 sm:h-60 sm:w-96 ${
          stage === 'closed' ? 'cursor-pointer' : 'cursor-default'
        }`}
      >
        <div className="absolute inset-0 rounded-md border-2 border-[#B86481] bg-[#EFE6D8] shadow-[0_18px_40px_rgba(122,45,73,0.28)]" />

        <div
          className={`absolute inset-x-4 top-3 bottom-3 rounded-lg border border-[#E5C5D0] bg-[#FFFDF9] p-4 shadow-xl transition-all duration-1000 ease-out sm:p-5 ${
            stage === 'closed' || stage === 'opening'
              ? 'z-10 translate-y-2 scale-95 opacity-95'
              : stage === 'rising'
              ? 'z-30 -translate-y-20 -rotate-2 scale-105 opacity-100 sm:-translate-y-24'
              : 'z-40 -translate-y-12 scale-[2.4] rotate-0 opacity-100'
          }`}
        >
          <p className="font-handwriting text-lg font-bold text-[#9A4362] sm:text-xl">
            Gửi {recipientName} thân mến,
          </p>
          <p className="font-handwriting mt-1.5 text-sm leading-relaxed text-[#6E2B43] sm:text-base">
            Chúc mừng sinh nhật cô gái rạng rỡ và tuyệt vời nhất! Hôm nay là ngày đặc biệt dành
            riêng cho bạn.
          </p>
          <p lang="en" className="font-handwriting mt-2 text-right text-sm font-bold text-[#9A4362] sm:text-base">
            Happy Birthday! 🎂✨
          </p>
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 top-2 z-20 flex justify-center"
          aria-hidden="true"
        >
          {[
            { left: '16%', delay: '0ms', color: '#E06D93', drift: '-translate-x-4' },
            { left: '44%', delay: '120ms', color: '#9A4362', drift: 'translate-x-1' },
            { left: '68%', delay: '60ms', color: '#D45680', drift: 'translate-x-5' },
            { left: '32%', delay: '200ms', color: '#F08CAE', drift: '-translate-x-2' }
          ].map((balloon, index) => (
            <div
              key={index}
              style={{ left: balloon.left, transitionDelay: balloon.delay }}
              className={`absolute transition-all duration-1000 ease-out ${
                isRising
                  ? `-translate-y-44 scale-100 opacity-100 sm:-translate-y-52 ${balloon.drift}`
                  : 'translate-y-6 scale-50 opacity-0'
              }`}
            >
              <svg viewBox="0 0 60 75" className="h-12 w-12 sm:h-14 sm:w-14" fill="none">
                <path
                  d="M30 48 C12 36 4 24 4 15 C4 8 10 3 17 3 C22 3 27 6 30 11 C33 6 38 3 43 3 C50 3 56 8 56 15 C56 24 48 36 30 48 Z"
                  fill={balloon.color}
                />
                <ellipse cx="16" cy="13" rx="3.5" ry="6" transform="rotate(-25 16 13)" fill="white" fillOpacity="0.45" />
                <polygon points="27,48 33,48 30,53" fill={balloon.color} />
                <path d="M30 53 Q25 62 32 72" stroke="#9A4362" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
          ))}
        </div>

        <div
          style={{ clipPath: 'polygon(0 0, 52% 52%, 0 100%)' }}
          className="pointer-events-none absolute inset-0 z-20 rounded-l-md border-l-2 border-[#B86481] bg-[#F7EFE2]"
        />
        <div
          style={{ clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)' }}
          className="pointer-events-none absolute inset-0 z-20 rounded-r-md border-r-2 border-[#B86481] bg-[#F3E9DA]"
        />
        <div
          style={{ clipPath: 'polygon(0 100%, 50% 46%, 100% 100%)' }}
          className="pointer-events-none absolute inset-0 z-20 rounded-b-md border-b-2 border-[#B86481] bg-[#FAF3E8]"
        />

        <svg
          viewBox="0 0 320 208"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 0 L160 108 L320 0" stroke="#B86481" strokeWidth="1.4" strokeOpacity="0.45" />
          <path d="M0 208 L160 96 L320 208" stroke="#B86481" strokeWidth="1.6" />
        </svg>

        <div
          style={{
            clipPath: 'polygon(0 0, 100% 0, 50% 56%)',
            transformOrigin: 'top center',
            transform: isOpened ? 'rotateX(180deg)' : 'rotateX(0deg)'
          }}
          className={`pointer-events-none absolute inset-0 rounded-t-md bg-gradient-to-b from-[#FDF8F0] to-[#F3E7D6] transition-transform duration-700 ease-in-out ${
            isOpened ? 'z-10' : 'z-30'
          }`}
        >
          <svg viewBox="0 0 320 208" preserveAspectRatio="none" className="h-full w-full" fill="none">
            <path d="M1 1 L319 1 L160 116 Z" stroke="#B86481" strokeWidth="2.2" />
          </svg>
        </div>

        <div
          className={`pointer-events-none absolute top-[48%] left-1/2 z-30 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
            isOpened ? 'scale-150 opacity-0' : 'scale-100 opacity-100 group-hover:scale-110'
          }`}
        >
          <div className="relative flex items-center justify-center">
            <span className="absolute h-14 w-14 animate-ping rounded-full bg-[#9A4362]/25" />
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#F7DCE4] bg-white/90 shadow-md">
              <Heart className="h-8 w-8 fill-[#9A4362] text-[#9A4362] drop-shadow-xs" />
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleOpenEnvelope}
        disabled={stage !== 'closed'}
        className={`relative z-20 mt-8 inline-flex items-center gap-2 rounded-full bg-[#9A4362] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#9A4362]/30 transition hover:bg-[#823450] active:scale-95 disabled:cursor-default ${
          isOpened ? 'translate-y-4 opacity-0' : 'animate-bounce opacity-100'
        }`}
      >
        <MailOpen className="h-4 w-4" />
        <span>Chạm vào thiệp để mở</span>
      </button>
    </div>
  );
};

const BirthdayCardIntroOverlay = ({ recipientName, onComplete }) => {
  const [stage, setStage] = useState('ready');
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const handleBlowCandles = () => {
    if (stage !== 'ready') return;

    setStage('blowing');
    timersRef.current = [
      window.setTimeout(() => setStage('leaving'), 900),
      window.setTimeout(() => onComplete?.(), 1600)
    ];
  };

  const isBlowing = stage !== 'ready';
  const isLeaving = stage === 'leaving';

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-gingham-pastel px-4 py-6 transition-all duration-700 ease-out ${
        isLeaving ? 'pointer-events-none scale-105 opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, transparent 42%, rgba(122, 45, 73, 0.24) 100%)'
        }}
      />

      <article
        className={`relative z-10 my-auto w-full max-w-md overflow-hidden rounded-[32px] border-2 border-white/90 bg-[#FFFDF9] px-6 py-7 text-center shadow-[0_24px_70px_rgba(122,45,73,0.3)] sm:px-9 sm:py-9 ${
          isBlowing ? 'animate-card-blow' : ''
        }`}
      >
        <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#F7DCE4]/70" />
        <div className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-[#F7DCE4]/55" />

        <div className="relative">
          {/* <span className="inline-flex rounded-full border border-[#E8B8C8] bg-[#FFF5F8] px-3.5 py-1 font-handwriting text-base font-bold text-[#9A4362]">
            Một món quà nhỏ dành tặng
          </span> */}
          {/* <h1
            lang="en"
            className="font-script mt-4 text-4xl font-bold text-[#9A4362] drop-shadow-2xs sm:text-5xl"
          >
            Happy Birthday {recipientName}!
          </h1> */}
          <svg
            viewBox="0 0 260 32"
            className="mx-auto mt-1 w-52 text-[#9A4362]/80 sm:w-60"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <path d="M10 18 Q55 26 88 15 C98 11 92 4 84 9 C76 14 86 24 115 18 C135 14 148 9 156 14 C162 18 152 23 148 18 C144 13 160 11 185 17 C210 23 232 16 250 14" />
          </svg>

          <div className="mx-auto mt-5 max-w-sm rounded-2xl border border-[#F2D5DF] bg-[#FFF8FA]/90 px-4 py-4 text-left shadow-inner">
            <p className="font-handwriting text-2xl font-light text-[#9A4362]">
              Gửi em thân mến,
            </p>
            <p className="font-handwriting mt-1 text-2xl leading-relaxed text-[#6E2B43]">
              Chúc mừng sinh nhật cô gái rạng rỡ và tuyệt vời nhất của anh ! Chúc em tuổi mới ngập tràn
              niềm vui, tiếng cười và thật thật thật là hạnh phúc nha.
            </p>
          </div>

          <div
            className={`mx-auto mt-5 w-48 sm:w-56 ${
              isBlowing ? 'animate-cake-wobble' : 'animate-float'
            }`}
          >
            <DoodleCakeSVG
              className="h-auto w-full"
              candlesBlownOut={isBlowing}
              animateCandles
            />
          </div>

          <button
            type="button"
            onClick={handleBlowCandles}
            disabled={isBlowing}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#9A4362] px-7 py-3 text-lg font-bold text-white shadow-lg shadow-[#9A4362]/30 transition hover:-translate-y-0.5 hover:bg-[#823450] active:scale-95 disabled:cursor-wait disabled:opacity-85"
          >
            <Sparkles className="h-4 w-4" />
            <span>{isBlowing ? 'Đang thổi nến...' : 'Thổi nến'}</span>
          </button>
          {/* <p className="mt-2 text-base font-semibold text-[#9A4362]/75" aria-live="polite">
            {isBlowing ? 'Ước một điều thật đẹp nhé! ✨' : 'Thổi nến để mở thiệp'}
          </p> */}
        </div>
      </article>
    </div>
  );
};

/**
 * ============================================================================
 * KHUNG ẢNH TĨNH CÓ THỂ PHÓNG TO
 * ============================================================================
 */
const ZoomableImage = ({ src, alt, className = '', grayscale = false }) => {
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (!isZoomed) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsZoomed(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isZoomed]);

  return (
    <>
      <button
        type="button"
        aria-label={`Phóng to ảnh: ${alt}`}
        onClick={() => setIsZoomed(true)}
        className="block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A4362]"
      >
        <img
          src={src}
          alt={alt}
          className={`${className} ${grayscale ? 'grayscale contrast-110' : ''}`}
        />
      </button>
      {isZoomed &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Ảnh phóng to: ${alt}`}
            onClick={() => setIsZoomed(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          >
            <button
              type="button"
              aria-label="Đóng ảnh"
              onClick={(event) => {
                event.stopPropagation();
                setIsZoomed(false);
              }}
              className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#4A2030] shadow-lg transition hover:bg-white"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={src}
              alt={alt}
              onClick={(event) => event.stopPropagation()}
              className={`max-h-[90vh] max-w-[95vw] rounded-xl object-contain shadow-2xl ${
                grayscale ? 'grayscale contrast-110' : ''
              }`}
            />
          </div>,
          document.body
        )}
    </>
  );
};

const EditablePhotoSlot = ({
  src,
  label = 'Ảnh Mỹ Lệ',
  className = '',
  imgClassName = '',
  grayscale = false,
  isSticker = false,
  hasHat = false,
  hatVariant = 'striped',
  hatPosition = '-top-8 left-1/2 -translate-x-1/2 -rotate-12'
}) => {
  return (
    <div className={`group relative select-none ${className}`}>
      {hasHat && (
        <PartyHatSVG
          variant={hatVariant}
          className={`pointer-events-none absolute z-20 w-16 sm:w-20 drop-shadow-md ${hatPosition}`}
        />
      )}

      {src ? (
        <div
          className={`relative h-full w-full overflow-hidden ${
            isSticker
              ? 'rounded-[30px] border-[5px] border-white shadow-[0_12px_28px_rgba(154,67,98,0.28)]'
              : 'rounded-xs'
          }`}
        >
          <ZoomableImage
            src={src}
            alt={label}
            grayscale={grayscale}
            className={`block h-full w-full object-cover transition-all duration-500 ${imgClassName}`}
          />
        </div>
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center border-2 border-dashed border-[#C77D96] bg-[#FFF8FA]/95 p-2.5 text-center transition-colors group-hover:bg-white ${
            isSticker
              ? 'rounded-[30px] ring-4 ring-white shadow-[0_10px_24px_rgba(154,67,98,0.18)]'
              : 'rounded-xs'
          }`}
        >
          <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F7DCE4] text-[#9A4362] transition-transform group-hover:scale-110">
            <ImageIcon className="h-4 w-4" />
          </div>
          <span className="font-handwriting text-sm sm:text-base font-bold leading-tight text-[#9A4362]">
            {label}
          </span>
          <span className="mt-0.5 text-[10px] font-medium text-[#9A4362]/75">Chưa có ảnh</span>
        </div>
      )}
    </div>
  );
};

/**
 * ============================================================================
 * HIỆU ỨNG PHÁO GIẤY CONFETTI RƠI MỀM MẠI
 * ============================================================================
 */
const ConfettiOverlay = ({ active }) => {
  if (!active) return null;
  const pieces = Array.from({ length: 108 });
  const colors = ['#9A4362', '#F7DCE4', '#E883A4', '#FFD166', '#FFFFFF', '#D65A84'];

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((_, idx) => {
        const isFlower = idx % 7 === 0;
        const left = `${(idx * 37) % 100}%`;
        const delay = `${(idx % 16) * 0.1}s`;
        const duration = `${5.5 + (idx % 6) * 0.45}s`;
        const color = colors[idx % colors.length];
        const size = 6 + (idx % 7);
        return (
          <span
            key={idx}
            style={{
              left,
              animationDelay: delay,
              animationDuration: duration,
              backgroundColor: isFlower ? 'transparent' : color,
              width: isFlower ? `${18 + (idx % 3) * 4}px` : `${size}px`,
              height: isFlower ? `${18 + (idx % 3) * 4}px` : `${size * 0.6}px`
            }}
            className={`animate-confetti-fall absolute -top-4 ${isFlower ? 'flex items-center justify-center' : 'rounded-xs'} opacity-95`}
          >
            {isFlower && (
              <svg viewBox="0 0 24 24" className="animate-confetti-flower-spin h-full w-full" aria-hidden="true">
                <g fill={idx % 2 === 0 ? '#F4A8C0' : '#F7DCE4'} stroke="#FFFFFF" strokeWidth="0.6">
                  <circle cx="12" cy="5" r="3.3" />
                  <circle cx="18" cy="9" r="3.3" />
                  <circle cx="16" cy="16" r="3.3" />
                  <circle cx="8" cy="16" r="3.3" />
                  <circle cx="6" cy="9" r="3.3" />
                </g>
                <circle cx="12" cy="11" r="3" fill="#FFD166" />
              </svg>
            )}
          </span>
        );
      })}
    </div>
  );
};

/**
 * ============================================================================
 * ỨNG DỤNG CHÍNH: THIỆP SINH NHẬT MỸ LỆ (VERTICAL PORTFOLIO SCROLL)
 * ============================================================================
 */
export default function App() {
  const [photos, setPhotos] = useState(DEFAULT_PHOTOS);
  const [texts, setTexts] = useState(DEFAULT_TEXTS);
  const [guestbook, setGuestbook] = useState(INITIAL_GUESTBOOK);

  // Trình tự mở thiệp: phong bì -> thổi nến -> giao diện chính
  const [introStep, setIntroStep] = useState('envelope');

  // Scroll Progress & Navigation Menu
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('sec-1');
  const [navMenuOpen, setNavMenuOpen] = useState(false);

  // Guestbook Form States (Section 10)
  const [guestName, setGuestName] = useState('');
  const [guestMsg, setGuestMsg] = useState('');
  const [guestPhoto, setGuestPhoto] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [isSendingWish, setIsSendingWish] = useState(false);

  // Music Player States
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [musicModalOpen, setMusicModalOpen] = useState(false);
  const [musicMode, setMusicMode] = useState(DEFAULT_TRACK ? 'custom' : 'musicbox');
  const [customAudioUrl, setCustomAudioUrl] = useState(DEFAULT_TRACK?.src || '');
  const [customTrackName, setCustomTrackName] = useState(DEFAULT_TRACK?.name || 'Happy Birthday (Hộp Nhạc)');
  const [volume, setVolume] = useState(0.75);

  // Studio / Customizer Modal
  const [studioOpen, setStudioOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const audioRef = useRef(null);
  const musicBoxRef = useRef(null);
  const confettiTimeoutRef = useRef(null);

  const playCustomAudio = (
    source = customAudioUrl,
    startSeconds = source === DEFAULT_TRACK?.src ? DEFAULT_TRACK.startSeconds : 0
  ) => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    if (startSeconds > 0 && audio.currentTime < startSeconds) {
      audio.currentTime = startSeconds;
    }
    return audio.play();
  };

  const triggerConfetti = (duration = 9500) => {
    window.clearTimeout(confettiTimeoutRef.current);
    setShowConfetti(true);
    confettiTimeoutRef.current = window.setTimeout(() => {
      setShowConfetti(false);
      confettiTimeoutRef.current = null;
    }, duration);
  };

  // Khởi tạo MusicBox & Load dữ liệu từ LocalStorage
  useEffect(() => {
    musicBoxRef.current = new MusicBoxEngine();

    try {
      const savedPhotos = localStorage.getItem('myle_bday_photos_v2');
      if (savedPhotos) {
        const storedPhotos = JSON.parse(savedPhotos);
        setPhotos((prev) => ({
          ...prev,
          ...storedPhotos,
          sec1_kid: storedPhotos.sec1_kid || prev.sec1_kid
        }));
      }

      const savedTexts = localStorage.getItem('myle_bday_texts_v2');
      if (savedTexts) setTexts((prev) => ({ ...prev, ...JSON.parse(savedTexts) }));

      localStorage.removeItem('myle_bday_guestbook_v2');
    } catch (err) {
      console.warn('Không thể đồng bộ dữ liệu localStorage:', err);
    }

    return () => {
      musicBoxRef.current?.stop();
      window.clearTimeout(confettiTimeoutRef.current);
    };
  }, []);

  // Theo dõi tiến trình cuộn dọc & section hiện tại
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);

      // Xác định section đang hiển thị
      for (let i = SECTIONS_NAV.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS_NAV[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            setActiveSection(SECTIONS_NAV[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cập nhật âm lượng nhạc
  useEffect(() => {
    musicBoxRef.current?.setVolume(volume);
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2800);
  };

  // Cuộn mượt tới từng section theo ID
  const scrollToSection = (id) => {
    setNavMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTrack = (track) => {
    musicBoxRef.current?.stop();
    setCustomAudioUrl(track.src);
    setCustomTrackName(track.name);
    setMusicMode('custom');
    if (audioRef.current) {
      audioRef.current.src = track.src;
      playCustomAudio(track.src, track.startSeconds)
        .then(() => setIsPlayingMusic(true))
        .catch(() => {
          setIsPlayingMusic(false);
          triggerToast('Không thể phát bài hát này.');
        });
    }
  };

  // Cập nhật nội dung chữ
  const handleTextChange = (key, value) => {
    setTexts((prev) => {
      const updated = { ...prev, [key]: value };
      try {
        localStorage.setItem('myle_bday_texts_v2', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  // Điều khiển phát / tạm dừng nhạc
  const toggleMusic = () => {
    if (isPlayingMusic) {
      musicBoxRef.current?.stop();
      if (audioRef.current) audioRef.current.pause();
      setIsPlayingMusic(false);
    } else {
      if (musicMode === 'custom' && customAudioUrl && audioRef.current) {
        musicBoxRef.current?.stop();
        playCustomAudio()?.catch(() => {
          triggerToast('Không phát được bài hát đã chọn, chuyển sang hộp nhạc!');
          setMusicMode('musicbox');
          musicBoxRef.current?.start();
        });
      } else {
        musicBoxRef.current?.start();
      }
      setIsPlayingMusic(true);
    }
  };

  // Tự động bật nhạc khi người dùng mở phong bì
  const handleStartMusicOnOpen = () => {
    if (isPlayingMusic) return;
    if (musicMode === 'custom' && customAudioUrl && audioRef.current) {
      musicBoxRef.current?.stop();
      playCustomAudio()
        ?.then(() => setIsPlayingMusic(true))
        .catch(() => {
          setMusicMode('musicbox');
          musicBoxRef.current?.start();
          setIsPlayingMusic(true);
        });
    } else {
      musicBoxRef.current?.start();
      setIsPlayingMusic(true);
    }
  };

  // Xử lý chọn & nén ảnh khi khách viết lời chúc (Section 10)
  const handleGuestPhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 750, 0.78);
      setGuestPhoto(compressed);
    } catch {
      const reader = new FileReader();
      reader.onload = (ev) => setGuestPhoto(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  // Gửi lời chúc mới vào Sổ Lưu Bút
  const handleSendWish = async (e) => {
    e.preventDefault();
    if (!guestName.trim() || !guestMsg.trim()) {
      triggerToast('Bạn vui lòng nhập tên và lời chúc nhé!');
      return;
    }

    setIsSendingWish(true);
    try {
      await sendWishEmail({
        name: guestName.trim(),
        message: guestMsg.trim(),
        photo: guestPhoto
      });

      const newEntry = {
        id: `gb-${Date.now()}`,
        name: guestName.trim(),
        message: guestMsg.trim(),
        photo: guestPhoto,
        likes: 1,
        liked: true,
        createdAt: 'Vừa xong'
      };
      setGuestbook((prev) => [newEntry, ...prev]);
      setGuestName('');
      setGuestMsg('');
      setGuestPhoto('');
      setJustSubmitted(true);
      triggerConfetti();
      triggerToast('Đã gửi lời chúc qua email! 💖');
      setTimeout(() => setJustSubmitted(false), 3500);
    } catch (error) {
      console.error('Không thể gửi lời chúc qua email:', error);
      triggerToast(error instanceof Error ? error.message : 'Chưa gửi được lời chúc. Vui lòng thử lại sau.');
    } finally {
      setIsSendingWish(false);
    }
  };

  // Thả tim cho từng lời chúc
  const handleToggleLikeWish = (id) => {
    setGuestbook((prev) => {
      const updated = prev.map((item) => {
        if (item.id !== id) return item;
        const nextLiked = !item.liked;
        return {
          ...item,
          liked: nextLiked,
          likes: (item.likes || 0) + (nextLiked ? 1 : -1)
        };
      });
      return updated;
    });
  };

  const currentNavLabel =
    SECTIONS_NAV.find((s) => s.id === activeSection)?.label || '1. Mở đầu';

  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-[#F3CED9] text-[#4A2030] selection:bg-[#9A4362] selection:text-white">
      {/* Kiểu chữ và hiệu ứng nền */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Dancing+Script:wght@600;700&family=Montserrat:wght@400;500;600;700;800&display=swap');

        html {
          scroll-behavior: smooth;
        }

        .font-handwriting {
          font-family: 'Fz Bonestay', sans-serif;
        }
        .font-handwriting:lang(en) {
          font-family: 'Caveat', 'Dancing Script', cursive;
        }
        .font-script {
          font-family: 'Fz Bonestay', sans-serif;
        }
        .font-script:lang(en) {
          font-family: 'Dancing Script', 'Caveat', cursive;
        }
        .font-display {
          font-family: 'Fz Bonestay', sans-serif;
        }
        .font-display:lang(en) {
          font-family: 'Montserrat', sans-serif;
        }

        /* Họa tiết sọc caro Gingham dịu nhẹ cho màn hình thiệp sinh nhật */
        .bg-gingham-pastel {
          background-color: #FDF7F2;
          background-image:
            linear-gradient(90deg, rgba(232, 165, 188, 0.34) 50%, transparent 50%),
            linear-gradient(rgba(232, 165, 188, 0.34) 50%, transparent 50%);
          background-size: 76px 76px;
        }

        /* Hiệu ứng giấy nhăn & caro hồng */
        .bg-pink-grid {
          background-color: #F7DCE4;
          background-image:
            linear-gradient(to right, rgba(154, 67, 98, 0.11) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(154, 67, 98, 0.11) 1px, transparent 1px);
          background-size: 24px 24px;
        }

        .bg-crumpled-paper {
          background-color: #F9F5EE;
          background-image:
            radial-gradient(circle at 20% 30%, rgba(255,255,255,0.92) 0%, rgba(235,226,213,0.45) 50%, rgba(248,243,234,0.88) 100%),
            repeating-linear-gradient(135deg, rgba(154,67,98,0.025) 0px, rgba(154,67,98,0.025) 2px, transparent 2px, transparent 10px);
          box-shadow: 0 12px 35px rgba(92, 34, 54, 0.12);
        }

        .bg-berry-grain {
          background-color: #A64D6E;
          background-image: radial-gradient(rgba(255, 255, 255, 0.09) 1px, transparent 0);
          background-size: 16px 16px;
        }

        .torn-paper-edge {
          clip-path: polygon(
            2% 1%, 15% 0%, 28% 2%, 44% 0%, 60% 2%, 76% 0%, 91% 2%, 99% 1%,
            100% 18%, 98% 36%, 100% 54%, 98% 72%, 100% 89%, 98% 99%,
            84% 98%, 68% 100%, 51% 98%, 33% 100%, 17% 98%, 1% 99%,
            0% 81%, 2% 62%, 0% 42%, 2% 21%
          );
        }

        @keyframes polaroidSway {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes confettiFall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(105vh) rotate(720deg); opacity: 0; }
        }
        @keyframes confettiFlowerSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes mainReveal {
          from { opacity: 0; transform: translateY(14px) scale(0.99); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes candleFlicker {
          0%, 100% { transform: scale(1) rotate(-2deg); }
          50% { transform: scale(0.88) rotate(3deg); }
        }
        @keyframes candleSmoke {
          0% { opacity: 0; transform: translateY(5px); }
          25% { opacity: 0.75; }
          100% { opacity: 0; transform: translateY(-18px); }
        }
        @keyframes cakeWobble {
          0%, 100% { transform: rotate(0deg) translateX(0); }
          25% { transform: rotate(-3deg) translateX(-4px); }
          75% { transform: rotate(3deg) translateX(4px); }
        }
        @keyframes cardBlow {
          0%, 100% { transform: scale(1) rotate(0deg); }
          25% { transform: scale(1.015) rotate(-1deg); }
          70% { transform: scale(1.02) rotate(1deg); }
        }
        @keyframes heroCakeFlame {
          0%, 100% { transform: rotate(-3deg) scale(1); }
          50% { transform: rotate(4deg) scale(0.9, 1.08); }
        }
        @keyframes heroCakeSparkle {
          0%, 100% { opacity: 0.4; transform: scale(0.65) rotate(-15deg); }
          50% { opacity: 1; transform: scale(1.15) rotate(15deg); }
        }

        .animate-sway { animation: polaroidSway 4.8s ease-in-out infinite; }
        .animate-float { animation: floatSlow 3.6s ease-in-out infinite; }
        .hero-cake-float { animation: floatSlow 3.6s ease-in-out infinite; }
        .hero-cake-flame { transform-box: fill-box; transform-origin: center bottom; animation: heroCakeFlame 700ms ease-in-out infinite; }
        .hero-cake-sparkle { transform-box: fill-box; transform-origin: center; animation: heroCakeSparkle 1.8s ease-in-out infinite; }
        .hero-cake-sparkle-delay { animation-delay: 600ms; }
        .hero-cake-sparkle-delay-long { animation-delay: 1.1s; }
        .animate-spin-disc { animation: spinSlow 6s linear infinite; }
        .animate-confetti-fall { animation: confettiFall linear forwards; }
        .animate-confetti-flower-spin { animation: confettiFlowerSpin 3.5s linear infinite; }
        .animate-main-reveal { animation: mainReveal 650ms cubic-bezier(0.2, 0.75, 0.25, 1) both; }
        .animate-candle-flame { transform-origin: center bottom; animation: candleFlicker 650ms ease-in-out infinite; }
        .animate-candle-smoke { transform-box: fill-box; transform-origin: center bottom; animation: candleSmoke 900ms ease-out both; }
        .animate-cake-wobble { animation: cakeWobble 500ms ease-in-out 2; }
        .animate-card-blow { animation: cardBlow 900ms ease-in-out both; }
        @media (prefers-reduced-motion: reduce) {
          .animate-main-reveal, .animate-candle-flame, .animate-candle-smoke, .animate-cake-wobble, .animate-card-blow, .hero-cake-float, .hero-cake-flame, .hero-cake-sparkle { animation: none; }
        }
      `}</style>

      {/* Audio Element ẩn */}
      <audio
        ref={audioRef}
        src={customAudioUrl}
        preload="metadata"
        loop
        onEnded={() => setIsPlayingMusic(false)}
        className="hidden"
      />

      {/* Hiệu ứng pháo giấy */}
      <ConfettiOverlay active={showConfetti} />

      {/* Mở phong bì trước, sau đó mới chuyển sang màn thổi nến */}
      {introStep === 'envelope' && (
        <EnvelopeIntroOverlay
          recipientName={texts.name}
          onStartOpen={handleStartMusicOnOpen}
          onComplete={() => setIntroStep('candles')}
        />
      )}
      {introStep === 'candles' && (
        <BirthdayCardIntroOverlay
          recipientName={texts.name}
          onComplete={() => {
            setIntroStep('main');
            window.scrollTo({ top: 0, behavior: 'instant' });
            triggerConfetti();
          }}
        />
      )}

      {/* Toast thông báo */}
      {toastMsg && (
        <div className="fixed top-14 left-1/2 z-50 -translate-x-1/2 animate-bounce rounded-full bg-[#4A2030] px-4 py-2 text-xs font-semibold text-white shadow-xl whitespace-nowrap">
          {toastMsg}
        </div>
      )}

      {/* ====================================================================
          THANH ĐIỀU HƯỚNG DÍNH TRÊN CÙNG (STICKY MINIMAL HEADER + PROGRESS BAR)
      ==================================================================== */}
      <header className="sticky top-0 z-40 w-full bg-white/85 backdrop-blur-md border-b border-[#9A4362]/15 shadow-xs">
        <div className="mx-auto flex max-w-xl items-end justify-right px-3 py-2">
        

          {/* Nút thao tác nhanh */}
          <div className="flex items-right gap-1.5">
            <button
              onClick={() => setIntroStep('envelope')}
              className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-xs font-bold text-[#9A4362] border border-[#9A4362]/25 transition hover:bg-[#FFF5F8]"
              title="Xem lại thiệp sinh nhật"
            >
              <MailOpen className="h-3 w-3" />
              <span className="hidden xs:inline">Xem thiệp</span>
            </button>

            <button
              onClick={() => scrollToSection('sec-10')}
              className="flex items-right gap-1 rounded-full bg-[#F7DCE4] px-2.5 py-1.5 text-xs font-light text-[#9A4362] transition hover:bg-[#9A4362] hover:text-white"
            >
              <Heart className="h-3 w-3 fill-current" />
              <span>Gửi lời chúc của bạn đến Lệ</span>
            </button>

          </div>
        </div>

      </header>

      {/* ====================================================================
          KHUNG PORTFOLIO CUỘN DỌC (MOBILE-FIRST: max-w-xl mx-auto)
      ==================================================================== */}
      <main
        className={`mx-auto w-full max-w-xl bg-white shadow-[0_0_50px_rgba(122,45,73,0.18)] ${
          introStep === 'main' ? 'animate-main-reveal' : ''
        }`}
      >
        {/* ==================================================================
            SECTION 1: HERO COVER - HAPPY BIRTHDAY MỸ LỆ
        ================================================================== */}
        <section id="sec-1" className="bg-pink-grid relative px-4 pt-7 pb-10 overflow-hidden scroll-mt-12">
          <div className="relative mx-auto max-w-[520px] pb-40 sm:pb-48">
            {/* Mảng giấy trắng nhàu ở giữa */}
            <RevealBlock delay={100}>
              <div className="bg-crumpled-paper torn-paper-edge relative mx-auto px-6 pt-52 pb-48 text-center sm:pt-64 sm:pb-56">
                {/* <span className="inline-block rounded-full bg-[#F7DCE4] px-3 py-0.5 text-[11px] font-bold tracking-widest text-[#9A4362] uppercase mb-2">
                  Birthday Scrapbook
                </span> */}

                <div className="hero-cake-float pointer-events-none absolute right-4 top-5 z-10 h-[min(38vw,160px)] w-[min(38vw,160px)] sm:right-8 sm:top-6 sm:h-44 sm:w-44">
                  <HeroBirthdayCake />
                </div>

                <h1 lang="en" className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#9A4362] leading-none">
                  HAPPY
                </h1>
                <div className="my-1 font-handwriting text-5xl sm:text-10xl font-light text-[#B85778] -rotate-2">
                  {texts.name}
                </div>
                <h2 lang="en" className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#9A4362] leading-none">
                  BIRTHDAY
                </h2>

                <p className="font-handwriting mt-4 text-2xl sm:text-2xl leading-relaxed text-[#7E324D]">
                  {texts.sec1Sub}
                </p>
              </div>
            </RevealBlock>

            {/* Ảnh hiện tại và ảnh hồi bé chồng lên mép thiệp */}
            <RevealBlock effect="sticker" className="absolute right-0 bottom-8 z-20 flex flex-col items-end">
              <div className="mb-1 flex items-center gap-1 text-[#9A4362]">
                <span className="font-handwriting text-xl font-light -rotate-6">
                  {texts.ageLabel}
                </span>
                <HandArrowSVG className="w-9 h-5 text-[#9A4362]" />
              </div>
              <div className="flex items-end gap-2">
                <EditablePhotoSlot
                  src={photos.sec1_now2}
                  label="Ảnh Mỹ Lệ hiện tại 2"
                  isSticker
                  className="-rotate-6 h-[min(58vw,220px)] w-[min(32vw,125px)] origin-bottom-right sm:h-[270px] sm:w-[165px]"
                />
                <EditablePhotoSlot
                  src={photos.sec1_now}
                  label="Ảnh Mỹ Lệ hiện tại"
                  isSticker
                  hasHat
                  hatPosition="-top-9 left-5 -rotate-12"
                  className="animate-float h-[min(78vw,300px)] w-[min(48vw,190px)] sm:h-[360px] sm:w-[230px]"
                />
              </div>
            </RevealBlock>

            <RevealBlock effect="sticker" delay={180} className="absolute top-4 left-0 z-20 flex flex-col items-start">
              <div className="mb-5 flex items-center gap-1 text-[#9A4362]">
                <HandArrowSVG className="w-9 h-5 text-[#9A4362]" />
                <span className="font-handwriting text-3xl font-light rotate-6">
                  {texts.kidLabel}
                </span>
              </div>
              <EditablePhotoSlot
                src={photos.sec1_kid}
                label="Ảnh hồi bé"
                grayscale
                isSticker
                hasHat
                hatVariant="flower"
                hatPosition="-top-8 left-4 rotate-12"
                className="animate-sway h-[min(42vw,160px)] w-[min(34vw,130px)] sm:h-[220px] sm:w-[170px]"
              />
            </RevealBlock>
          </div>

          {/* Gợi ý cuộn xuống */}
          <div className="mt-6 flex flex-col items-center text-[#9A4362]/75 animate-bounce">
            <span className="font-handwriting text-lg font-light">Phía dưới còn nhiều lắm nà</span>
            <ChevronDown className="h-5 w-5" />
          </div>
        </section>

        <RippedDivider topColor="#F7DCE4" bottomColor="#E8B8C8" />

        {/* ==================================================================
            SECTION 2: ABOUT THE BIRTHDAY STAR (SỔ LÒ XO DỌC)
        ================================================================== */}
        <section id="sec-2" className="relative bg-[#E8B8C8] px-4 py-9 overflow-hidden scroll-mt-12">
          {/* Dải ruy-băng lụa hồng uốn lượn phía trên */}
          <svg
            viewBox="0 0 420 65"
            className="pointer-events-none absolute top-0 left-0 z-20 w-full opacity-95"
            fill="none"
          >
            <path
              d="M-10 25 C60 65, 110 5, 175 22 C235 38, 295 60, 430 14"
              stroke="#C96B8C"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M95 0 C115 35, 165 15, 195 0"
              stroke="#DF8CA9"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </svg>

          {/* Trang sổ tay lò xo có gáy kim loại bên trái */}
          <div
            style={{
              backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, #E4D8DC 28px)'
            }}
            className="relative ml-3 rounded-r-3xl rounded-l-lg bg-[#FAF6F0] py-7 pl-9 pr-5 shadow-2xl border border-[#DFC7CE]"
          >
            {/* Gáy lò xo kim loại dọc mép trái */}
            <div className="pointer-events-none absolute inset-y-5 -left-3.5 flex flex-col justify-between z-20">
              {Array.from({ length: 14 }).map((_, i) => (
                <div key={i} className="flex items-center">
                  <span className="h-2 w-6 rounded-full bg-gradient-to-r from-gray-500 via-white to-gray-400 shadow" />
                  <span className="-ml-1 h-2.5 w-2.5 rounded-full bg-[#5C3A47]" />
                </div>
              ))}
            </div>

            <RevealBlock>
              <div className="text-center">
                <span lang="en" className="inline-block bg-[#9A4362] px-4 py-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-wide text-white shadow-xs">
                  ABOUT THE
                </span>
                <h2 lang="en" className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#9A4362]">
                  BIRTHDAY STAR
                </h2>
              </div>
            </RevealBlock>

            {/* 2 ảnh Polaroid đen trắng nghiêng nhẹ */}
            <RevealBlock delay={100} className="mt-6 grid grid-cols-2 gap-3.5 items-center">
              <div className="animate-sway -rotate-3 bg-white p-2 pb-5 shadow-lg border border-gray-100">
                <EditablePhotoSlot
                  src={photos.sec2_polaroid1}
                  label="Hộp quà xinh"
                  grayscale
                  className="h-36 sm:h-44 w-full"
                />
                <div className="mt-2 flex justify-end px-1 text-[#4A2030]">
                  <Heart className="h-4 w-4 stroke-[2.2]" />
                </div>
              </div>

              <div className="rotate-3 mt-4 bg-white p-2 pb-5 shadow-lg border border-gray-100">
                <EditablePhotoSlot
                  src={photos.sec2_polaroid2}
                  label="Bánh kem & nến"
                  grayscale
                  className="h-36 sm:h-44 w-full"
                />
              </div>
            </RevealBlock>

            {/* Đoạn văn giới thiệu tôn vinh Mỹ Lệ */}
            <RevealBlock delay={160}>
              <p className="font-handwriting mt-6 text-xl sm:text-2xl leading-relaxed text-[#7E324D]">
                {texts.sec2Desc}
              </p>
            </RevealBlock>

            {/* Ảnh sticker góc dưới */}
            <RevealBlock effect="sticker" delay={200} className="mt-5 flex justify-end">
              <EditablePhotoSlot
                src={photos.sec2_sticker}
                label="Sticker Mỹ Lệ"
                isSticker
                hasHat
                hatVariant="flower"
                hatPosition="-top-8 right-2 rotate-12"
                className="h-40 w-36 sm:h-44 sm:w-40"
              />
            </RevealBlock>
          </div>
        </section>

        <RippedDivider topColor="#E8B8C8" bottomColor="#F7DCE4" flip />

        {/* ==================================================================
            SECTION 3: SPECIAL QUALITIES
        ================================================================== */}
        <section id="sec-3" className="bg-pink-grid relative px-4 py-10 overflow-hidden scroll-mt-12">
          <div className="bg-crumpled-paper torn-paper-edge relative px-5 py-9">
            <RevealBlock>
              <div className="relative text-center">
                <PartyHatSVG className="mx-auto -mb-2 w-11 rotate-12" />
                <h2 lang="en" className="font-display text-2xl sm:text-3xl font-extrabold tracking-wider text-[#9A4362]">
                  SPECIAL QUALITIES
                </h2>
              </div>
            </RevealBlock>

            {/* Nhóm 3 nhãn tính cách phía trên */}
            <RevealBlock delay={80} className="mt-5 grid grid-cols-1 gap-2.5 text-center">
              {texts.qualitiesLeft.map((q, idx) => (
                <div
                  key={idx}
                  className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#FFF6F9] px-4 py-1 border border-[#9A4362]/15 shadow-2xs"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#9A4362]" />
                  <span className="font-handwriting text-xl sm:text-2xl font-light text-[#8E3554]">
                    {q}
                  </span>
                </div>
              ))}
            </RevealBlock>

            {/* Ảnh chân dung trung tâm đội nón sinh nhật */}
            <RevealBlock effect="sticker" delay={140} className="my-7 flex justify-center">
              <EditablePhotoSlot
                src={photos.sec3_center}
                label="Chân dung Mỹ Lệ"
                isSticker
                hasHat
                hatPosition="-top-10 left-1/2 -translate-x-1/2 rotate-6"
                className="h-60 w-48 sm:h-64 sm:w-52"
              />
            </RevealBlock>

            {/* Nhóm 3 nhãn tính cách phía dưới */}
            <RevealBlock delay={200} className="grid grid-cols-1 gap-2.5 text-center">
              {texts.qualitiesRight.map((q, idx) => (
                <div
                  key={idx}
                  className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#FFF6F9] px-4 py-1 border border-[#9A4362]/15 shadow-2xs"
                >
                  <Heart className="h-3.5 w-3.5 text-[#9A4362] fill-current" />
                  <span className="font-handwriting text-xl sm:text-2xl font-light text-[#8E3554]">
                    {q}
                  </span>
                </div>
              ))}
            </RevealBlock>

            <DoodleConfettiHornSVG className="pointer-events-none absolute top-4 left-3 w-14 opacity-75" />
            <DoodleCakeSVG className="pointer-events-none absolute bottom-3 right-3 w-16 opacity-80" />
          </div>
        </section>

        <RippedDivider topColor="#F7DCE4" bottomColor="#A64D6E" />

        {/* ==================================================================
            SECTION 4: FAVORITE MEMORIES (ZIG-ZAG DỌC TRÊN DÂY TREO)
        ================================================================== */}
        <section id="sec-4" className="bg-berry-grain relative px-4 py-10 text-white overflow-hidden scroll-mt-12">
          <RevealBlock>
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-center">
              <span lang="en" className="bg-[#FAF5EE] px-4 py-1 font-display text-2xl sm:text-3xl font-extrabold text-[#9A4362] -rotate-2 shadow-md">
                FAVORITE
              </span>
              <span lang="en" className="font-display text-2xl sm:text-3xl font-extrabold tracking-wider text-[#FAF5EE] rotate-1">
                MEMORIES
              </span>
            </div>
          </RevealBlock>

          {/* Sợi dây trắng uốn lượn dọc nối các ảnh Polaroid */}
          <div className="relative mt-7">
            <svg
              viewBox="0 0 120 720"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 h-full w-32 opacity-80"
              fill="none"
            >
              <path
                d="M60 0 Q10 120 60 240 T60 480 T60 720"
                stroke="#FAF5EE"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            {/* 4 Ảnh Polaroid kẹp bướm hồng bố trí zig-zag dọc */}
            <div className="relative z-10 space-y-6">
              {[
                { key: 'sec4_mem1', align: 'mr-auto ml-1', rot: '-rotate-2' },
                { key: 'sec4_mem2', align: 'ml-auto mr-1', rot: 'rotate-2' },
                { key: 'sec4_mem3', align: 'mr-auto ml-1', rot: '-rotate-1' },
                { key: 'sec4_mem4', align: 'ml-auto mr-1', rot: 'rotate-2' },
                // { key: 'sec5_mem5', align: 'ml-auto mr-1', rot: '-rotate-1' },

              ].map((slot, idx) => (
                <RevealBlock
                  key={slot.key}
                  effect={idx % 2 === 0 ? 'left' : 'right'}
                  delay={idx * 80}
                  className={`flex flex-col items-center w-64 sm:w-72 ${slot.align}`}
                >
                  <BinderClipSVG className="w-10 h-11 -mb-3 z-20 drop-shadow" />
                  <div className={`w-full bg-white p-2.5 pb-4 shadow-2xl ${slot.rot}`}>
                    <EditablePhotoSlot
                      src={photos[slot.key]}
                      label={`Kỷ niệm #${idx + 1}`}
                      className="h-44 sm:h-48 w-full"
                    />
                    <p className="font-handwriting mt-2 text-center text-xl font-bold text-[#9A4362]">
                      {texts.memories[idx]?.date}
                    </p>
                    <p className="font-handwriting text-center text-base text-[#7E324D]/85">
                      {texts.memories[idx]?.caption}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>

          {/* 2 đoạn trích dẫn viết tay màu trắng */}
          <RevealBlock delay={150} className="mt-8 space-y-4 rounded-2xl bg-white/10 p-5 backdrop-blur-xs border border-white/15 text-center">
            <p className="font-handwriting text-xl sm:text-2xl leading-relaxed text-[#FCE9EF]">
              {texts.memNote1}
            </p>
            <p className="font-handwriting text-xl sm:text-2xl leading-relaxed text-[#FCE9EF] font-light">
              “{texts.memNote2}”
            </p>
          </RevealBlock>
        </section>

        <RippedDivider topColor="#A64D6E" bottomColor="#FAF4F2" flip />

        {/* ==================================================================
            SECTION 5: BIRTHDAY WISHES (TRANG SÁCH MỞ)
        ================================================================== */}
        <section id="sec-5" className="relative bg-[#FAF4F2] px-4 py-10 border-x-4 border-[#9A4362]/15 scroll-mt-12">
          <RevealBlock>
            <div className="text-center">
              <h2 lang="en" className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#9A4362]">
                BIRTHDAY WISHES
              </h2>
              <div className="mt-1 inline-flex items-center gap-1.5 text-[#9A4362]">
                <span lang="en" className="font-handwriting text-2xl font-bold -rotate-2">
                  To our lovely {texts.name}
                </span>
                <HandArrowSVG className="w-9 h-5" />
              </div>
            </div>
          </RevealBlock>

          {/* Sticker Mỹ Lệ + Hộp quà doodle */}
          <RevealBlock effect="sticker" delay={100} className="mt-5 flex items-center justify-center gap-4">
            <EditablePhotoSlot
              src={photos.sec5_portrait}
              label="Ảnh Mỹ Lệ"
              isSticker
              className="h-48 w-40 sm:h-52 sm:w-44"
            />
            <div className="flex flex-col items-center gap-3 text-[#9A4362] animate-float">
              <Gift className="h-12 w-12 stroke-[1.6]" />
              <Gift className="h-9 w-9 stroke-[1.6] opacity-80" />
            </div>
          </RevealBlock>

          {/* Đường gấp gáy sách ngang */}
          <div className="my-6 h-3 w-full rounded-full bg-gradient-to-b from-transparent via-[#9A4362]/15 to-transparent" />

          {/* Các lời chúc từ bạn bè */}
          <div className="space-y-4">
            {texts.wishesBook.map((wish, idx) => (
              <RevealBlock
                key={idx}
                delay={idx * 90}
                className="rounded-2xl bg-white p-4 shadow-md border border-[#9A4362]/15"
              >
                <p className="font-handwriting text-xl sm:text-2xl leading-snug text-[#7E324D]">
                  {wish.text}
                </p>
                <p className="font-handwriting mt-1.5 text-right text-lg sm:text-xl font-bold text-[#9A4362]">
                  — từ {wish.from}
                </p>
              </RevealBlock>
            ))}
          </div>
        </section>

        <RippedDivider topColor="#FAF4F2" bottomColor="#F7DCE4" />

        {/* ==================================================================
            SECTION 6: FUN BIRTHDAY TRADITIONS
        ================================================================== */}
        <section id="sec-6" className="relative bg-[#F7DCE4] px-4 py-10 overflow-hidden scroll-mt-12">
          <RevealBlock>
            <div className="flex flex-wrap items-center justify-center gap-2 text-center">
              <span lang="en" className="bg-[#9A4362] px-3 py-1 font-display text-xl sm:text-2xl font-extrabold text-white -rotate-2">
                FUN
              </span>
              <span lang="en" className="font-display text-2xl sm:text-3xl font-extrabold text-[#9A4362]">
                BIRTHDAY
              </span>
              <span lang="en" className="bg-[#9A4362] px-3 py-1 font-display text-xl sm:text-2xl font-extrabold text-white rotate-1">
                TRADITIONS
              </span>
            </div>
          </RevealBlock>

          {/* 2 Polaroid đính ghim hồng 3D */}
          <RevealBlock delay={100} className="mt-6 grid grid-cols-2 gap-3.5">
            <div className="flex flex-col items-center">
              <PushPinSVG className="w-8 h-9 -mb-3 z-20" />
              <div className="-rotate-3 bg-white p-2 pb-5 shadow-xl w-full">
                <EditablePhotoSlot
                  src={photos.sec6_trad1}
                  label="Bánh sinh nhật"
                  className="h-36 sm:h-44 w-full"
                />
              </div>
            </div>

            <div className="flex flex-col items-center mt-3">
              <PushPinSVG className="w-8 h-9 -mb-3 z-20" />
              <div className="rotate-3 bg-white p-2 pb-5 shadow-xl w-full">
                <EditablePhotoSlot
                  src={photos.sec6_trad2}
                  label="Giày & Outfit"
                  className="h-36 sm:h-44 w-full"
                />
              </div>
            </div>
          </RevealBlock>

          {/* Đoạn văn viết tay */}
          <RevealBlock delay={160}>
            <p className="font-handwriting mt-6 text-center text-xl sm:text-2xl leading-relaxed text-[#7E324D]">
              {texts.traditionsDesc}
            </p>
          </RevealBlock>

          <div className="mt-5 flex items-end justify-between px-2">
            <DoodleConfettiHornSVG className="w-16" />
            <DoodleCakeSVG className="w-20" />
          </div>
        </section>

        <RippedDivider topColor="#F7DCE4" bottomColor="#A64D6E" flip />

        {/* ==================================================================
            SECTION 7: MỸ LỆ'S WISHLIST
        ================================================================== */}
        <section id="sec-7" className="bg-berry-grain relative px-4 py-10 text-white overflow-hidden scroll-mt-12">
          <RevealBlock>
            <h2 lang="en" className="text-center font-display text-2xl sm:text-3xl font-extrabold tracking-wider text-[#FAF5EE]">
              {texts.name}&apos;S WISHLIST
            </h2>
          </RevealBlock>

          {/* 4 món quà bay bổng */}
          <div className="mt-6 grid grid-cols-2 gap-3.5">
            {texts.wishlist.map((item, idx) => (
              <RevealBlock
                key={idx}
                effect="sticker"
                delay={idx * 90}
                className="flex flex-col items-center justify-center rounded-2xl bg-white/14 p-4 text-center backdrop-blur-xs border border-white/25"
              >
                <span className="text-4xl sm:text-5xl mb-2 animate-float">{item.icon}</span>
                <p className="font-handwriting text-xl font-bold leading-tight text-[#FCE9EF]">
                  {item.title}
                </p>
              </RevealBlock>
            ))}
          </div>

          {/* Hộp quà hồng mở nắp ở dưới cùng */}
          <RevealBlock delay={200} className="mt-8 flex flex-col items-center">
            <div className="mb-1 flex items-center gap-1.5 rounded-md bg-[#E79CB5] px-8 py-2 shadow-lg rotate-6 border-2 border-white/60">
              <Sparkles className="h-4 w-4 text-white" />
              <span className="text-xs font-bold tracking-widest uppercase text-white">
                For {texts.name}
              </span>
            </div>
            <div className="h-20 w-44 rounded-b-xl bg-gradient-to-b from-[#D77A99] to-[#B75677] shadow-2xl border-t-4 border-[#5C2236] flex items-center justify-center">
              <Heart className="h-8 w-8 text-[#FCE9EF] fill-current animate-pulse" />
            </div>
          </RevealBlock>
        </section>

        <RippedDivider topColor="#A64D6E" bottomColor="#F7DCE4" />

        {/* ==================================================================
            SECTION 8: LOOKING AHEAD
        ================================================================== */}
        <section id="sec-8" className="bg-pink-grid relative px-4 py-10 overflow-hidden scroll-mt-12">
          <RevealBlock>
            <div className="bg-crumpled-paper torn-paper-edge p-6 text-center">
              <h2 lang="en" className="font-display text-3xl sm:text-4xl font-extrabold text-[#9A4362]">
                LOOKING
              </h2>
              <span lang="en" className="mt-1 inline-block bg-[#9A4362] px-4 py-1 font-display text-2xl sm:text-3xl font-extrabold text-white">
                AHEAD
              </span>

              <p className="font-handwriting mt-4 text-xl sm:text-2xl leading-relaxed text-[#7E324D]">
                {texts.lookingAheadDesc}
              </p>
            </div>
          </RevealBlock>

          <RevealBlock delay={140} className="mt-6 flex justify-center">
            <EditablePhotoSlot
              src={photos.sec8_ahead}
              label="Chân dung tuổi mới"
              // grayscale
              isSticker
              className="h-60 w-48 sm:h-68 sm:w-56"
            />
          </RevealBlock>
        </section>

        <RippedDivider topColor="#F7DCE4" bottomColor="#F7DCE4" />

        {/* ==================================================================
            SECTION 9: CELEBRATION (PHONG BÌ THƯ MỜI TIỆC)
        ================================================================== */}
        <section id="sec-9" className="relative bg-[#F7DCE4] px-4 py-10 overflow-hidden scroll-mt-12">
          {/* Phong bì thư mở nắp */}
          <RevealBlock>
            <div className="relative mx-auto max-w-md pt-6">
              <div className="mx-auto h-14 w-11/12 rounded-t-3xl bg-gradient-to-r from-[#9A4362] via-[#C87691] to-[#D4839E] shadow-lg" />
              <div className="relative z-10 -mt-9 mx-auto w-10/12 rotate-1 rounded-xl border border-white bg-gradient-to-b from-white to-[#FFF7FA] p-5 text-center shadow-[0_18px_40px_rgba(122,45,73,0.22)] sm:p-6">
                <span className="mx-auto mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#F7DCE4] px-3 py-1 text-[10px] font-light tracking-[0.2em] text-[#9A4362]">
                  <MailOpen className="h-3.5 w-3.5" />
                  THƯ MỜI ĐẶC BIỆT
                </span>
                <h2 lang="en" className="font-display text-2xl sm:text-3xl font-extrabold tracking-wide text-[#9A4362]">
                  CELEBRATION
                </h2>
                <p className="font-handwriting mt-3 text-xl sm:text-2xl leading-relaxed text-[#7E324D]">
                  {texts.celebrationDesc}
                </p>
                <div className="mt-4 flex flex-col items-center gap-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7DCE4] px-3.5 py-1 text-xs font-bold text-[#9A4362]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{texts.celebrationTime}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#7E324D]">
                    <MapPin className="h-3.5 w-3.5 text-[#9A4362]" />
                    <span>{texts.celebrationLocation}</span>
                  </span>
                </div>
                <div className="mt-5 border-t border-dashed border-[#DDA6B8] pt-4">
                  <p className="font-handwriting text-lg font-light text-[#7E324D]">
                    Gửi lời chúc trực tiếp đến Mỹ Lệ nhé!
                  </p>
                  <a
                    href="https://m.me/mlee0112"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9A4362] to-[#C45E82] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#9A4362]/25 transition hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98]"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Gửi lời chúc qua Messenger
                    <Send className="h-4 w-4" />
                  </a>
                  <a
                    href="https://www.facebook.com/mlee0112"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#9A4362] underline decoration-[#C87691]/60 underline-offset-2 transition hover:text-[#6F2F48]"
                  >
                    Xem Facebook của Mỹ Lệ
                  </a>
                </div>
              </div>
              <div className="relative z-20 -mt-5 h-16 w-full rounded-b-2xl bg-gradient-to-t from-[#D4839E] to-[#E298B1] shadow-lg flex items-center justify-center">
                <span className="rounded-full bg-white/95 px-4 py-1 text-xs font-bold text-[#9A4362] shadow-xs">
                  💌 Thiệp Mời Của {texts.name}
                </span>
              </div>
            </div>
          </RevealBlock>

          {/* Polaroid đính ghim hồng */}
          <RevealBlock effect="sticker" delay={140} className="mt-7 flex flex-col items-center">
            <PushPinSVG className="w-8 h-9 -mb-3 z-20" />
            <div className="-rotate-2 bg-white p-2.5 pb-5 shadow-xl w-60 sm:w-64">
              <EditablePhotoSlot
                src={photos.sec9_party}
                label="Ảnh bàn tiệc"
                className="h-44 w-full"
              />
              <p className="font-handwriting mt-2 text-center text-lg font-bold text-[#9A4362]">
                {texts.celebrationLocation}
              </p>
            </div>
          </RevealBlock>

          
        </section>

        <RippedDivider topColor="#F7DCE4" bottomColor="#FFF7FA" flip />

        {/* ==================================================================
            SECTION 10: SỔ LƯU BÚT TƯƠNG TÁC - GỬI LỜI CHÚC & ĐĂNG ẢNH CHO MỸ LỆ
        ================================================================== */}
        <section id="sec-10" className="bg-pink-grid relative px-4 py-11 scroll-mt-12">
          <RevealBlock>
            <div className="text-center mb-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#9A4362] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-xs">
                <Sparkles className="h-3.5 w-3.5" /> Sổ Lưu Bút Sinh Nhật
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#9A4362]">
                GỬI LỜI CHÚC CHO {texts.name}
              </h2>
              <p className="font-handwriting mt-1 text-xl text-[#7E324D]">
                Viết đôi dòng nhắn nhủ và đính kèm một tấm ảnh kỷ niệm thật xinh nhé!
              </p>
            </div>
          </RevealBlock>

          {/* Form viết lời chúc + chọn/nén ảnh */}
          <RevealBlock delay={80}>
            <form
              onSubmit={handleSendWish}
              className="bg-crumpled-paper rounded-3xl p-5 border border-[#9A4362]/20 shadow-xl"
            >
              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-[#9A4362] mb-1">
                    Tên của bạn *
                  </label>
                  <input
                    type="text"
                    value={guestName}
                    maxLength={80}
                    disabled={isSendingWish}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Ví dụ: Ngọc Anh, Hội bạn cấp 3..."
                    className="w-full rounded-xl border border-[#9A4362]/25 bg-white px-3.5 py-2.5 text-sm text-[#4A2030] outline-none transition focus:border-[#9A4362] focus:ring-2 focus:ring-[#9A4362]/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-[#9A4362] mb-1">
                    Lời chúc gửi Mỹ Lệ *
                  </label>
                  <textarea
                    rows={3}
                    value={guestMsg}
                    maxLength={4000}
                    disabled={isSendingWish}
                    onChange={(e) => setGuestMsg(e.target.value)}
                    placeholder="Chúc Mỹ Lệ tuổi mới luôn xinh đẹp, rạng rỡ, hạnh phúc và đạt được mọi ước mơ..."
                    className="w-full rounded-xl border border-[#9A4362]/25 bg-white px-3.5 py-2.5 text-sm text-[#4A2030] outline-none transition focus:border-[#9A4362] focus:ring-2 focus:ring-[#9A4362]/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-[#9A4362] mb-1">
                    Đính kèm ảnh kỷ niệm (tùy chọn)
                  </label>
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#9A4362]/40 bg-[#FFF7FA] px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#9A4362] transition hover:bg-[#F7DCE4]/60 active:scale-[0.99]">
                    <ImageIcon className="h-4 w-4" />
                    <span>{guestPhoto ? 'Đổi ảnh khác' : 'Chọn ảnh từ điện thoại / máy tính'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={isSendingWish}
                      onChange={handleGuestPhotoChange}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Preview ảnh dạng Polaroid nhỏ */}
                {guestPhoto && (
                  <div className="flex items-center gap-3 rounded-2xl bg-white p-2.5 border border-[#9A4362]/15 shadow-xs">
                    <div className="bg-[#FAF6F0] p-1 pb-2.5 shadow-sm border border-gray-100 -rotate-2">
                      <ZoomableImage
                        src={guestPhoto}
                        alt="Ảnh đính kèm"
                        className="h-16 w-16 object-cover"
                      />
                    </div>
                    <div className="flex-1 text-xs text-[#7E324D]">
                      <p className="font-bold text-[#9A4362]">Ảnh đính kèm đã sẵn sàng!</p>
                      <p>Sẽ hiển thị dạng thẻ Polaroid trong thiệp chúc của bạn.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setGuestPhoto('')}
                      className="rounded-full p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSendingWish}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#9A4362] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#9A4362]/30 transition hover:bg-[#823450] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
                >
                  <Send className="h-4 w-4" />
                  <span>{isSendingWish ? 'Đang gửi lời chúc...' : `Gửi thiệp chúc mừng tới ${texts.name}`}</span>
                </button>

                {justSubmitted && (
                  <p className="text-center text-xs font-bold text-[#9A4362]">
                    ✨ Cảm ơn bạn! Lời chúc đã được gửi qua email.
                  </p>
                )}
              </div>
            </form>
          </RevealBlock>

          {/* Bảng trưng bày tất cả lời chúc của mọi người ngay phía dưới */}
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-base sm:text-lg font-extrabold text-[#9A4362] flex items-center gap-2">
                <Heart className="h-4 w-4 fill-current" />
                <span>Lời chúc của mọi người ({guestbook.length})</span>
              </h3>
              <span className="text-[11px] font-semibold text-[#7E324D]/75">
                Chạm ❤️ để thả tim
              </span>
            </div>

            <div className="space-y-4">
              {guestbook.map((item, idx) => (
                <RevealBlock
                  key={item.id}
                  delay={Math.min(idx * 60, 240)}
                  className={`rounded-2xl bg-white p-4 shadow-md border border-[#9A4362]/15 ${
                    idx % 2 === 0 ? '-rotate-[0.5deg]' : 'rotate-[0.5deg]'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-[#F7DCE4] pb-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7DCE4] text-xs font-extrabold text-[#9A4362]">
                        {item.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-sm text-[#9A4362] leading-none">{item.name}</p>
                        <span className="text-[11px] text-gray-400">{item.createdAt}</span>
                      </div>
                    </div>

                    {/* Nút thả tim tương tác */}
                    <button
                      type="button"
                      onClick={() => handleToggleLikeWish(item.id)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition active:scale-90 ${
                        item.liked
                          ? 'bg-[#F7DCE4] text-[#9A4362]'
                          : 'bg-gray-100 text-gray-500 hover:bg-[#FFF5F8]'
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${item.liked ? 'fill-current text-[#9A4362]' : ''}`} />
                      <span>{item.likes || 0}</span>
                    </button>
                  </div>

                  {item.photo && (
                    <div className="mb-3 rounded-lg bg-[#FAF6F0] p-2 pb-4 shadow-inner border border-gray-100">
                      <ZoomableImage
                        src={item.photo}
                        alt={`Ảnh từ ${item.name}`}
                        className="max-h-64 w-full rounded-xs object-cover"
                      />
                    </div>
                  )}

                  <p className="font-handwriting text-xl sm:text-2xl leading-snug text-[#5C2539]">
                    “{item.message}”
                  </p>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        <RippedDivider topColor="#F7DCE4" bottomColor="#A64D6E" />

        {/* ==================================================================
            SECTION 11: THANK YOU! (KẾT THÚC PORTFOLIO)
        ================================================================== */}
        <section id="sec-11" className="bg-berry-grain relative px-5 pt-12 pb-24 text-white overflow-hidden scroll-mt-12">
          {/* Khung viền nơ trắng thanh lịch */}
          <div className="pointer-events-none absolute inset-3.5 rounded-3xl border-2 border-white/45" />

          <RevealBlock className="relative z-10 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <span lang="en" className="bg-[#FAF5EE] px-4 py-1 font-display text-3xl sm:text-4xl font-extrabold text-[#9A4362] -rotate-2 shadow-md">
                THANK
              </span>
              <span lang="en" className="font-display text-3xl sm:text-4xl font-extrabold tracking-wider text-[#FAF5EE] rotate-2">
                YOU!
              </span>
            </div>

            <p className="font-script mt-4 text-3xl text-[#FCE9EF]">
              Cảm ơn tất cả mọi người!
            </p>

            <p className="font-handwriting mt-3 text-xl sm:text-2xl leading-relaxed text-[#FCE9EF]">
              {texts.thankYouDesc}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => {
                  triggerConfetti();
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF5EE] px-6 py-3 text-sm font-bold text-[#9A4362] shadow-lg transition hover:scale-105 active:scale-95"
              >
                <Sparkles className="h-4 w-4" />
                <span>Bắn pháo giấy chúc mừng!</span>
              </button>

              <button
                onClick={() => scrollToSection('sec-1')}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
              >
                <ArrowUp className="h-4 w-4" />
                <span>Quay lại đầu trang</span>
              </button>
            </div>
          </RevealBlock>

          {/* 2 ảnh sticker bé Mỹ Lệ đội nón sinh nhật hai bên */}
          <RevealBlock effect="sticker" delay={140} className="relative z-10 mt-8 flex items-end justify-between gap-3 px-1">
            <EditablePhotoSlot
              src={photos.sec11_kidLeft || photos.sec1_kid}
              label="Bé Mỹ Lệ 1"
              grayscale
              isSticker
              hasHat
              hatVariant="flower"
              hatPosition="-top-8 left-4 -rotate-12"
              className="h-36 w-32 sm:h-44 sm:w-36"
            />

            <EditablePhotoSlot
              src={photos.sec11_kidRight || photos.sec1_kid}
              label="Bé Mỹ Lệ 2"
              grayscale
              isSticker
              hasHat
              hatVariant="flower"
              hatPosition="-top-8 right-4 rotate-12"
              className="h-36 w-32 sm:h-44 sm:w-36"
            />
          </RevealBlock>

          <p lang="en" className="font-handwriting relative z-10 mt-6 text-center text-xl text-[#FCE9EF]/90">
            @birthday.{texts.name.toLowerCase().replace(/\s+/g, '')}
          </p>
        </section>
      </main>

      {/* ====================================================================
          ICON NỔI PHÁT NHẠC & CÀI ĐẶT NHẠC NỀN (FLOATING MUSIC PLAYER)
      ==================================================================== */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5 rounded-full bg-white/95 p-1.5 shadow-[0_8px_28px_rgba(154,67,98,0.38)] border border-[#9A4362]/25 backdrop-blur-md">
        <button
          onClick={toggleMusic}
          title={isPlayingMusic ? 'Tạm dừng nhạc' : 'Phát nhạc chúc mừng'}
          className="flex items-center gap-2 rounded-full bg-[#9A4362] px-3 py-2 text-white transition hover:bg-[#823450] active:scale-95"
        >
          <div className={`relative flex h-6 w-6 items-center justify-center rounded-full bg-white/20 ${isPlayingMusic ? 'animate-spin-disc' : ''}`}>
            <Music className="h-3.5 w-3.5" />
          </div>
          <span className="max-w-[95px] sm:max-w-[120px] truncate text-xs font-bold">
            {isPlayingMusic ? customTrackName : 'Bật nhạc'}
          </span>
          {isPlayingMusic ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>

        <button
          onClick={() => setMusicModalOpen(true)}
          title="Đổi bài nhạc & âm lượng"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7DCE4] text-[#9A4362] transition hover:bg-[#9A4362] hover:text-white"
        >
          <Settings className="h-4 w-4" />
        </button>
      </div>

      {/* ====================================================================
          MODAL CHỈNH NHẠC NỀN
      ==================================================================== */}
      {musicModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div className="max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl border border-[#F7DCE4]">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2 text-[#9A4362]">
                <Music className="h-5 w-5" />
                <h3 className="font-display text-lg font-extrabold">Tùy chỉnh Nhạc Nền</h3>
              </div>
              <button
                onClick={() => setMusicModalOpen(false)}
                className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm">
              {/* Thanh chỉnh âm lượng */}
              <div className="rounded-2xl bg-[#FFF7FA] p-3.5 border border-[#F7DCE4]">
                <div className="flex items-center justify-between text-xs font-bold text-[#9A4362] mb-2">
                  <span className="flex items-center gap-1.5">
                    {volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    Âm lượng phát nhạc
                  </span>
                  <span>{Math.round(volume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-full accent-[#9A4362] cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <p className="font-bold text-[#4A2030]">🎵 Bài hát trong thư viện</p>
                {SOUND_TRACKS.length ? SOUND_TRACKS.map((track) => (
                  <button
                    key={track.src}
                    type="button"
                    onClick={() => handleSelectTrack(track)}
                    className={`w-full cursor-pointer rounded-2xl border-2 p-3.5 text-left transition ${
                      musicMode === 'custom' && customAudioUrl === track.src
                        ? 'border-[#9A4362] bg-[#FFF5F8]'
                        : 'border-gray-200 hover:border-[#9A4362]/40'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="break-words font-bold text-[#9A4362]">🎵 {track.name}</span>
                      {musicMode === 'custom' && customAudioUrl === track.src && (
                        <Check className="h-4 w-4 shrink-0 text-[#9A4362]" />
                      )}
                    </span>
                    {track.startSeconds > 0 && (
                      <span className="mt-1 block text-xs text-gray-500">
                        Phát từ giây {Math.floor(track.startSeconds / 60)}:{String(track.startSeconds % 60).padStart(2, '0')}.
                      </span>
                    )}
                  </button>
                )) : (
                  <p className="rounded-2xl border border-dashed border-gray-300 p-3.5 text-xs text-gray-500">
                    Chưa có bài hát. Thêm file âm thanh vào src/assets/sound để hiển thị tại đây.
                  </p>
                )}
              </div>

              {/* Lựa chọn 2: Hộp nhạc tích hợp */}
              <div
                onClick={() => {
                  if (audioRef.current) audioRef.current.pause();
                  setMusicMode('musicbox');
                  setCustomTrackName('Happy Birthday (Hộp Nhạc)');
                  musicBoxRef.current?.start();
                  setIsPlayingMusic(true);
                }}
                className={`cursor-pointer rounded-2xl border-2 p-3.5 transition ${
                  musicMode === 'musicbox'
                    ? 'border-[#9A4362] bg-[#FFF5F8]'
                    : 'border-gray-200 hover:border-[#9A4362]/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#9A4362]">🎵 Giai điệu Hộp Nhạc có sẵn</span>
                  {musicMode === 'musicbox' && <Check className="h-4 w-4 text-[#9A4362]" />}
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Nhạc chuông Happy Birthday dịu dàng tích hợp sẵn, luôn phát mượt không cần mạng.
                </p>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL BỘ SƯU TẬP ẢNH CỦA MỸ LỆ (QUẢN LÝ TOÀN BỘ ẢNH)
      ==================================================================== */}
      {studioOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-5 backdrop-blur-xs">
          <div className="flex max-h-[88dvh] w-full max-w-xl flex-col rounded-3xl bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between bg-[#9A4362] px-5 py-4 text-white">
              <div>
                <h3 className="font-display text-base sm:text-lg font-extrabold">
                  Ảnh Của Mỹ Lệ
                </h3>
                <p className="text-xs text-white/85">
                  Ảnh được quản lý thủ công trong mã nguồn.
                </p>
              </div>
              <button
                onClick={() => setStudioOpen(false)}
                className="rounded-full bg-white/20 p-1.5 text-white hover:bg-white/30"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
              {/* Chỉnh nhanh tên & thông tin tiệc */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl bg-[#FFF7FA] p-3.5 border border-[#F7DCE4]">
                <div>
                  <label className="block text-xs font-bold text-[#9A4362] mb-1">Tên nhân vật chính</label>
                  <input
                    type="text"
                    value={texts.name}
                    onChange={(e) => handleTextChange('name', e.target.value)}
                    className="w-full rounded-lg border border-[#9A4362]/25 bg-white px-3 py-1.5 text-sm font-bold text-[#4A2030]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#9A4362] mb-1">Địa điểm tiệc (Mục 9)</label>
                  <input
                    type="text"
                    value={texts.celebrationLocation}
                    onChange={(e) => handleTextChange('celebrationLocation', e.target.value)}
                    className="w-full rounded-lg border border-[#9A4362]/25 bg-white px-3 py-1.5 text-sm text-[#4A2030]"
                  />
                </div>
              </div>

              {/* Lưới toàn bộ khung ảnh */}
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#9A4362] mb-3">
                  Tất cả vị trí ảnh trên thiệp:
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { key: 'sec1_now', title: '1. Mở đầu: Hiện tại' },
                    { key: 'sec1_now2', title: '1. Mở đầu: Hiện tại 2' },
                    { key: 'sec1_kid', title: '1. Mở đầu: Hồi bé' },
                    { key: 'sec2_polaroid1', title: '2. Sổ tay: Quà xinh' },
                    { key: 'sec2_polaroid2', title: '2. Sổ tay: Bánh nến' },
                    { key: 'sec2_sticker', title: '2. Sổ tay: Sticker' },
                    { key: 'sec3_center', title: '3. Tính cách: Chân dung' },
                    { key: 'sec4_mem1', title: '4. Kỷ niệm #1' },
                    { key: 'sec4_mem2', title: '4. Kỷ niệm #2' },
                    { key: 'sec4_mem3', title: '4. Kỷ niệm #3' },
                    { key: 'sec4_mem4', title: '4. Kỷ niệm #4' },
                    { key: 'sec5_portrait', title: '5. Sách lời chúc' },
                    { key: 'sec6_trad1', title: '6. Nghi thức: Bánh' },
                    { key: 'sec6_trad2', title: '6. Nghi thức: Outfit' },
                    { key: 'sec8_ahead', title: '8. Tương lai: Tuổi mới' },
                    { key: 'sec9_party', title: '9. Tiệc mừng: Bàn tiệc' },
                    { key: 'sec11_kidLeft', title: '11. Thank You: Bé trái' },
                    { key: 'sec11_kidRight', title: '11. Thank You: Bé phải' }
                  ].map((item) => (
                    <div key={item.key} className="flex flex-col">
                      <span className="text-[11px] font-semibold text-gray-600 mb-1 truncate">
                        {item.title}
                      </span>
                      <EditablePhotoSlot
                        src={photos[item.key]}
                        label={item.title}
                        className="h-24 w-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t border-gray-100 bg-gray-50 px-5 py-3">
              <button
                onClick={() => setStudioOpen(false)}
                className="rounded-full bg-[#9A4362] px-5 py-2 text-xs font-bold text-white shadow"
              >
                Hoàn tất
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}