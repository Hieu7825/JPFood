import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

export const translations = {
  ja: {
    // Navbar
    home: "ホーム",
    search: "検索",
    ranking: "ランキング",
    column: "コラム",
    login: "ログイン",
    register: "新規登録",
    logout: "ログアウト",
    storeManage: "店舗管理",
    myPage: "マイページ",
    searchPlaceholder: "エリア、料理名で検索...",

    // Home
    heroTitle: "ハノイで最高の",
    heroTitle2: "ベトナム料理を見つけよう",
    heroSubtitle:
      "日本人の口に合う、清潔で美味しいレストランだけを厳選しました。接待や出張でも安心です。",
    searchBtn: "検索する",
    popularTags: "人気の検索キーワード:",
    categoryTitle: "料理カテゴリー",
    categorySub: "気分に合わせて選びましょう",
    recommendTitle: "日本人駐在員のおすすめ",
    recommendSub: "衛生面や日本語対応で評価の高いレストラン",
    viewMore: "もっと見る",
    noData: "レストランデータがまだありません",

    // Search
    filterTitle: "フィルター",
    filterClear: "クリア",
    safetyStandard: "安心基準",
    certified: "衛生認証取得済み",
    jpMenu: "日本語メニューあり",
    jpComm: "日本語でコミュニケーション可",
    category: "カテゴリー",
    purpose: "用途",
    entertainment: "接待向け（個室あり）",
    casual: "カジュアル・一人飯",
    sortBy: "並び替え",
    recommended: "おすすめ順",
    highRating: "評価が高い順",
    nearest: "現在地から近い順",
    applyFilter: "適用する",
    searchResult: "の検索結果",
    allStores: "すべての店舗",
    noResult: "条件に一致する店舗が見つかりません",
    noResultSub: "フィルターを変更してお試しください",
    loading: "読み込み中...",

    // Restaurant Detail
    bookNow: "予約する",
    bookSub: "このお店はオンライン予約が可能です",
    omakase: "おまかせコース",
    proceedBook: "予約手続きへ進む",
    bookNote: "即時予約ではありません。店舗からの確認をもって確定します。",
    openGMaps: "Google Mapsで開く",
    recommended_menu: "日本人へのおすすめメニュー",
    noMenu: "メニュー情報がまだありません",
    reviews: "口コミ・評価",
    jpReviews: "日本人レビュー",
    readAllReviews: "すべてのレビューを読む",
    spicy: "辛さ",
    cashOnly: "現金のみ",
    openHours: "営業時間",
    phone: "電話番号",
    budget: "予算",
    hygienic: "衛生認証（市指定）",
    jpMenuBadge: "日本語メニューあり",
    jpStaff: "日本語対応スタッフ在籍",

    // Booking
    bookingForm: "予約フォーム",
    selectDate: "日付を選択",
    selectTime: "時間を選択",
    partySize: "人数",
    courseSelect: "コース選択",
    omakaseCourse: "お任せコース（飲み物込み）",
    omakaseDesc:
      "接待や懇親会に最適。人気のベトナム料理を集めたセットメニューです。",
    seatOnly: "席のみ予約",
    seatOnlyDesc: "メニューはご来店時に店舗でお決めいただけます。",
    specialRequest: "特別なご要望（任意）",
    requestNote: "予約内容",
    totalEst: "概算合計",
    sendRequest: "予約リクエストを送信",
    sending: "送信中...",
    bookingNote:
      "こちらはリクエスト予約です。店舗から確定の連絡にて予約完了となります。",
    today: "今日",
    tomorrow: "明日",

    // Login/Register
    loginTitle: "ログイン",
    emailLabel: "メールアドレス",
    passwordLabel: "パスワード",
    forgotPassword: "お忘れですか？",
    loginBtn: "ログイン",
    loggingIn: "ログイン中...",
    orLogin: "または他の方法でログイン",
    googleLogin: "Google でログイン",
    noAccount: "アカウントをお持ちでない場合は",
    registerLink: "新規登録",
    registerTitle: "アカウントを作成する",
    nameLabel: "お名前",
    confirmPass: "パスワード確認",
    registerBtn: "新規登録",
    registering: "登録中...",
    orRegister: "または",
    googleRegister: "Google で登録",
    hasAccount: "すでにアカウントをお持ちですか？",
    loginLink: "ログイン",
  },

  vi: {
    // Navbar
    home: "Trang chủ",
    search: "Tìm kiếm",
    ranking: "Xếp hạng",
    column: "Bài viết",
    login: "Đăng nhập",
    register: "Đăng ký",
    logout: "Đăng xuất",
    storeManage: "Quản lý quán",
    myPage: "Trang cá nhân",
    searchPlaceholder: "Khu vực, tên món ăn...",

    // Home
    heroTitle: "Tìm nhà hàng",
    heroTitle2: "Việt Nam tốt nhất tại Hà Nội",
    heroSubtitle:
      "Chỉ những nhà hàng sạch sẽ, ngon miệng phù hợp với khẩu vị Nhật Bản. An tâm cho tiếp khách và công tác.",
    searchBtn: "Tìm kiếm",
    popularTags: "Từ khóa phổ biến:",
    categoryTitle: "Danh mục món ăn",
    categorySub: "Chọn theo sở thích của bạn",
    recommendTitle: "Được người Nhật đề xuất",
    recommendSub: "Nhà hàng được đánh giá cao về vệ sinh và hỗ trợ tiếng Nhật",
    viewMore: "Xem thêm",
    noData: "Chưa có dữ liệu nhà hàng",

    // Search
    filterTitle: "Bộ lọc",
    filterClear: "Xóa",
    safetyStandard: "Tiêu chuẩn an toàn",
    certified: "Có chứng nhận vệ sinh",
    jpMenu: "Có thực đơn tiếng Nhật",
    jpComm: "Có thể giao tiếp tiếng Nhật",
    category: "Danh mục",
    purpose: "Mục đích",
    entertainment: "Tiếp khách (có phòng riêng)",
    casual: "Thường ngày / Ăn một mình",
    sortBy: "Sắp xếp",
    recommended: "Đề xuất",
    highRating: "Đánh giá cao nhất",
    nearest: "Gần nhất",
    applyFilter: "Áp dụng",
    searchResult: "kết quả tìm kiếm",
    allStores: "Tất cả nhà hàng",
    noResult: "Không tìm thấy nhà hàng phù hợp",
    noResultSub: "Hãy thay đổi bộ lọc và thử lại",
    loading: "Đang tải...",

    // Restaurant Detail
    bookNow: "Đặt bàn",
    bookSub: "Nhà hàng này hỗ trợ đặt bàn trực tuyến",
    omakase: "Set menu omakase",
    proceedBook: "Tiến hành đặt bàn",
    bookNote:
      "Đây không phải đặt bàn tức thì. Xác nhận sau khi nhà hàng phê duyệt.",
    openGMaps: "Mở Google Maps",
    recommended_menu: "Món ăn được đề xuất cho người Nhật",
    noMenu: "Chưa có thông tin thực đơn",
    reviews: "Đánh giá & Nhận xét",
    jpReviews: "Đánh giá từ người Nhật",
    readAllReviews: "Xem tất cả đánh giá",
    spicy: "Độ cay",
    cashOnly: "Chỉ tiền mặt",
    openHours: "Giờ mở cửa",
    phone: "Điện thoại",
    budget: "Ngân sách",
    hygienic: "Chứng nhận vệ sinh (Thành phố)",
    jpMenuBadge: "Có thực đơn tiếng Nhật",
    jpStaff: "Có nhân viên nói tiếng Nhật",

    // Booking
    bookingForm: "Form đặt bàn",
    selectDate: "Chọn ngày",
    selectTime: "Chọn giờ",
    partySize: "Số người",
    courseSelect: "Chọn gói",
    omakaseCourse: "Set menu omakase (bao gồm đồ uống)",
    omakaseDesc:
      "Phù hợp tiếp khách. Set menu tổng hợp các món Việt Nam nổi tiếng.",
    seatOnly: "Chỉ đặt chỗ",
    seatOnlyDesc: "Bạn có thể gọi món tại nhà hàng khi đến.",
    specialRequest: "Yêu cầu đặc biệt (tùy chọn)",
    requestNote: "Chi tiết đặt bàn",
    totalEst: "Tổng ước tính",
    sendRequest: "Gửi yêu cầu đặt bàn",
    sending: "Đang gửi...",
    bookingNote: "Đây là đặt bàn theo yêu cầu. Hoàn tất khi nhà hàng xác nhận.",
    today: "Hôm nay",
    tomorrow: "Ngày mai",

    // Login/Register
    loginTitle: "Đăng nhập",
    emailLabel: "Email",
    passwordLabel: "Mật khẩu",
    forgotPassword: "Quên mật khẩu?",
    loginBtn: "Đăng nhập",
    loggingIn: "Đang đăng nhập...",
    orLogin: "Hoặc đăng nhập bằng",
    googleLogin: "Đăng nhập với Google",
    noAccount: "Chưa có tài khoản?",
    registerLink: "Đăng ký",
    registerTitle: "Tạo tài khoản",
    nameLabel: "Họ tên",
    confirmPass: "Xác nhận mật khẩu",
    registerBtn: "Đăng ký",
    registering: "Đang đăng ký...",
    orRegister: "Hoặc",
    googleRegister: "Đăng ký với Google",
    hasAccount: "Đã có tài khoản?",
    loginLink: "Đăng nhập",
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem("lang") || "ja");

  const changeLang = (code) => {
    setLang(code);
    localStorage.setItem("lang", code);
  };

  const t = (key) =>
    translations[lang]?.[key] || translations["ja"][key] || key;

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
