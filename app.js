// Muxu 沐序工作室 — RWD 選單、4 語系切換 (繁中/EN/한국어/日本語)、項目同步與需求表單

const I18N = {
  zh: {
    htmlLang: "zh-Hant",
    pageTitle: "Muxu 沐序工作室｜場地空間 × 平面設計 × 印刷整合服務",
    brandSub: "沐序工作室",
    navSpace: "場地空間",
    navEquip: "清單與平面圖",
    navDesign: "設計項目",
    navPrint: "印刷商品",
    navForm: "需求表單",
    eyebrow: "ORDER · COLLISION · REBIRTH ｜ 秩序・碰撞・新生",
    heroTitle: "設計 × 印刷 × 場地<br />一站式策展與創作空間",
    heroDesc: "位於台北信義區近捷運麟光站，Muxu 提供 1F + B1 雙層彈性展演場地與選購飲品外燴，更整合線上平面設計與印刷輸出服務——從螢幕完稿到現場佈置落地，單一窗口為您一次備妥。",
    heroBtn1: "填寫整合需求與場勘預約",
    heroBtn2: "瀏覽場地與設備清單",
    stat1: "雙層多功能空間",
    stat2Num: "20–40 人",
    stat2: "建議活動容納人數",
    stat3Num: "3 合 1",
    stat3: "設計・印刷・場租統合",
    stat4Num: "4 分鐘",
    stat4: "捷運麟光站步行距離",
    heroNoteTitle: "整合優惠提示：",
    heroNoteBody: "同時選購「場地租借 + 設計服務 + 印刷製作」三合一方案，即享專屬組合折扣與成品直達現場免運交付。",
    spaceTitle: "場地空間介紹",
    spaceSub: "適合偶像生日應援（生咖）、個人作品展、小型市集、講座工作坊與品牌快閃聚會。",
    spaceC1Title: "交通位置與空間規模",
    addrLabel: "地址：",
    addrVal: "臺北市信義區和平東路三段391巷13號 1F 與 B1",
    mrtLabel: "交通：",
    mrtVal: "捷運文湖線「麟光站」步行約 4 分鐘",
    capLabel: "容納人數：",
    capVal: "約 20–40 人（可依展演與動線彈性調整）",
    igLabel: "現場照片與最新檔期：",
    igPrefix: "請參閱官方 Instagram 主頁",
    spaceC2Title: "雙層空間機能分區",
    f1ZoneLabel: "1F 展演與對外展示區：",
    f1ZoneDesc: "具備採光落地窗（可另洽詢客製窗貼）、20 組畫軌吊繩展示牆、投影機與復古電視設備，適合主視覺打卡與作品陳列。",
    b1ZoneLabel: "B1 交流與工作坊區：",
    b1ZoneDesc: "配置折疊桌椅組、懶人沙發與坐墊，搭配白板磁鐵牆與藍牙音響，適合座談分享、應援物整理或休憩交流。",
    spaceC3Title: "活動飲品外燴（可視需求選購）",
    cater1Label: "客製搭配：",
    cater1Desc: "依活動人數與主題提供飲品外燴服務，省去主辦方自行訂購與搬運飲料的困擾。",
    cater2Label: "整合加值：",
    cater2Desc: "可搭配 Muxu 設計與印刷服務製作「活動專屬杯套」與「飲品標籤貼紙」，提升整體活動儀式感。",
    equipTitle: "場地租借清單與平面圖",
    equipSub: "完整附帶硬體設備與基礎佈置工具（資料同步自 @muxu.tw 社群主頁公告）。",
    tab1f: "1F 展演空間（清單與平面圖）",
    tabB1: "B1 互動空間（清單與平面圖）",
    f1ListTitle: "1F 設備與佈置工具清單",
    eq1: "折疊桌 × 5", eq2: "圓椅 × 20", eq3: "折疊椅 × 2", eq4: "投影機 × 1",
    eq5: "藍牙音響 × 1", eq6: "復古電視機（含攝影機）× 1", eq7: "畫軌吊繩 × 20 組",
    eq8: "剪刀 / 紙膠帶", eq9: "白色萬用黏土", eq10: "延長線數條", eq11: "落地窗（可另洽客製窗貼）",
    f1Note: "※ 實際現場細節、最新價目表與租借規範，可點擊前往",
    f1PlanTitle: "1F 空間配置示意平面圖",
    svgWin: "落地窗（可客製窗貼）", svgEnt: "1F 入口", svgRail: "畫軌吊繩展示牆（20組）",
    svgMainZone: "彈性展演 / 市集桌椅區", svgMainSub: "折疊桌×5 · 圓椅×20 · 折疊椅×2",
    svgProj: "投影機 & 音響區", svgTv: "復古電視 & 攝影機", svgToB1: "往 B1 樓梯 ↓",
    b1ListTitle: "B1 設備與佈置工具清單",
    bq1: "折疊桌椅一組", bq2: "懶人沙發 × 2", bq3: "坐墊 × 4", bq4: "藍牙音響 × 1", bq5: "白板筆數支", bq6: "磁鐵數個",
    b1Note: "※ B1 適合作為小型講座、粉絲交流休憩區、工作坊或備品整理空間，與 1F 動線串聯。",
    b1PlanTitle: "B1 空間配置示意平面圖",
    svgTo1F: "往 1F 樓梯 ↑", svgLounge: "沙發與交流休憩區", svgLoungeSub: "懶人沙發×2 · 坐墊×4",
    svgWork: "工作坊 / 桌椅區", svgWorkSub: "折疊桌椅組 · 藍牙音響", svgBoard: "白板筆 & 磁鐵互動牆",
    designTitle: "設計服務項目選單",
    designSub: "點擊下方項目即可直接加入您的整合需求清單（以下為灰色極簡示意圖示）。",
    d1Title: "活動主視覺海報設計", d1Desc: "含展覽／應援主視覺排版，可延伸社群宣傳圖尺寸。",
    d2Title: "明信片／入場小卡設計", d2Desc: "雙面視覺與資訊排版，適合入場禮、應援紀念卡。",
    d3Title: "1F 落地窗貼客製設計", d3Desc: "依 Muxu 1F 落地窗實際比例設計，打造門面打卡焦點。",
    d4Title: "飲品杯套／貼紙設計", d4Desc: "搭配活動飲品外燴選購，強化主題一致性的應援配件。",
    d5Title: "客製化周邊商品設計", d5Desc: "壓克力立牌、徽章、吊飾或帆布袋等活動販售／贈品設計。",
    d6Title: "作品集／紀念冊排版", d6Desc: "適合展覽結束後留存紀念或創作者個人作品集編排。",
    printTitle: "印刷商品項目",
    printSub: "設計完稿直接轉入印製並品檢，活動當日成品直達 Muxu 現場備妥（以下為灰色極簡示意圖示）。",
    p1Title: "大圖海報輸出", p1Desc: "A1 / A2 / B2 規格，精準對齊 1F 畫軌吊掛尺寸，免自行搬運。",
    p2Title: "明信片／應援小卡印製", p2Desc: "提供象牙卡、美術紙與霧面／局部上光等紙質選擇，少量可印。",
    p3Title: "落地窗貼輸出與施工", p3Desc: "專業透視／霧面窗貼輸出，活動前協助張貼完成、免除氣泡失誤。",
    p4Title: "客製杯套／標籤貼紙印製", p4Desc: "搭配活動外燴飲品直接套用，或作為現場打卡贈品。",
    p5Title: "客製周邊小量製作", p5Desc: "壓克力立牌、圓形徽章、酷卡套組等，支援展覽後加印服務。",
    btnAdd: "+ 加入需求清單",
    btnAdded: "✓ 已加入需求清單",
    catDesign: "設計",
    catPrint: "印刷",
    formTitle: "客戶整體需求表單與場勘預約",
    formSub: "填寫基本資訊與需求項目，我們將為您提供快速報價試算與線下場勘諮詢安排。",
    pickedLabel: "已從上方選單加入的設計／印刷項目",
    pickedEmpty: "尚未點選特定設計或印刷項目，您可於上方點擊卡片或直接於下方勾選需求。",
    lblName: "聯絡人姓名 / 稱呼", phName: "例如：林小姐 / 應援站主辦",
    lblEmail: "電子郵件 Email",
    lblSocial: "Instagram 帳號 / LINE ID（選填）", phSocial: "方便快速傳送平面圖與報價單",
    lblEventType: "活動內容 / 專案類型",
    optType0: "請選擇活動或委託類型",
    optType1: "偶像生日應援（生咖）", optType2: "個人作品展 / 小型展覽",
    optType3: "小型市集 / 品牌快閃", optType4: "講座 / 工作坊 / 私人聚會",
    optType5: "僅線上設計與印刷委託（無場地需求）",
    lblEventDate: "預計活動日期 / 交件區間",
    lblGuests: "預計參與人數",
    optGuest1: "20 人以下", optGuest2: "20–40 人（建議規模）", optGuest3: "純線上製作無現場活動",
    lblServices: "服務需求選擇（可複選，同時選取場地＋設計＋印刷享組合優惠）",
    srvVenue: "線下場地租借（1F + B1）",
    srvCatering: "活動飲品外燴（選購）",
    srvDesign: "線上平面設計服務",
    srvPrinting: "印刷製作與現場交付",
    visitTitle: "線下場勘諮詢預約",
    lblVisitNeed: "是否需要預約現場場勘與面對面諮詢？",
    optVisitYes: "是，希望預約線下場勘（臺北市信義區）",
    optVisitNo: "否，先提供線上報價與諮詢即可",
    lblVisitDate: "希望場勘日期",
    lblVisitSlot: "希望場勘時段",
    optSlot1: "平日下午（13:00–17:00）", optSlot2: "平日晚間（18:00–20:30）", optSlot3: "假日時段（另行協調）",
    lblNotes: "活動內容說明與其他需求備註",
    phNotes: "簡述您的展覽主題、預算區間、預計印製數量或飲品外燴需求...",
    btnSubmit: "送出整合需求表單",
    btnReset: "清除重填",
    resTitle: "✓ 已建立您的 Muxu 整合需求摘要",
    resBundle: "符合「設計 × 印刷 × 場地」三合一組合優惠",
    btnCopy: "複製需求摘要",
    btnCopied: "✓ 已複製到剪貼簿",
    btnSendIg: "前往 @muxu.tw IG 私訊傳送 ↗",
    footerAddr: "臺北市信義區和平東路三段391巷13號 1F / B1（近捷運麟光站）",
    backToTop: "回到頂端 ↑",
    alertService: "請至少勾選一項「服務需求選擇」。",
    sumHeader: "【Muxu 沐序工作室｜整合需求單】",
    sumContact: "聯絡人", sumEmail: "Email", sumSocial: "IG / LINE", sumType: "活動類型",
    sumDate: "預計日期", sumGuests: "人數", sumServices: "勾選服務", sumItems: "指定設計／印刷項目",
    sumVisit: "線下場勘預約", sumNotes: "補充備註", sumNone: "無", sumUnset: "彈性 / 待討論", sumNoItems: "尚未指定細項"
  },

  en: {
    htmlLang: "en",
    pageTitle: "Muxu Studio | Venue Rental × Graphic Design × Printing",
    brandSub: "Muxu Studio",
    navSpace: "Space",
    navEquip: "Inventory & Plan",
    navDesign: "Design",
    navPrint: "Printing",
    navForm: "Inquiry",
    eyebrow: "ORDER · COLLISION · REBIRTH",
    heroTitle: "Design × Printing × Venue<br />All-in-One Creative Space",
    heroDesc: "Located 4 mins from MRT Linguang Station in Xinyi, Taipei. Muxu offers a 2-floor exhibition space (1F + B1), optional beverage catering, and integrated graphic design & printing—delivered directly to your event.",
    heroBtn1: "Request Quote & Site Visit",
    heroBtn2: "View Space & Equipment",
    stat1: "Two-Floor Flexible Space",
    stat2Num: "20–40 ppl",
    stat2: "Recommended Capacity",
    stat3Num: "3-in-1",
    stat3: "Design · Print · Venue",
    stat4Num: "4 mins",
    stat4: "Walk from MRT Linguang",
    heroNoteTitle: "Bundle Offer: ",
    heroNoteBody: "Combine Venue Rental + Graphic Design + Printing to enjoy exclusive bundle discounts and direct on-site print delivery.",
    spaceTitle: "Space Overview",
    spaceSub: "Ideal for idol birthday cafés, solo exhibitions, mini markets, workshops, and brand pop-ups.",
    spaceC1Title: "Location & Capacity",
    addrLabel: "Address: ", addrVal: "1F & B1, No. 13, Ln. 391, Sec. 3, Heping E. Rd., Xinyi Dist., Taipei",
    mrtLabel: "Transit: ", mrtVal: "4-min walk from MRT Linguang Station (Wenhu Line)",
    capLabel: "Capacity: ", capVal: "Approx. 20–40 guests (flexible layout)",
    igLabel: "Photos & Availability: ", igPrefix: "Visit our official Instagram",
    spaceC2Title: "Two-Floor Layout",
    f1ZoneLabel: "1F Exhibition & Display Zone: ",
    f1ZoneDesc: "Floor-to-ceiling window (custom window decals available), 20 gallery hanging rails, projector, and retro TV setup for main visuals.",
    b1ZoneLabel: "B1 Lounge & Workshop Zone: ",
    b1ZoneDesc: "Folding table & chairs, beanbags, floor cushions, Bluetooth speaker, and magnetic whiteboard wall for talks and prep.",
    spaceC3Title: "Event Beverage Catering (Optional)",
    cater1Label: "Custom Pairing: ", cater1Desc: "Tailored drink catering based on guest count and theme—no need to coordinate external deliveries.",
    cater2Label: "Print Integration: ", cater2Desc: "Pair with custom cup sleeves and drink stickers designed & printed in-house for a cohesive experience.",
    equipTitle: "Equipment List & Floor Plan",
    equipSub: "Full hardware and setup tools included (synced with @muxu.tw Instagram).",
    tab1f: "1F Exhibition Space",
    tabB1: "B1 Lounge Space",
    f1ListTitle: "1F Equipment & Setup Tools",
    eq1: "Folding Tables × 5", eq2: "Round Stools × 20", eq3: "Folding Chairs × 2", eq4: "Projector × 1",
    eq5: "Bluetooth Speaker × 1", eq6: "Retro TV (w/ Camera) × 1", eq7: "Gallery Hanging Rails × 20",
    eq8: "Scissors / Masking Tape", eq9: "White Blu-Tack", eq10: "Extension Cords", eq11: "Window (Custom Decals Optional)",
    f1Note: "※ For live photos, pricing & rules, please check",
    f1PlanTitle: "1F Floor Plan Schematic",
    svgWin: "Window (Custom Decal)", svgEnt: "1F Entrance", svgRail: "Hanging Rail Wall (20 sets)",
    svgMainZone: "Flexible Display / Market Zone", svgMainSub: "Tables×5 · Stools×20 · Chairs×2",
    svgProj: "Projector & Audio", svgTv: "Retro TV & Camera", svgToB1: "Stairs to B1 ↓",
    b1ListTitle: "B1 Equipment & Setup Tools",
    bq1: "Folding Table & Chair Set", bq2: "Beanbags × 2", bq3: "Floor Cushions × 4", bq4: "Bluetooth Speaker × 1", bq5: "Whiteboard Markers", bq6: "Magnets",
    b1Note: "※ B1 is ideal for workshops, fan lounges, small talks, or backstage prep.",
    b1PlanTitle: "B1 Floor Plan Schematic",
    svgTo1F: "Stairs to 1F ↑", svgLounge: "Lounge & Sofa Area", svgLoungeSub: "Beanbags×2 · Cushions×4",
    svgWork: "Workshop / Table Area", svgWorkSub: "Table Set · Bluetooth Audio", svgBoard: "Whiteboard & Magnet Wall",
    designTitle: "Design Services Menu",
    designSub: "Click any card below to add it to your integrated inquiry list.",
    d1Title: "Event Key Visual Poster Design", d1Desc: "Exhibition or birthday café poster layout with social media resize options.",
    d2Title: "Postcard & Entry Card Design", d2Desc: "Double-sided layout for admission gifts and fan keepsakes.",
    d3Title: "1F Custom Window Decal Design", d3Desc: "Tailored to Muxu's 1F window dimensions for an eye-catching storefront.",
    d4Title: "Drink Cup Sleeve & Sticker Design", d4Desc: "Matches optional beverage catering for a cohesive event theme.",
    d5Title: "Custom Merchandise Design", d5Desc: "Acrylic stands, badges, keychains, or tote bags for event sales/gifts.",
    d6Title: "Portfolio & Zine Layout", d6Desc: "Post-event commemorative booklet or personal artist portfolio layout.",
    printTitle: "Printing Products",
    printSub: "Direct-to-print from final artwork, quality-checked and ready at the venue on event day.",
    p1Title: "Large Format Poster Printing", p1Desc: "A1 / A2 / B2 sizes aligned with 1F hanging rails—zero transport hassle.",
    p2Title: "Postcard & Photo Card Printing", p2Desc: "Ivory card, fine art paper, matte/spot UV finishes; small batches welcome.",
    p3Title: "Window Decal Print & Install", p3Desc: "Professional perforated or matte vinyl installed before your event.",
    p4Title: "Custom Cup Sleeves & Stickers", p4Desc: "Ready to pair with beverage catering or as check-in giveaways.",
    p5Title: "Small-Batch Custom Merch", p5Desc: "Acrylic stands, pin badges, and card sets with easy post-event reprints.",
    btnAdd: "+ Add to Inquiry",
    btnAdded: "✓ Added",
    catDesign: "Design",
    catPrint: "Print",
    formTitle: "Integrated Inquiry & Site Visit Booking",
    formSub: "Submit your project details for a fast quote and optional in-person site visit.",
    pickedLabel: "Selected Design & Printing Items",
    pickedEmpty: "No specific items selected yet. Click cards above or check services below.",
    lblName: "Contact Name", phName: "e.g., Alex / Event Organizer",
    lblEmail: "Email Address",
    lblSocial: "Instagram / LINE ID (Optional)", phSocial: "For quick floor plan & quote sharing",
    lblEventType: "Event / Project Type",
    optType0: "Select project type",
    optType1: "Idol Birthday Café / Fan Event", optType2: "Solo Exhibition / Mini Gallery",
    optType3: "Mini Market / Brand Pop-up", optType4: "Talk / Workshop / Private Party",
    optType5: "Online Design & Printing Only (No Venue)",
    lblEventDate: "Target Event / Delivery Date",
    lblGuests: "Estimated Guests",
    optGuest1: "Under 20 guests", optGuest2: "20–40 guests (Recommended)", optGuest3: "Online order only",
    lblServices: "Services Needed (Check Venue + Design + Print for bundle discount)",
    srvVenue: "Venue Rental (1F + B1)",
    srvCatering: "Event Beverage Catering (Optional)",
    srvDesign: "Online Graphic Design",
    srvPrinting: "Printing & On-Site Delivery",
    visitTitle: "Offline Site Visit & Consultation",
    lblVisitNeed: "Would you like to book an in-person site visit?",
    optVisitYes: "Yes, book a site visit (Xinyi Dist., Taipei)",
    optVisitNo: "No, online quote & consultation only",
    lblVisitDate: "Preferred Visit Date",
    lblVisitSlot: "Preferred Time Slot",
    optSlot1: "Weekday Afternoon (13:00–17:00)", optSlot2: "Weekday Evening (18:00–20:30)", optSlot3: "Weekend (By arrangement)",
    lblNotes: "Event Details & Notes",
    phNotes: "Share your theme, budget range, print quantities, or catering preferences...",
    btnSubmit: "Generate Inquiry Summary",
    btnReset: "Reset Form",
    resTitle: "✓ Your Muxu Inquiry Summary is Ready",
    resBundle: "Eligible for 3-in-1 Bundle Discount",
    btnCopy: "Copy Summary",
    btnCopied: "✓ Copied to Clipboard",
    btnSendIg: "DM @muxu.tw on Instagram ↗",
    footerAddr: "1F & B1, No. 13, Ln. 391, Sec. 3, Heping E. Rd., Xinyi Dist., Taipei",
    backToTop: "Back to Top ↑",
    alertService: "Please select at least one service.",
    sumHeader: "[Muxu Studio | Integrated Inquiry]",
    sumContact: "Contact", sumEmail: "Email", sumSocial: "IG / LINE", sumType: "Event Type",
    sumDate: "Target Date", sumGuests: "Guests", sumServices: "Services", sumItems: "Selected Items",
    sumVisit: "Site Visit", sumNotes: "Notes", sumNone: "None", sumUnset: "Flexible / TBD", sumNoItems: "Not specified"
  },

  ko: {
    htmlLang: "ko",
    pageTitle: "Muxu 무쉬 스튜디오｜공간 대관 × 그래픽 디자인 × 인쇄 통합 서비스",
    brandSub: "무쉬 스튜디오",
    navSpace: "공간 소개",
    navEquip: "장비·평면도",
    navDesign: "디자인 메뉴",
    navPrint: "인쇄 상품",
    navForm: "통합 문의",
    eyebrow: "ORDER · COLLISION · REBIRTH ｜ 질서・충돌・신생",
    heroTitle: "디자인 × 인쇄 × 공간 대관<br />올인원 전시·이벤트 스튜디오",
    heroDesc: "타이베이 신이구 린광역 도보 4분 거리. 1F+B1 복층 공간 대관과 음료 케이터링은 물론, 포스터·특전 디자인부터 인쇄 및 현장 세팅까지 한 번에 해결해 드립니다.",
    heroBtn1: "통합 견적 및 답사 예약",
    heroBtn2: "공간 및 장비 목록 보기",
    stat1: "복층 다목적 공간",
    stat2Num: "20–40명",
    stat2: "권장 수용 인원",
    stat3Num: "3-in-1",
    stat3: "디자인·인쇄·대관 통합",
    stat4Num: "4분",
    stat4: "MRT 린광역 도보 거리",
    heroNoteTitle: "통합 패키지 혜택: ",
    heroNoteBody: "「공간 대관 + 디자인 + 인쇄 제작」을 함께 이용하시면 패키지 할인과 인쇄물 현장 직배송 혜택을 드립니다.",
    spaceTitle: "공간 소개",
    spaceSub: "아이돌 생일 카페(생카), 개인 전시회, 플리마켓, 워크숍 및 브랜드 팝업에 최적화되어 있습니다.",
    spaceC1Title: "위치 및 규모",
    addrLabel: "주소: ", addrVal: "타이베이시 신이구 허핑동로 3단 391항 13호 1F / B1",
    mrtLabel: "교통: ", mrtVal: "MRT 원후선 린광역(麟光站) 도보 약 4분",
    capLabel: "수용 인원: ", capVal: "약 20–40명 (동선에 따라 탄력적 조정 가능)",
    igLabel: "현장 사진 및 일정: ", igPrefix: "공식 인스타그램 참고",
    spaceC2Title: "복층 공간 구성",
    f1ZoneLabel: "1F 전시 및 포토존: ",
    f1ZoneDesc: "통유리창(맞춤 시트지 시공 문의 가능), 액자 레일 20세트, 빔프로젝터 및 레트로 TV 구비.",
    b1ZoneLabel: "B1 교류 및 워크숍 존: ",
    b1ZoneDesc: "접이식 테이블·의자, 빈백 소파, 방석, 블루투스 스피커 및 화이트보드 벽면 구비.",
    spaceC3Title: "음료 케이터링 (선택 옵션)",
    cater1Label: "맞춤 구성: ", cater1Desc: "행사 인원과 콘셉트에 맞춘 음료 케이터링 제공으로 별도 주문·운반 번거로움 해소.",
    cater2Label: "인쇄 연계: ", cater2Desc: "전용 컵홀더 및 스티커 디자인·인쇄와 결합해 완성도 높은 생카·전시 연출 가능.",
    equipTitle: "대관 장비 목록 및 평면도",
    equipSub: "기본 하드웨어 및 세팅 도구가 모두 포함되어 있습니다 (@muxu.tw 인스타그램 기준).",
    tab1f: "1F 전시 공간 (목록·평면도)",
    tabB1: "B1 교류 공간 (목록·평면도)",
    f1ListTitle: "1F 장비 및 세팅 도구 목록",
    eq1: "접이식 테이블 × 5", eq2: "원형 의자 × 20", eq3: "접이식 의자 × 2", eq4: "프로젝터 × 1",
    eq5: "블루투스 스피커 × 1", eq6: "레트로 TV(카메라 포함) × 1", eq7: "액자 레일 와이어 × 20세트",
    eq8: "가위 / 마스킹 테이프", eq9: "화이트 블루택(점토)", eq10: "멀티탭 다수", eq11: "통유리창(맞춤 시트지 가능)",
    f1Note: "※ 상세 현장 사진, 요금표 및 이용 규정은 인스타그램을 확인해 주세요:",
    f1PlanTitle: "1F 공간 배치 평면도",
    svgWin: "통유리창 (시트지 가능)", svgEnt: "1F 입구", svgRail: "액자 레일 전시벽 (20세트)",
    svgMainZone: "전시 / 마켓 테이블 존", svgMainSub: "테이블×5 · 원형의자×20 · 접이식의자×2",
    svgProj: "프로젝터 & 스피커", svgTv: "레트로 TV & 카메라", svgToB1: "B1 계단 ↓",
    b1ListTitle: "B1 장비 및 세팅 도구 목록",
    bq1: "접이식 테이블·의자 1세트", bq2: "빈백 소파 × 2", bq3: "방석 × 4", bq4: "블루투스 스피커 × 1", bq5: "보드마카", bq6: "자석",
    b1Note: "※ B1은 소규모 토크, 팬 교류 휴게 공간, 워크숍 및 물품 정리에 적합합니다.",
    b1PlanTitle: "B1 공간 배치 평면도",
    svgTo1F: "1F 계단 ↑", svgLounge: "소파 및 휴게 존", svgLoungeSub: "빈백×2 · 방석×4",
    svgWork: "워크숍 / 테이블 존", svgWorkSub: "테이블 세트 · 블루투스 스피커", svgBoard: "화이트보드 & 자석 벽면",
    designTitle: "디자인 서비스 메뉴",
    designSub: "원하는 항목을 클릭하면 아래 통합 문의 양식에 자동으로 추가됩니다.",
    d1Title: "행사 메인 포스터 디자인", d1Desc: "전시·생카 메인 비주얼 레이아웃 및 SNS 홍보 이미지 리사이징.",
    d2Title: "엽서 / 입장 특전 카드 디자인", d2Desc: "양면 디자인 및 안내 문구 편집, 입장 특전·기념 카드 제작.",
    d3Title: "1F 통유리 시트지 디자인", d3Desc: "Muxu 1F 유리창 비율에 맞춘 포토존 외관 시트지 디자인.",
    d4Title: "음료 컵홀더 / 스티커 디자인", d4Desc: "음료 케이터링과 연계하여 통일감 있는 특전 굿즈 제작.",
    d5Title: "맞춤형 굿즈 디자인", d5Desc: "아크릴 스탠드, 핀버튼, 키링, 에코백 등 행사 판매·증정용 디자인.",
    d6Title: "포트폴리오 / 기념 책자 편집", d6Desc: "전시 종료 후 기념 도록 및 개인 작품집 레이아웃 디자인.",
    printTitle: "인쇄 상품 안내",
    printSub: "디자인 완료 후 바로 인쇄·검수하여 행사 당일 Muxu 현장에 비치해 드립니다.",
    p1Title: "대형 포스터 출력", p1Desc: "A1 / A2 / B2 규격, 1F 레일 규격에 맞춰 출력 및 현장 전달.",
    p2Title: "엽서 / 포토카드 인쇄", p2Desc: "고급지·무광 코팅 등 다양한 용지 선택 가능, 소량 제작 지원.",
    p3Title: "유리창 시트지 출력·시공", p3Desc: "행사 전 전문 시공 완료로 기포 걱정 없는 깔끔한 외관 연출.",
    p4Title: "맞춤 컵홀더 / 라벨 스티커", p4Desc: "음료 케이터링 옵션과 바로 결합하거나 현장 증정용으로 활용.",
    p5Title: "소량 맞춤 굿즈 제작", p5Desc: "아크릴 스탠드, 뱃지, 포토카드 세트 등 전시 후 추가 인쇄 가능.",
    btnAdd: "+ 문의 목록에 추가",
    btnAdded: "✓ 추가됨",
    catDesign: "디자인",
    catPrint: "인쇄",
    formTitle: "통합 수요 양식 및 오프라인 답사 예약",
    formSub: "기본 정보와 원하시는 서비스를 작성해 주시면 빠른 견적과 현장 답사 일정을 안내해 드립니다.",
    pickedLabel: "위에서 선택한 디자인 / 인쇄 항목",
    pickedEmpty: "아직 선택된 세부 항목이 없습니다. 위 카드를 클릭하거나 아래 서비스를 체크해 주세요.",
    lblName: "성함 / 주최자명", phName: "예: 김OO / 생카 총대",
    lblEmail: "이메일 (Email)",
    lblSocial: "인스타그램 / LINE ID (선택)", phSocial: "평면도 및 견적서 빠른 전달용",
    lblEventType: "행사 / 프로젝트 유형",
    optType0: "행사 또는 의뢰 유형을 선택하세요",
    optType1: "아이돌 생일 카페 (생카)", optType2: "개인전 / 소규모 전시",
    optType3: "플리마켓 / 브랜드 팝업", optType4: "강연 / 워크숍 / 프라이빗 파티",
    optType5: "온라인 디자인·인쇄만 의뢰 (대관 없음)",
    lblEventDate: "예정 행사일 / 납기일",
    lblGuests: "예상 참여 인원",
    optGuest1: "20명 이하", optGuest2: "20–40명 (권장 규모)", optGuest3: "온라인 제작만 진행",
    lblServices: "필요 서비스 선택 (대관+디자인+인쇄 동시 선택 시 패키지 할인)",
    srvVenue: "오프라인 공간 대관 (1F + B1)",
    srvCatering: "음료 케이터링 (선택)",
    srvDesign: "온라인 그래픽 디자인",
    srvPrinting: "인쇄 제작 및 현장 전달",
    visitTitle: "오프라인 현장 답사 및 상담 예약",
    lblVisitNeed: "현장 답사 및 대면 상담을 예약하시겠습니까?",
    optVisitYes: "네, 현장 답사를 예약합니다 (타이베이 신이구)",
    optVisitNo: "아니요, 온라인 견적 및 상담만 먼저 받겠습니다",
    lblVisitDate: "희망 답사 날짜",
    lblVisitSlot: "희망 답사 시간대",
    optSlot1: "평일 오후 (13:00–17:00)", optSlot2: "평일 저녁 (18:00–20:30)", optSlot3: "주말 (별도 협의)",
    lblNotes: "행사 상세 내용 및 기타 요청사항",
    phNotes: "전시 주제, 예산 범위, 예상 인쇄 수량 또는 케이터링 요청사항을 적어주세요...",
    btnSubmit: "통합 문의 요약 생성",
    btnReset: "초기화",
    resTitle: "✓ Muxu 통합 문의 요약서가 생성되었습니다",
    resBundle: "「디자인 × 인쇄 × 대관」 3-in-1 패키지 할인 대상",
    btnCopy: "요약 내용 복사",
    btnCopied: "✓ 클립보드에 복사됨",
    btnSendIg: "@muxu.tw 인스타그램 DM 보내기 ↗",
    footerAddr: "타이베이시 신이구 허핑동로 3단 391항 13호 1F / B1 (린광역 인근)",
    backToTop: "맨 위로 ↑",
    alertService: "「필요 서비스 선택」에서 최소 1개 이상 선택해 주세요.",
    sumHeader: "[Muxu 무쉬 스튜디오 | 통합 문의서]",
    sumContact: "담당자", sumEmail: "이메일", sumSocial: "IG / LINE", sumType: "행사 유형",
    sumDate: "예정일", sumGuests: "인원", sumServices: "선택 서비스", sumItems: "선택 디자인/인쇄 항목",
    sumVisit: "현장 답사", sumNotes: "비고", sumNone: "없음", sumUnset: "유동적 / 추후 협의", sumNoItems: "세부 항목 미지정"
  },

  ja: {
    htmlLang: "ja",
    pageTitle: "Muxu 沐序スタジオ｜レンタルスペース × デザイン × 印刷統合サービス",
    brandSub: "沐序スタジオ",
    navSpace: "スペース紹介",
    navEquip: "備品・見取り図",
    navDesign: "デザイン",
    navPrint: "印刷商品",
    navForm: "お問い合わせ",
    eyebrow: "ORDER · COLLISION · REBIRTH ｜ 秩序・衝突・新生",
    heroTitle: "デザイン × 印刷 × 会場レンタル<br />ワンストップ展示・イベント空間",
    heroDesc: "台北信義区・MRT麟光駅から徒歩4分。1F+B1の2フロア貸切スペースとドリンクケータリングに加え、ポスター・グッズのデザインから印刷・当日納品まで単一窓口で完結します。",
    heroBtn1: "見積り・内見を予約する",
    heroBtn2: "スペース・備品を見る",
    stat1: "2フロア多目的空間",
    stat2Num: "20–40名",
    stat2: "推奨収容人数",
    stat3Num: "3-in-1",
    stat3: "デザイン・印刷・会場統合",
    stat4Num: "4分",
    stat4: "MRT麟光駅より徒歩",
    heroNoteTitle: "セット割引のご案内：",
    heroNoteBody: "「会場レンタル＋デザイン＋印刷」の3点セットをご利用いただくと、セット割引と会場への印刷物直送特典が適用されます。",
    spaceTitle: "スペース紹介",
    spaceSub: "推し活・センイルカフェ、個展、ミニマルシェ、ワークショップ、ポップアップに最適です。",
    spaceC1Title: "アクセス・規模",
    addrLabel: "住所：", addrVal: "台北市信義区和平東路三段391巷13号 1F・B1",
    mrtLabel: "アクセス：", mrtVal: "MRT文湖線「麟光駅」より徒歩約4分",
    capLabel: "収容人数：", capVal: "約20〜40名（レイアウト調整可）",
    igLabel: "写真・空き状況：", igPrefix: "公式Instagramをご覧ください",
    spaceC2Title: "フロア別機能",
    f1ZoneLabel: "1F 展示・メインフロア：",
    f1ZoneDesc: "大きなガラス窓（カスタムウィンドウステッカー可）、ピクチャーレール20組、プロジェクター、レトロTV完備。",
    b1ZoneLabel: "B1 交流・ワークショップフロア：",
    b1ZoneDesc: "折りたたみテーブル・椅子、ビーズクッション、座布団、Bluetoothスピーカー、ホワイトボード壁面完備。",
    spaceC3Title: "ドリンクケータリング（オプション）",
    cater1Label: "カスタム手配：", cater1Desc: "人数やテーマに合わせたドリンク提供で、買い出しや運搬の手間を削減します。",
    cater2Label: "印刷連携：", cater2Desc: "オリジナルカップホルダーやステッカーのデザイン・印刷と組み合わせて統一感を演出できます。",
    equipTitle: "レンタル備品リスト・見取り図",
    equipSub: "基本設備・設営ツールを完備（@muxu.tw Instagram公開情報に基づく）。",
    tab1f: "1F 展示スペース",
    tabB1: "B1 交流スペース",
    f1ListTitle: "1F 設備・設営ツール一覧",
    eq1: "折りたたみテーブル × 5", eq2: "丸椅子 × 20", eq3: "折りたたみ椅子 × 2", eq4: "プロジェクター × 1",
    eq5: "Bluetoothスピーカー × 1", eq6: "レトロTV（カメラ付）× 1", eq7: "ピクチャーレール × 20組",
    eq8: "ハサミ / マスキングテープ", eq9: "ひっつき虫（白）", eq10: "延長コード複数", eq11: "ガラス窓（ステッカー相談可）",
    f1Note: "※ 最新の写真・料金表・利用規約はこちら：",
    f1PlanTitle: "1F フロア見取り図",
    svgWin: "ガラス窓（ステッカー可）", svgEnt: "1F 入口", svgRail: "ピクチャーレール壁面（20組）",
    svgMainZone: "展示 / マルシェエリア", svgMainSub: "テーブル×5 · 丸椅子×20 · 折椅子×2",
    svgProj: "プロジェクター & 音響", svgTv: "レトロTV & カメラ", svgToB1: "B1へ階段 ↓",
    b1ListTitle: "B1 設備・設営ツール一覧",
    bq1: "折りたたみテーブル・椅子1組", bq2: "ビーズクッション × 2", bq3: "座布団 × 4", bq4: "Bluetoothスピーカー × 1", bq5: "ボードマーカー", bq6: "マグネット",
    b1Note: "※ B1はトークイベント、ファン交流スペース、ワークショップ、控室に最適です。",
    b1PlanTitle: "B1 フロア見取り図",
    svgTo1F: "1Fへ階段 ↑", svgLounge: "ソファ・休憩エリア", svgLoungeSub: "ビーズクッション×2 · 座布団×4",
    svgWork: "ワークショップ / 卓エリア", svgWorkSub: "テーブルセット · Bluetooth音響", svgBoard: "ホワイトボード & 磁石壁面",
    designTitle: "デザインサービスメニュー",
    designSub: "気になる項目をクリックすると、下部のお問い合わせフォームに自動追加されます。",
    d1Title: "メインビジュアルポスター", d1Desc: "展示・センイルカフェのメインポスター制作、SNS用サイズ展開も対応。",
    d2Title: "ポストカード・入場特典", d2Desc: "両面デザイン・情報レイアウト。来場特典や記念カードに最適。",
    d3Title: "1F 窓ステッカーデザイン", d3Desc: "Muxu 1Fの窓サイズに合わせたフォトスポット用デザイン。",
    d4Title: "カップホルダー・ステッカー", d4Desc: "ケータリングと組み合わせられる統一感あるイベント特典デザイン。",
    d5Title: "オリジナルグッズデザイン", d5Desc: "アクリルスタンド、缶バッジ、キーホルダー、トートバッグ等。",
    d6Title: "作品集・記念冊子レイアウト", d6Desc: "展示後の記念ZINEや個人ポートフォリオの組版デザイン。",
    printTitle: "印刷商品ラインナップ",
    printSub: "デザイン入稿から印刷・検品まで一括対応し、開催当日にMuxu会場へ直接ご用意します。",
    p1Title: "大判ポスター印刷", p1Desc: "A1 / A2 / B2サイズ。1Fピクチャーレール規格に合わせ、持ち運び不要。",
    p2Title: "ポストカード・トレカ印刷", p2Desc: "上質紙・マットPPなど用紙選択可。小ロット印刷にも対応。",
    p3Title: "窓ステッカー印刷・施工", p3Desc: "開催前にプロが綺麗に貼り付け施工。気泡やズレの心配なし。",
    p4Title: "カップホルダー・シール印刷", p4Desc: "ケータリングドリンクへの装着や来場者特典として活用可能。",
    p5Title: "小ロットオリジナルグッズ", p5Desc: "アクリルスタンド、缶バッジ等。展示終了後の追加増刷にも対応。",
    btnAdd: "+ リストに追加",
    btnAdded: "✓ 追加済み",
    catDesign: "デザイン",
    catPrint: "印刷",
    formTitle: "統合お問い合わせ・内見予約フォーム",
    formSub: "必要事項をご記入いただくと、お見積り案内と現地内見の日程調整を行います。",
    pickedLabel: "上から選択したデザイン・印刷項目",
    pickedEmpty: "まだ項目が選択されていません。上のカードをクリックするか、下のサービスを選択してください。",
    lblName: "お名前 / 主催者名", phName: "例：佐藤 / イベント主催",
    lblEmail: "メールアドレス (Email)",
    lblSocial: "Instagram / LINE ID（任意）", phSocial: "見取り図・お見積りの迅速な送付用",
    lblEventType: "イベント・ご依頼内容",
    optType0: "種類を選択してください",
    optType1: "推し活・センイルカフェ", optType2: "個展・ミニ展示会",
    optType3: "ミニマルシェ・ポップアップ", optType4: "トーク・ワークショップ・貸切会",
    optType5: "デザイン・印刷のみ（会場利用なし）",
    lblEventDate: "開催予定日 / 納品希望日",
    lblGuests: "想定参加人数",
    optGuest1: "20名以下", optGuest2: "20〜40名（推奨規模）", optGuest3: "オンライン制作のみ",
    lblServices: "ご希望サービス（会場＋デザイン＋印刷の同時選択でセット割引）",
    srvVenue: "会場レンタル（1F + B1）",
    srvCatering: "ドリンクケータリング（任意）",
    srvDesign: "オンライングラフィックデザイン",
    srvPrinting: "印刷制作・会場納品",
    visitTitle: "現地内見・対面相談のご予約",
    lblVisitNeed: "事前の現地内見・対面相談をご希望ですか？",
    optVisitYes: "はい、現地内見を予約します（台北市信義区）",
    optVisitNo: "いいえ、まずはオンライン見積りのみ希望します",
    lblVisitDate: "内見希望日",
    lblVisitSlot: "ご希望時間帯",
    optSlot1: "平日午後（13:00–17:00）", optSlot2: "平日夜間（18:00–20:30）", optSlot3: "土日祝（別途調整）",
    lblNotes: "イベント詳細・その他ご要望",
    phNotes: "テーマ、ご予算感、印刷予定枚数、ケータリングのご希望などをお知らせください...",
    btnSubmit: "お問い合わせ内容を作成する",
    btnReset: "リセット",
    resTitle: "✓ Muxu お問い合わせ要約を作成しました",
    resBundle: "「デザイン × 印刷 × 会場」3点セット割引対象",
    btnCopy: "内容をコピー",
    btnCopied: "✓ コピーしました",
    btnSendIg: "@muxu.tw Instagram DMで送る ↗",
    footerAddr: "台北市信義区和平東路三段391巷13号 1F・B1（MRT麟光駅近く）",
    backToTop: "トップへ戻る ↑",
    alertService: "「ご希望サービス」を1つ以上選択してください。",
    sumHeader: "【Muxu 沐序スタジオ｜統合お問い合わせ】",
    sumContact: "お名前", sumEmail: "Email", sumSocial: "IG / LINE", sumType: "種別",
    sumDate: "予定日", sumGuests: "人数", sumServices: "選択サービス", sumItems: "選択デザイン・印刷項目",
    sumVisit: "現地内見", sumNotes: "備考", sumNone: "なし", sumUnset: "未定・要相談", sumNoItems: "指定なし"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  let currentLang = localStorage.getItem("muxu_lang") || "zh";
  if (!I18N[currentLang]) currentLang = "zh";

  const selectedIds = new Map(); // id -> category ('design' | 'printing')
  const itemCards = document.querySelectorAll(".item-card");
  const selectedSummary = document.getElementById("selected-summary");
  const navCount = document.getElementById("nav-count");
  const langBtns = document.querySelectorAll(".lang-btn");

  // Mobile Hamburger Menu
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Floor Plan Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const panels = {
    "1f": document.getElementById("panel-1f"),
    b1: document.getElementById("panel-b1"),
  };
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.floor;
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      Object.keys(panels).forEach((k) => panels[k].classList.toggle("active", k === target));
    });
  });

  function getItemTitle(id) {
    return I18N[currentLang][`${id}Title`] || id;
  }

  function renderSelectedSummary() {
    const dict = I18N[currentLang];
    navCount.textContent = String(selectedIds.size);
    selectedSummary.innerHTML = "";

    if (selectedIds.size === 0) {
      const span = document.createElement("span");
      span.className = "placeholder-text";
      span.textContent = dict.pickedEmpty;
      selectedSummary.appendChild(span);
      return;
    }

    selectedIds.forEach((category, id) => {
      const catLabel = category === "design" ? dict.catDesign : dict.catPrint;
      const itemTitle = getItemTitle(id);
      const pill = document.createElement("span");
      pill.className = "selected-pill";
      pill.textContent = `[${catLabel}] ${itemTitle} `;

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", () => toggleItem(id, category));
      pill.appendChild(removeBtn);
      selectedSummary.appendChild(pill);
    });
  }

  function updateCardButtons() {
    const dict = I18N[currentLang];
    itemCards.forEach((card) => {
      const id = card.dataset.id;
      const isSelected = selectedIds.has(id);
      card.classList.toggle("selected", isSelected);
      card.querySelector(".select-btn").textContent = isSelected ? dict.btnAdded : dict.btnAdd;
    });
  }

  function syncServiceCheckboxes() {
    let hasDesign = false;
    let hasPrint = false;
    selectedIds.forEach((cat) => {
      if (cat === "design") hasDesign = true;
      if (cat === "printing") hasPrint = true;
    });
    const designCb = document.querySelector('input[name="services"][value="design"]');
    const printCb = document.querySelector('input[name="services"][value="printing"]');
    if (designCb && hasDesign) designCb.checked = true;
    if (printCb && hasPrint) printCb.checked = true;
  }

  function toggleItem(id, category) {
    if (selectedIds.has(id)) {
      selectedIds.delete(id);
    } else {
      selectedIds.set(id, category);
    }
    updateCardButtons();
    syncServiceCheckboxes();
    renderSelectedSummary();
  }

  itemCards.forEach((card) => {
    card.querySelector(".select-btn").addEventListener("click", () => {
      toggleItem(card.dataset.id, card.dataset.category);
    });
  });

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("muxu_lang", lang);
    const dict = I18N[lang];
    document.documentElement.lang = dict.htmlLang;
    document.title = dict.pageTitle;

    langBtns.forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        if (key === "heroTitle") {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });

    updateCardButtons();
    renderSelectedSummary();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Form Submission
  const form = document.getElementById("muxu-form");
  const resultPanel = document.getElementById("result-panel");
  const resultText = document.getElementById("result-text");
  const bundleBadge = document.getElementById("bundle-badge");
  const copyBtn = document.getElementById("copy-btn");
  const resetBtn = document.getElementById("reset-btn");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = I18N[currentLang];

    const checkedEls = Array.from(document.querySelectorAll('input[name="services"]:checked'));
    if (checkedEls.length === 0) {
      alert(dict.alertService);
      return;
    }

    const serviceMap = {
      venue: dict.srvVenue,
      catering: dict.srvCatering,
      design: dict.srvDesign,
      printing: dict.srvPrinting,
    };
    const checkedValues = checkedEls.map((el) => el.value);
    const checkedLabels = checkedValues.map((v) => serviceMap[v]);

    const name = document.getElementById("client-name").value.trim();
    const email = document.getElementById("client-email").value.trim();
    const social = document.getElementById("client-social").value.trim() || dict.sumNone;
    const typeSelect = document.getElementById("event-type");
    const eventType = typeSelect.options[typeSelect.selectedIndex].textContent;
    const eventDate = document.getElementById("event-date").value || dict.sumUnset;
    const guestSelect = document.getElementById("guest-count");
    const guestCount = guestSelect.options[guestSelect.selectedIndex].textContent;
    const visitSelect = document.getElementById("visit-need");
    const visitVal = visitSelect.value;
    const visitText = visitSelect.options[visitSelect.selectedIndex].textContent;
    const visitDate = document.getElementById("visit-date").value || dict.sumUnset;
    const slotSelect = document.getElementById("visit-slot");
    const visitSlot = slotSelect.options[slotSelect.selectedIndex].textContent;
    const notes = document.getElementById("event-notes").value.trim() || dict.sumNone;

    const pickedList = Array.from(selectedIds.entries()).map(([id, cat]) => {
      const catLabel = cat === "design" ? dict.catDesign : dict.catPrint;
      return `[${catLabel}] ${getItemTitle(id)}`;
    });

    const isBundle =
      checkedValues.includes("venue") &&
      checkedValues.includes("design") &&
      checkedValues.includes("printing");
    bundleBadge.classList.toggle("hidden", !isBundle);

    const summaryLines = [
      dict.sumHeader,
      `${dict.sumContact}: ${name}`,
      `${dict.sumEmail}: ${email}`,
      `${dict.sumSocial}: ${social}`,
      `${dict.sumType}: ${eventType}`,
      `${dict.sumDate}: ${eventDate} (${dict.sumGuests}: ${guestCount})`,
      `${dict.sumServices}: ${checkedLabels.join(" / ")}`,
      `${dict.sumItems}: ${pickedList.length > 0 ? pickedList.join(", ") : dict.sumNoItems}`,
      `${dict.sumVisit}: ${visitText}${visitVal === "yes" ? ` (${visitDate} ${visitSlot})` : ""}`,
      `${dict.sumNotes}: ${notes}`,
    ];

    resultText.textContent = summaryLines.join("\n");
    resultPanel.classList.remove("hidden");
    resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  copyBtn.addEventListener("click", async () => {
    const dict = I18N[currentLang];
    try {
      await navigator.clipboard.writeText(resultText.textContent);
      copyBtn.textContent = dict.btnCopied;
      setTimeout(() => {
        copyBtn.textContent = I18N[currentLang].btnCopy;
      }, 2000);
    } catch {
      alert("Copy failed — please select and copy manually.");
    }
  });

  resetBtn.addEventListener("click", () => {
    selectedIds.clear();
    updateCardButtons();
    renderSelectedSummary();
    resultPanel.classList.add("hidden");
  });

  // Initial render
  applyLanguage(currentLang);
});
