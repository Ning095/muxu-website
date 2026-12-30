// Muxu 沐序工作室 — RWD 選單、4 語系切換 (繁中/EN/한국어/日本語)、官方平面圖與清單、價格及需求表單

const I18N = {
  zh: {
    htmlLang: "zh-Hant",
    pageTitle: "Muxu 沐序工作室｜場地空間 × 平面設計 × 印刷整合服務",
    brandSub: "沐序工作室",
    navSpace: "場地空間",
    navPrice: "租借價格",
    navEquip: "清單與平面圖",
    navDesign: "設計項目",
    navPrint: "印刷商品",
    navForm: "需求表單",
    eyebrow: "ORDER · COLLISION · REBIRTH ｜ 秩序・碰撞・新生",
    heroTitle: "設計 × 印刷 × 場地<br />一站式策展與創作空間",
    heroDesc: "位於台北信義區近捷運麟光站，Muxu 提供 1F + B1 雙層彈性展演場地與選購飲品外燴，更整合線上平面設計與印刷輸出服務——從螢幕完稿到現場佈置落地，單一窗口為您一次備妥。",
    heroBtn1: "填寫整合需求與場勘預約",
    heroBtn2: "查看場租價格與平面圖",
    stat1: "雙層多功能空間",
    stat2Num: "20–40 人",
    stat2: "建議活動容納人數",
    stat3Num: "3 合 1",
    stat3: "設計・印刷・場租統合",
    stat4Num: "10:00–20:00",
    stat4: "每日租借使用時段",
    spaceTitle: "場地空間介紹",
    spaceSub: "適合展覽活動、偶像生日應援（生咖）、市集、個人作品展與品牌快閃聚會。",
    spaceC1Title: "交通位置與空間規模",
    addrLabel: "地址：", addrVal: "臺北市信義區和平東路三段391巷13號 1F 與 B1",
    mrtLabel: "交通：", mrtVal: "捷運文湖線「麟光站」步行約 4 分鐘",
    capLabel: "容納人數：", capVal: "約 20–40 人（包含地上一樓與地下室一樓）",
    igLabel: "現場照片與最新檔期：", igPrefix: "請參閱官方 Instagram 主頁",
    spaceC2Title: "雙層空間機能分區",
    f1ZoneLabel: "1F 展演空間：",
    f1ZoneDesc: "備有兩面約 200cm 落地窗（可另洽廣告窗貼）、畫軌吊繩區、層架、投影設備與復古電視，後方空間及廁所僅供租借者使用。",
    b1ZoneLabel: "B1 多功能空間：",
    b1ZoneDesc: "包含多功能區與落塵區（需脫鞋入內），配置懶人沙發、坐墊、白板與藍芽音響，適合交流、工作坊或備品整理。",
    spaceC3Title: "活動飲品外燴（可視需求選購）",
    cater1Label: "客製搭配：", cater1Desc: "依活動人數與主題提供飲品外燴服務，省去主辦方自行訂購與搬運飲料的困擾。",
    cater2Label: "整合加值：", cater2Desc: "可搭配 Muxu 設計與印刷服務製作「活動專屬杯套」與「飲品標籤貼紙」，提升整體活動儀式感。",
    priceTitle: "場地租借價格（展覽活動 / 偶像應援 / 市集）",
    priceSub: "租借空間皆包含地上一樓（1F）與地下室一樓（B1）完整使用權。",
    priceWeekdayTitle: "週一至週四",
    priceWeekendTitle: "週五及例假日",
    priceTime: "使用時間（含進 / 撤場）10:00 - 20:00",
    termsTitle: "收費、押金與取消規範說明",
    term1: "以上價格不含稅，稅金為報價單總金額之 5%，如有統編需求請提前告知。",
    term2: "場地租借需另收押金 20%，撤場當日確認無損壞後將退還全數押金。",
    term3: "收費方式：確認預約給付「押金 20% + 費用 50%」，進場前七日給付「尾款 50%」。",
    term4: "取消規定：租借前三個月（含）以上無故取消預定，將退還押金 20%，並沒收已給付之費用 25%；租借前三個月（含）內無故取消預定，僅退還押金 20%，並沒收已給付之費用 50%。",
    equipTitle: "空間平面圖與租借工具清單",
    equipSub: "現場附帶完整硬體設備、扭蛋機、佈置工具與清潔備品（另有可佈置擺設）。",
    fpOfficialTitle: "場地平面圖（1F + B1）",
    fpUnit: "單位：cm（以現場為準）",
    fpNote1: "落地窗提供兩面（約 200cm）可做廣告窗貼，如有需要請另洽詢。",
    fpNote2: "牆面黏貼僅接受「紙膠帶、美紋紙膠、白色萬用黏土」。",
    fpNote3: "後方空間及廁所僅供租借場地者使用；地下一樓多功能空間需脫鞋再入內。",
    invTitle: "租借工具清單（另有可佈置擺設）",
    invCat1: "家具、視聽與空間設備",
    invCat2: "佈置工具與現場耗材",
    invCat3: "互動扭蛋機與清潔備品",
    eq_table: "折疊桌 × 5 張", eq_blackcloth: "黑桌布 × 5 張", eq_whitecloth: "白桌布 × 5 張",
    eq_foldchair: "折疊椅 × 4 張", eq_roundchair: "白色圓椅 × 20 張",
    eq_stand: "白色展台 × 3 個（1 個用作扭蛋回收桶）", eq_sofa: "懶人沙發 × 4 個（B1）",
    eq_cushion: "坐墊 × 20 個（B1）", eq_fan: "電風扇 × 2 台 / 水冷扇 × 1 台",
    eq_proj: "投影設備 × 2 組（含遙控器）", eq_speaker: "藍芽音響 × 2 台（一組充電線）",
    eq_tv: "復古電視機（含攝影機）", eq_light1: "軌道燈（長筒）× 11 個",
    eq_light2: "軌道燈（圓形）× 18 個", eq_rail: "畫軌吊繩 × 20 組",
    eq_board: "白板 × 1 個（含筆、板擦、磁鐵）",
    eq_scissor: "剪刀 × 1 把", eq_knife: "美工刀 × 2 支", eq_cloth: "抹布 × 1 條",
    eq_bag: "垃圾袋 × 1 個", eq_ext: "延長線 × 3 個", eq_ac: "冷氣遙控器 × 1 個",
    eq_putty: "白色萬用黏土（臨時不夠可使用）", eq_gaffer: "布膠 × 1 捲（臨時不夠可使用）",
    eq_masking: "美紋紙膠 × 1 捲（臨時不夠可使用）",
    eq_gacha: "雙層扭蛋機 × 1 台", eq_capsule: "扭蛋殼 × 約 400 個", eq_token: "代幣 × 約 400 個",
    eq_broom: "掃把 × 1 組", eq_spray: "噴水瓶 × 1 個", eq_scraper: "塑膠刮刀 × 1 個",
    invFooterNote: "※ 清單中工具與場地使用情況會於撤展後核對確認，無誤後全數退回押金；工具箱內亦附租借清單、平面圖及使用規範。",
    designTitle: "設計服務項目選單",
    designSub: "點擊下方項目即可直接加入您的整合需求清單（以下為灰色極簡示意圖示）。",
    d1Title: "活動主視覺海報設計", d1Desc: "含展覽／應援主視覺排版，可延伸社群宣傳圖尺寸。",
    d2Title: "明信片／入場小卡設計", d2Desc: "雙面視覺與資訊排版，適合入場禮、應援紀念卡。",
    d3Title: "1F 落地窗貼客製設計", d3Desc: "依 Muxu 1F 兩面約 200cm 落地窗比例設計，打造門面打卡焦點。",
    d4Title: "飲品杯套／貼紙設計", d4Desc: "搭配活動飲品外燴選購，強化主題一致性的應援配件。",
    d5Title: "客製化周邊商品設計", d5Desc: "壓克力立牌、徽章、吊飾或帆布袋等活動販售／贈品設計。",
    d6Title: "其他設計物需求", d6Desc: "如有其他設計物需求可另外洽詢。",
    printTitle: "印刷商品項目",
    printSub: "設計完稿直接轉入印製並品檢，活動當日成品直達 Muxu 現場備妥（以下為灰色極簡示意圖示）。",
    p1Title: "大圖海報輸出", p1Desc: "A1 / A2 / B2 規格，精準對齊 1F 畫軌吊掛尺寸，免自行搬運。",
    p2Title: "明信片／應援小卡印製", p2Desc: "提供多種封膜（如 亮面、霧面、鐳射等）選擇。",
    p3Title: "落地窗貼輸出與施工", p3Desc: "專業透視／霧面窗貼輸出，活動前協助張貼完成、免除氣泡失誤。",
    p4Title: "客製杯套／標籤貼紙印製", p4Desc: "搭配活動外燴飲品直接套用，或作為現場打卡贈品。",
    p5Title: "客製周邊小量製作", p5Desc: "壓克力立牌、圓形徽章、酷卡套組等，支援展覽後加印服務。",
    btnAdd: "+ 加入需求清單", btnAdded: "✓ 已加入需求清單", btnInquireOther: "前往表單洽詢 ↓",
    catDesign: "設計", catPrint: "印刷",
    formTitle: "客戶整體需求表單與場勘預約",
    formSub: "填寫基本資訊與需求項目後，系統將自動寄送至官方信箱 muxu.studio13@gmail.com，為您安排報價試算與線下場勘諮詢。",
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
    dateRangeSep: "至", ariaDateStart: "開始日期", ariaDateEnd: "結束日期",
    errDateRange: "結束日期不可早於開始日期，請重新確認。",
    lblGuests: "預計參與人數",
    optGuest1: "20 人以下", optGuest2: "20–40 人（建議規模）", optGuest3: "純線上製作無現場活動",
    lblServices: "服務需求選擇（可複選）",
    srvVenueWeekday: "場地租借：週一至週四（NTD 7,000）",
    srvVenueWeekend: "場地租借：週五及例假日（NTD 8,500）",
    srvCatering: "活動飲品外燴（選購）",
    srvDesign: "線上平面設計服務",
    srvPrinting: "印刷製作與現場交付",
    visitTitle: "線下場勘諮詢預約",
    lblVisitNeed: "是否需要預約現場場勘與面對面諮詢？",
    optVisitYes: "是，希望預約線下場勘（臺北市信義區）",
    optVisitNo: "否，先提供線上報價與諮詢即可",
    lblVisitDate: "希望場勘星期",
    optDay1: "週一", optDay2: "週二", optDay3: "週三", optDay4: "週四",
    optDay5: "週五", optDay6: "週六", optDay7: "週日", optDayAny: "皆可（另行協調）",
    lblVisitSlot: "希望場勘時段",
    optSlot1: "平日下午（13:00–17:00）", optSlot2: "平日晚間（18:00–20:30）", optSlot3: "假日時段（另行協調）", optSlot4: "全日都可",
    lblNotes: "活動內容說明與其他需求備註",
    phNotes: "簡述您的展覽主題、統編需求、預計印製數量或飲品外燴需求...",
    btnSubmit: "送出整合需求表單", btnSending: "正在自動寄送…", btnReset: "清除重填",
    resTitle: "✓ 已自動寄送至 Muxu 官方信箱",
    resSentDesc: "您的需求單已送達 muxu.studio13@gmail.com，我們將儘快透過 Email 或社群與您聯繫報價與場勘時間。",
    btnSendIg: "前往 @muxu.tw IG 私訊（備用） ↗",
    errSendTitle: "表單送出失敗",
    errSendFallback: "信件暫時無法自動寄出，請稍後再試，或直接點擊下方按鈕前往 @muxu.tw IG 私訊聯繫。",
    errNetwork: "網路連線異常，請確認連線後再試一次，或改以 @muxu.tw IG 私訊聯繫。",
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
    navSpace: "Space", navPrice: "Pricing", navEquip: "Plan & Tools",
    navDesign: "Design", navPrint: "Printing", navForm: "Inquiry",
    eyebrow: "ORDER · COLLISION · REBIRTH",
    heroTitle: "Design × Printing × Venue<br />All-in-One Creative Space",
    heroDesc: "Located 4 mins from MRT Linguang Station in Xinyi, Taipei. Muxu offers a 2-floor exhibition space (1F + B1), optional beverage catering, and integrated graphic design & printing—delivered directly to your event.",
    heroBtn1: "Request Quote & Site Visit",
    heroBtn2: "View Pricing & Floor Plan",
    stat1: "Two-Floor Flexible Space",
    stat2Num: "20–40 ppl", stat2: "Recommended Capacity",
    stat3Num: "3-in-1", stat3: "Design · Print · Venue",
    stat4Num: "10:00–20:00", stat4: "Daily Rental Hours",
    spaceTitle: "Space Overview",
    spaceSub: "Ideal for exhibitions, idol birthday cafés, mini markets, solo shows, and brand pop-ups.",
    spaceC1Title: "Location & Capacity",
    addrLabel: "Address: ", addrVal: "1F & B1, No. 13, Ln. 391, Sec. 3, Heping E. Rd., Xinyi Dist., Taipei",
    mrtLabel: "Transit: ", mrtVal: "4-min walk from MRT Linguang Station (Wenhu Line)",
    capLabel: "Capacity: ", capVal: "Approx. 20–40 guests (Includes 1F & B1)",
    igLabel: "Photos & Availability: ", igPrefix: "Visit our official Instagram",
    spaceC2Title: "Two-Floor Layout",
    f1ZoneLabel: "1F Exhibition Floor: ",
    f1ZoneDesc: "Two ~200cm glass windows (custom window decals available), gallery hanging rails, shelving, 2 projectors, and retro TV.",
    b1ZoneLabel: "B1 Multi-Purpose Floor: ",
    b1ZoneDesc: "Includes multi-purpose zone & shoe-removal entry area with beanbags, cushions, whiteboard, and Bluetooth speakers.",
    spaceC3Title: "Event Beverage Catering (Optional)",
    cater1Label: "Custom Pairing: ", cater1Desc: "Tailored drink catering based on guest count and theme—no need to coordinate external deliveries.",
    cater2Label: "Print Integration: ", cater2Desc: "Pair with custom cup sleeves and drink stickers designed & printed in-house.",
    priceTitle: "Venue Rental Pricing (Exhibitions / Fan Events / Markets)",
    priceSub: "All rentals include full access to both 1F and B1 spaces.",
    priceWeekdayTitle: "Monday – Thursday",
    priceWeekendTitle: "Friday & Public Holidays",
    priceTime: "Hours (incl. setup & teardown): 10:00 - 20:00",
    termsTitle: "Payment, Deposit & Cancellation Policy",
    term1: "Prices exclude 5% tax (5% of total quote). Please inform us in advance if a Tax ID invoice is required.",
    term2: "An additional 20% refundable security deposit is required and returned on teardown day after inspection.",
    term3: "Payment schedule: 20% deposit + 50% rental fee upon booking confirmation; remaining 50% balance 7 days prior.",
    term4: "Cancellation: ≥3 months prior forfeits 25% of paid fee (20% deposit refunded); <3 months prior forfeits 50% of paid fee (20% deposit refunded).",
    equipTitle: "Floor Plan & Rental Equipment List",
    equipSub: "Full hardware, double-deck gacha machine, setup tools, and cleaning supplies included.",
    fpOfficialTitle: "Official Floor Plan (1F + B1)",
    fpUnit: "Unit: cm (subject to on-site measurement)",
    fpNote1: "Two ~200cm glass windows available for custom window decals upon request.",
    fpNote2: "Wall mounting only permits paper tape, masking tape, or white Blu-Tack.",
    fpNote3: "Back area & restrooms are for renters only; shoes must be removed in B1.",
    invTitle: "Rental Equipment & Setup Tools",
    invCat1: "Furniture, AV & Lighting",
    invCat2: "Setup Tools & Supplies",
    invCat3: "Gacha Machine & Cleaning",
    eq_table: "Folding Tables × 5", eq_blackcloth: "Black Tablecloths × 5", eq_whitecloth: "White Tablecloths × 5",
    eq_foldchair: "Folding Chairs × 4", eq_roundchair: "White Round Stools × 20",
    eq_stand: "White Display Plinths × 3 (1 for capsule bin)", eq_sofa: "Beanbags × 4 (B1)",
    eq_cushion: "Floor Cushions × 20 (B1)", eq_fan: "Fans × 2 / Air Cooler × 1",
    eq_proj: "Projectors × 2 (w/ remotes)", eq_speaker: "Bluetooth Speakers × 2 (w/ cable)",
    eq_tv: "Retro TV (w/ Camera)", eq_light1: "Track Lights (Long) × 11",
    eq_light2: "Track Lights (Round) × 18", eq_rail: "Hanging Rail Wires × 20",
    eq_board: "Whiteboard × 1 (markers, eraser, magnets)",
    eq_scissor: "Scissors × 1", eq_knife: "Utility Knives × 2", eq_cloth: "Cleaning Cloth × 1",
    eq_bag: "Trash Bag × 1", eq_ext: "Extension Cords × 3", eq_ac: "AC Remote × 1",
    eq_putty: "White Blu-Tack (backup)", eq_gaffer: "Gaffer Tape × 1 roll", eq_masking: "Masking Tape × 1 roll",
    eq_gacha: "2-Tier Gacha Machine × 1", eq_capsule: "Gacha Capsules × ~400", eq_token: "Tokens × ~400",
    eq_broom: "Broom Set × 1", eq_spray: "Spray Bottle × 1", eq_scraper: "Plastic Scraper × 1",
    invFooterNote: "※ Equipment & venue condition will be checked upon teardown before refunding the deposit. Printed inventory, floor plan & rules are inside the toolbox.",
    designTitle: "Design Services Menu",
    designSub: "Click any card below to add it to your integrated inquiry list.",
    d1Title: "Event Key Visual Poster Design", d1Desc: "Exhibition or birthday café poster layout with social media resize options.",
    d2Title: "Postcard & Entry Card Design", d2Desc: "Double-sided layout for admission gifts and fan keepsakes.",
    d3Title: "1F Custom Window Decal Design", d3Desc: "Tailored to Muxu's ~200cm 1F windows for an eye-catching storefront.",
    d4Title: "Drink Cup Sleeve & Sticker Design", d4Desc: "Matches optional beverage catering for a cohesive event theme.",
    d5Title: "Custom Merchandise Design", d5Desc: "Acrylic stands, badges, keychains, or tote bags for event sales/gifts.",
    d6Title: "Other Design Needs", d6Desc: "For any other custom design needs, please feel free to inquire separately.",
    printTitle: "Printing Products",
    printSub: "Direct-to-print from final artwork, quality-checked and ready at the venue on event day.",
    p1Title: "Large Format Poster Printing", p1Desc: "A1 / A2 / B2 sizes aligned with 1F hanging rails—zero transport hassle.",
    p2Title: "Postcard & Photo Card Printing", p2Desc: "Available with a variety of lamination finishes (glossy, matte, holographic/laser, etc.).",
    p3Title: "Window Decal Print & Install", p3Desc: "Professional perforated or matte vinyl installed before your event.",
    p4Title: "Custom Cup Sleeves & Stickers", p4Desc: "Ready to pair with beverage catering or as check-in giveaways.",
    p5Title: "Small-Batch Custom Merch", p5Desc: "Acrylic stands, pin badges, and card sets with easy post-event reprints.",
    btnAdd: "+ Add to Inquiry", btnAdded: "✓ Added", btnInquireOther: "Inquire via Form ↓",
    catDesign: "Design", catPrint: "Print",
    formTitle: "Integrated Inquiry & Site Visit Booking",
    formSub: "Fill out your details and we will automatically send your inquiry to muxu.studio13@gmail.com for a fast quote and site visit scheduling.",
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
    lblEventDate: "Target Event / Delivery Date Range",
    dateRangeSep: "to", ariaDateStart: "Start date", ariaDateEnd: "End date",
    errDateRange: "End date cannot be earlier than start date.",
    lblGuests: "Estimated Guests",
    optGuest1: "Under 20 guests", optGuest2: "20–40 guests (Recommended)", optGuest3: "Online order only",
    lblServices: "Services Needed (Select all that apply)",
    srvVenueWeekday: "Venue Rental: Mon–Thu (NTD 7,000)",
    srvVenueWeekend: "Venue Rental: Fri & Holidays (NTD 8,500)",
    srvCatering: "Event Beverage Catering (Optional)",
    srvDesign: "Online Graphic Design",
    srvPrinting: "Printing & On-Site Delivery",
    visitTitle: "Offline Site Visit & Consultation",
    lblVisitNeed: "Would you like to book an in-person site visit?",
    optVisitYes: "Yes, book a site visit (Xinyi Dist., Taipei)",
    optVisitNo: "No, online quote & consultation only",
    lblVisitDate: "Preferred Day of Week",
    optDay1: "Monday", optDay2: "Tuesday", optDay3: "Wednesday", optDay4: "Thursday",
    optDay5: "Friday", optDay6: "Saturday", optDay7: "Sunday", optDayAny: "Any day / Flexible",
    lblVisitSlot: "Preferred Time Slot",
    optSlot1: "Weekday Afternoon (13:00–17:00)", optSlot2: "Weekday Evening (18:00–20:30)", optSlot3: "Weekend (By arrangement)", optSlot4: "Available all day",
    lblNotes: "Event Details & Notes",
    phNotes: "Share your theme, Tax ID needs, print quantities, or catering preferences...",
    btnSubmit: "Send Inquiry", btnSending: "Sending…", btnReset: "Reset Form",
    resTitle: "✓ Sent to Muxu Official Email",
    resSentDesc: "Your inquiry has been delivered to muxu.studio13@gmail.com. We will follow up shortly via email or social media.",
    btnSendIg: "DM @muxu.tw on Instagram (Backup) ↗",
    errSendTitle: "Failed to Send Inquiry",
    errSendFallback: "We could not send your inquiry right now. Please try again later or DM @muxu.tw on Instagram.",
    errNetwork: "Network error. Please check your connection and try again, or DM @muxu.tw on Instagram.",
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
    navSpace: "공간 소개", navPrice: "대관 요금", navEquip: "평면도·장비",
    navDesign: "디자인", navPrint: "인쇄 상품", navForm: "통합 문의",
    eyebrow: "ORDER · COLLISION · REBIRTH ｜ 질서・충돌・신생",
    heroTitle: "디자인 × 인쇄 × 공간 대관<br />올인원 전시·이벤트 스튜디오",
    heroDesc: "타이베이 신이구 린광역 도보 4분 거리. 1F+B1 복층 공간 대관과 음료 케이터링은 물론, 포스터·특전 디자인부터 인쇄 및 현장 세팅까지 한 번에 해결해 드립니다.",
    heroBtn1: "통합 견적 및 답사 예약",
    heroBtn2: "대관 요금 및 평면도 보기",
    stat1: "복층 다목적 공간",
    stat2Num: "20–40명", stat2: "권장 수용 인원",
    stat3Num: "3-in-1", stat3: "디자인·인쇄·대관 통합",
    stat4Num: "10:00–20:00", stat4: "일일 대관 이용 시간",
    spaceTitle: "공간 소개",
    spaceSub: "전시회, 아이돌 생일 카페(생카), 플리마켓, 개인전 및 브랜드 팝업에 최적화되어 있습니다.",
    spaceC1Title: "위치 및 규모",
    addrLabel: "주소: ", addrVal: "타이베이시 신이구 허핑동로 3단 391항 13호 1F / B1",
    mrtLabel: "교통: ", mrtVal: "MRT 원후선 린광역(麟光站) 도보 약 4분",
    capLabel: "수용 인원: ", capVal: "약 20–40명 (지상 1층 및 지하 1층 포함)",
    igLabel: "현장 사진 및 일정: ", igPrefix: "공식 인스타그램 참고",
    spaceC2Title: "복층 공간 구성",
    f1ZoneLabel: "1F 전시 공간: ",
    f1ZoneDesc: "약 200cm 통유리창 2면(맞춤 시트지 문의 가능), 액자 레일 20세트, 빔프로젝터 2대 및 레트로 TV 구비.",
    b1ZoneLabel: "B1 다목적 공간: ",
    b1ZoneDesc: "다목적 존 및 신발 벗는 구역(실내화/맨발 입장)으로 빈백 소파, 방석, 화이트보드, 블루투스 스피커 구비.",
    spaceC3Title: "음료 케이터링 (선택 옵션)",
    cater1Label: "맞춤 구성: ", cater1Desc: "행사 인원과 콘셉트에 맞춘 음료 케이터링 제공으로 별도 주문·운반 번거로움 해소.",
    cater2Label: "인쇄 연계: ", cater2Desc: "전용 컵홀더 및 스티커 디자인·인쇄와 결합해 완성도 높은 생카·전시 연출 가능.",
    priceTitle: "공간 대관 요금 (전시회 / 아이돌 생카 / 플리마켓)",
    priceSub: "대관 시 지상 1층(1F)과 지하 1층(B1) 전체 공간을 이용하실 수 있습니다.",
    priceWeekdayTitle: "월요일 – 목요일",
    priceWeekendTitle: "금요일 및 공휴일",
    priceTime: "이용 시간 (세팅·철수 포함) 10:00 - 20:00",
    termsTitle: "결제, 보증금 및 취소 규정",
    term1: "상기 요금은 부가세(5%) 별도이며, 세금계산서/통편 번호 필요 시 사전에 알려주시기 바랍니다.",
    term2: "대관 시 보증금 20%를 별도 수령하며, 철수 당일 파손 여부 확인 후 전액 환불해 드립니다.",
    term3: "결제 방식: 예약 확정 시 「보증금 20% + 대관료 50%」 입금, 입장 7일 전 「잔금 50%」 입금.",
    term4: "취소 규정: 이용일 3개월 이상 전 취소 시 보증금 20% 환불 및 기납부 대관료 25% 위약금; 3개월 이내 취소 시 보증금 20% 환불 및 기납부 대관료 50% 위약금.",
    equipTitle: "공간 평면도 및 대관 장비 목록",
    equipSub: "기본 하드웨어, 2단 가챠 머신, 세팅 도구 및 청소 용품이 모두 포함되어 있습니다.",
    fpOfficialTitle: "공식 공간 평면도 (1F + B1)",
    fpUnit: "단위: cm (현장 실측 기준)",
    fpNote1: "통유리창 2면(약 200cm) 광고 시트지 시공 가능 (별도 문의).",
    fpNote2: "벽면 부착은 종이 테이프, 마스킹 테이프, 화이트 블루택만 허용됩니다.",
    fpNote3: "후방 공간 및 화장실은 대관자 전용이며, 지하 1층은 신발을 벗고 입장해야 합니다.",
    invTitle: "대관 장비 및 세팅 도구 목록",
    invCat1: "가구, 영상·음향 및 조명",
    invCat2: "세팅 도구 및 현장 소모품",
    invCat3: "가챠 머신 및 청소 용품",
    eq_table: "접이식 테이블 × 5", eq_blackcloth: "블랙 테이블보 × 5", eq_whitecloth: "화이트 테이블보 × 5",
    eq_foldchair: "접이식 의자 × 4", eq_roundchair: "화이트 원형 의자 × 20",
    eq_stand: "화이트 전시대 × 3 (1개는 캡슐 수거함)", eq_sofa: "빈백 소파 × 4 (B1)",
    eq_cushion: "방석 × 20 (B1)", eq_fan: "선풍기 × 2 / 냉풍기 × 1",
    eq_proj: "프로젝터 × 2세트 (리모컨 포함)", eq_speaker: "블루투스 스피커 × 2 (충전선 포함)",
    eq_tv: "레트로 TV (카메라 포함)", eq_light1: "레일 조명(롱) × 11",
    eq_light2: "레일 조명(원형) × 18", eq_rail: "액자 레일 와이어 × 20세트",
    eq_board: "화이트보드 × 1 (마카·지우개·자석)",
    eq_scissor: "가위 × 1", eq_knife: "커터칼 × 2", eq_cloth: "행주 × 1",
    eq_bag: "쓰레기봉투 × 1", eq_ext: "멀티탭 × 3", eq_ac: "에어컨 리모컨 × 1",
    eq_putty: "화이트 블루택 (예비용)", eq_gaffer: "천 테이프 × 1롤", eq_masking: "마스킹 테이프 × 1롤",
    eq_gacha: "2단 가챠 머신 × 1", eq_capsule: "가챠 캡슐 × 약 400개", eq_token: "코인 × 약 400개",
    eq_broom: "빗자루 세트 × 1", eq_spray: "분무기 × 1", eq_scraper: "플라스틱 헤라 × 1",
    invFooterNote: "※ 철수 후 장비 및 공간 상태를 확인하여 이상이 없을 시 보증금을 전액 환불해 드립니다.",
    designTitle: "디자인 서비스 메뉴",
    designSub: "원하는 항목을 클릭하면 아래 통합 문의 양식에 자동으로 추가됩니다.",
    d1Title: "행사 메인 포스터 디자인", d1Desc: "전시·생카 메인 비주얼 레이아웃 및 SNS 홍보 이미지 리사이징.",
    d2Title: "엽서 / 입장 특전 카드 디자인", d2Desc: "양면 디자인 및 안내 문구 편집, 입장 특전·기념 카드 제작.",
    d3Title: "1F 통유리 시트지 디자인", d3Desc: "Muxu 1F 약 200cm 유리창 비율에 맞춘 포토존 외관 시트지 디자인.",
    d4Title: "음료 컵홀더 / 스티커 디자인", d4Desc: "음료 케이터링과 연계하여 통일감 있는 특전 굿즈 제작.",
    d5Title: "맞춤형 굿즈 디자인", d5Desc: "아크릴 스탠드, 핀버튼, 키링, 에코백 등 행사 판매·증정용 디자인.",
    d6Title: "기타 디자인 문의", d6Desc: "기타 디자인 제작이 필요하신 경우 별도로 문의해 주세요.",
    printTitle: "인쇄 상품 안내",
    printSub: "디자인 완료 후 바로 인쇄·검수하여 행사 당일 Muxu 현장에 비치해 드립니다.",
    p1Title: "대형 포스터 출력", p1Desc: "A1 / A2 / B2 규격, 1F 레일 규격에 맞춰 출력 및 현장 전달.",
    p2Title: "엽서 / 포토카드 인쇄", p2Desc: "유광, 무광, 홀로그램(레이저) 등 다양한 코팅 옵션을 제공합니다.",
    p3Title: "유리창 시트지 출력·시공", p3Desc: "행사 전 전문 시공 완료로 기포 걱정 없는 깔끔한 외관 연출.",
    p4Title: "맞춤 컵홀더 / 라벨 스티커", p4Desc: "음료 케이터링 옵션과 바로 결합하거나 현장 증정용으로 활용.",
    p5Title: "소량 맞춤 굿즈 제작", p5Desc: "아크릴 스탠드, 뱃지, 포토카드 세트 등 전시 후 추가 인쇄 가능.",
    btnAdd: "+ 문의 목록에 추가", btnAdded: "✓ 추가됨", btnInquireOther: "문의 양식으로 이동 ↓",
    catDesign: "디자인", catPrint: "인쇄",
    formTitle: "통합 수요 양식 및 오프라인 답사 예약",
    formSub: "기본 정보와 원하시는 서비스를 작성해 주시면 공식 이메일(muxu.studio13@gmail.com)로 자동 발송되어 빠른 견적과 현장 답사 일정을 안내해 드립니다.",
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
    lblEventDate: "예정 행사 기간 / 납기 구간",
    dateRangeSep: "~", ariaDateStart: "시작 날짜", ariaDateEnd: "종료 날짜",
    errDateRange: "종료 날짜는 시작 날짜보다 빠를 수 없습니다.",
    lblGuests: "예상 참여 인원",
    optGuest1: "20명 이하", optGuest2: "20–40명 (권장 규모)", optGuest3: "온라인 제작만 진행",
    lblServices: "필요 서비스 선택 (복수 선택 가능)",
    srvVenueWeekday: "공간 대관: 월–목 (NTD 7,000)",
    srvVenueWeekend: "공간 대관: 금요일 및 공휴일 (NTD 8,500)",
    srvCatering: "음료 케이터링 (선택)",
    srvDesign: "온라인 그래픽 디자인",
    srvPrinting: "인쇄 제작 및 현장 전달",
    visitTitle: "오프라인 현장 답사 및 상담 예약",
    lblVisitNeed: "현장 답사 및 대면 상담을 예약하시겠습니까?",
    optVisitYes: "네, 현장 답사를 예약합니다 (타이베이 신이구)",
    optVisitNo: "아니요, 온라인 견적 및 상담만 먼저 받겠습니다",
    lblVisitDate: "희망 답사 요일",
    optDay1: "월요일", optDay2: "화요일", optDay3: "수요일", optDay4: "목요일",
    optDay5: "금요일", optDay6: "토요일", optDay7: "일요일", optDayAny: "요일 무관 (별도 협의)",
    lblVisitSlot: "희망 답사 시간대",
    optSlot1: "평일 오후 (13:00–17:00)", optSlot2: "평일 저녁 (18:00–20:30)", optSlot3: "주말 (별도 협의)", optSlot4: "종일 가능",
    lblNotes: "행사 상세 내용 및 기타 요청사항",
    phNotes: "전시 주제, 세금계산서 필요 여부, 예상 인쇄 수량 등을 적어주세요...",
    btnSubmit: "통합 문의 보내기", btnSending: "전송 중…", btnReset: "초기화",
    resTitle: "✓ Muxu 공식 이메일로 자동 발송되었습니다",
    resSentDesc: "문의 내용이 muxu.studio13@gmail.com으로 정상 전달되었습니다. 확인 후 이메일 또는 SNS로 빠르게 연락드리겠습니다.",
    btnSendIg: "@muxu.tw 인스타그램 DM 보내기 (예비) ↗",
    errSendTitle: "문의 전송 실패",
    errSendFallback: "현재 자동 이메일 발송에 실패했습니다. 잠시 후 다시 시도하거나 @muxu.tw 인스타그램 DM으로 문의해 주세요.",
    errNetwork: "네트워크 오류가 발생했습니다. 연결 상태를 확인 후 다시 시도하거나 @muxu.tw 인스타그램 DM으로 문의해 주세요.",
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
    navSpace: "スペース", navPrice: "利用料金", navEquip: "見取り図・備品",
    navDesign: "デザイン", navPrint: "印刷商品", navForm: "お問い合わせ",
    eyebrow: "ORDER · COLLISION · REBIRTH ｜ 秩序・衝突・新生",
    heroTitle: "デザイン × 印刷 × 会場レンタル<br />ワンストップ展示・イベント空間",
    heroDesc: "台北信義区・MRT麟光駅から徒歩4分。1F+B1の2フロア貸切スペースとドリンクケータリングに加え、ポスター・グッズのデザインから印刷・当日納品まで単一窓口で完結します。",
    heroBtn1: "見積り・内見を予約する",
    heroBtn2: "利用料金・見取り図を見る",
    stat1: "2フロア多目的空間",
    stat2Num: "20–40名", stat2: "推奨収容人数",
    stat3Num: "3-in-1", stat3: "デザイン・印刷・会場統合",
    stat4Num: "10:00–20:00", stat4: "1日の利用時間枠",
    spaceTitle: "スペース紹介",
    spaceSub: "展示会、推し活・センイルカフェ、マルシェ、個展、ポップアップに最適です。",
    spaceC1Title: "アクセス・規模",
    addrLabel: "住所：", addrVal: "台北市信義区和平東路三段391巷13号 1F・B1",
    mrtLabel: "アクセス：", mrtVal: "MRT文湖線「麟光駅」より徒歩約4分",
    capLabel: "収容人数：", capVal: "約20〜40名（1F・B1含む）",
    igLabel: "写真・空き状況：", igPrefix: "公式Instagramをご覧ください",
    spaceC2Title: "フロア別機能",
    f1ZoneLabel: "1F 展示スペース：",
    f1ZoneDesc: "約200cmのガラス窓2面（広告ステッカー相談可）、ピクチャーレール、棚、プロジェクター、レトロTV完備。",
    b1ZoneLabel: "B1 多目的スペース：",
    b1ZoneDesc: "多目的エリア・土足厳禁エリア（靴を脱いで入室）に分かれ、ビーズクッション、座布団、ホワイトボード等を完備。",
    spaceC3Title: "ドリンクケータリング（オプション）",
    cater1Label: "カスタム手配：", cater1Desc: "人数やテーマに合わせたドリンク提供で、買い出しや運搬の手間を削減します。",
    cater2Label: "印刷連携：", cater2Desc: "オリジナルカップホルダーやステッカーのデザイン・印刷と組み合わせて統一感を演出できます。",
    priceTitle: "会場レンタル料金（展示会 / 推し活・生誕祭 / マルシェ）",
    priceSub: "1FおよびB1の全スペースをご利用いただけます。",
    priceWeekdayTitle: "月曜日〜木曜日",
    priceWeekendTitle: "金曜日および祝日",
    priceTime: "利用時間（搬入・撤収含む）10:00 - 20:00",
    termsTitle: "お支払い・保証金・キャンセル規定",
    term1: "上記料金は税別（見積総額の5%）です。統一番号（統編）が必要な場合は事前にお知らせください。",
    term2: "別途20%の保証金をお預かりし、撤収当日に破損等がないことを確認後、全額返金いたします。",
    term3: "お支払い方法：予約確定時に「保証金20%＋利用料50%」、搬入7日前に「残金50%」をお支払いください。",
    term4: "キャンセル規定：利用日の3ヶ月前までの無断キャンセルは保証金20%返金・既払利用料25%没収；3ヶ月以内の場合は保証金20%返金・既払利用料50%没収となります。",
    equipTitle: "フロア見取り図・レンタル備品リスト",
    equipSub: "基本設備、2段ガチャマシン、設営ツール、清掃備品を完備しています。",
    fpOfficialTitle: "公式フロア見取り図 (1F + B1)",
    fpUnit: "単位：cm（現地実測を優先）",
    fpNote1: "ガラス窓2面（約200cm）は広告ステッカー施工が可能です（要別途相談）。",
    fpNote2: "壁面への貼り付けは紙テープ・マスキングテープ・白色ひっつき虫のみ使用可能です。",
    fpNote3: "後方スペース・トイレは利用者専用です。B1多目的スペースは靴を脱いでご利用ください。",
    invTitle: "レンタル備品・設営ツール一覧",
    invCat1: "家具・AV・照明設備",
    invCat2: "設営ツール・消耗品",
    invCat3: "ガチャマシン・清掃備品",
    eq_table: "折りたたみテーブル × 5", eq_blackcloth: "黒テーブルクロス × 5", eq_whitecloth: "白テーブルクロス × 5",
    eq_foldchair: "折りたたみ椅子 × 4", eq_roundchair: "白丸椅子 × 20",
    eq_stand: "白展示台 × 3（1台はカプセル回収箱）", eq_sofa: "ビーズクッション × 4（B1）",
    eq_cushion: "座布団 × 20（B1）", eq_fan: "扇風機 × 2 / 冷風扇 × 1",
    eq_proj: "プロジェクター × 2組（リモコン付）", eq_speaker: "Bluetoothスピーカー × 2（充電線付）",
    eq_tv: "レトロTV（カメラ付）", eq_light1: "スポットライト（ロング）× 11",
    eq_light2: "スポットライト（丸形）× 18", eq_rail: "ピクチャーレール × 20組",
    eq_board: "ホワイトボード × 1（ペン・イレーザー・磁石）",
    eq_scissor: "ハサミ × 1", eq_knife: "カッター × 2", eq_cloth: "雑巾 × 1",
    eq_bag: "ゴミ袋 × 1", eq_ext: "延長コード × 3", eq_ac: "エアコンリモコン × 1",
    eq_putty: "白色ひっつき虫（予備）", eq_gaffer: "布テープ × 1巻", eq_masking: "マスキングテープ × 1巻",
    eq_gacha: "2段ガチャマシン × 1", eq_capsule: "ガチャカプセル × 約400個", eq_token: "専用コイン × 約400枚",
    eq_broom: "ほうきセット × 1", eq_spray: "霧吹き × 1", eq_scraper: "プラスチックヘラ × 1",
    invFooterNote: "※ 撤収後に備品と会場の状態を確認し、問題がなければ保証金を返金いたします。工具箱内に備品リスト・見取り図・利用規約を同梱しています。",
    designTitle: "デザインサービスメニュー",
    designSub: "気になる項目をクリックすると、下部のお問い合わせフォームに自動追加されます。",
    d1Title: "メインビジュアルポスター", d1Desc: "展示・センイルカフェのメインポスター制作、SNS用サイズ展開も対応。",
    d2Title: "ポストカード・入場特典", d2Desc: "両面デザイン・情報レイアウト。来場特典や記念カードに最適。",
    d3Title: "1F 窓ステッカーデザイン", d3Desc: "Muxu 1Fの約200cm窓サイズに合わせたフォトスポット用デザイン。",
    d4Title: "カップホルダー・ステッカー", d4Desc: "ケータリングと組み合わせられる統一感あるイベント特典デザイン。",
    d5Title: "オリジナルグッズデザイン", d5Desc: "アクリルスタンド、缶バッジ、キーホルダー、トートバッグ等。",
    d6Title: "その他のデザイン相談", d6Desc: "その他のデザイン制作のご要望は、別途お気軽にお問い合わせください。",
    printTitle: "印刷商品ラインナップ",
    printSub: "デザイン入稿から印刷・検品まで一括対応し、開催当日にMuxu会場へ直接ご用意します。",
    p1Title: "大判ポスター印刷", p1Desc: "A1 / A2 / B2サイズ。1Fピクチャーレール規格に合わせ、持ち運び不要。",
    p2Title: "ポストカード・トレカ印刷", p2Desc: "グロス・マット・レーザー（ホログラム）など、多彩なラミネート加工からお選びいただけます。",
    p3Title: "窓ステッカー印刷・施工", p3Desc: "開催前にプロが綺麗に貼り付け施工。気泡やズレの心配なし。",
    p4Title: "カップホルダー・シール印刷", p4Desc: "ケータリングドリンクへの装着や来場者特典として活用可能。",
    p5Title: "小ロットオリジナルグッズ", p5Desc: "アクリルスタンド、缶バッジ等。展示終了後の追加増刷にも対応。",
    btnAdd: "+ リストに追加", btnAdded: "✓ 追加済み", btnInquireOther: "フォームから相談 ↓",
    catDesign: "デザイン", catPrint: "印刷",
    formTitle: "統合お問い合わせ・内見予約フォーム",
    formSub: "必要事項をご記入いただくと、公式メール（muxu.studio13@gmail.com）へ自動送信され、お見積り案内と現地内見の日程調整を行います。",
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
    lblEventDate: "開催予定期間 / 納品希望区間",
    dateRangeSep: "〜", ariaDateStart: "開始日", ariaDateEnd: "終了日",
    errDateRange: "終了日は開始日以降の日付を選択してください。",
    lblGuests: "想定参加人数",
    optGuest1: "20名以下", optGuest2: "20〜40名（推奨規模）", optGuest3: "オンライン制作のみ",
    lblServices: "ご希望サービス（複数選択可）",
    srvVenueWeekday: "会場レンタル：月〜木（NTD 7,000）",
    srvVenueWeekend: "会場レンタル：金・祝日（NTD 8,500）",
    srvCatering: "ドリンクケータリング（任意）",
    srvDesign: "オンライングラフィックデザイン",
    srvPrinting: "印刷制作・会場納品",
    visitTitle: "現地内見・対面相談のご予約",
    lblVisitNeed: "事前の現地内見・対面相談をご希望ですか？",
    optVisitYes: "はい、現地内見を予約します（台北市信義区）",
    optVisitNo: "いいえ、まずはオンライン見積りのみ希望します",
    lblVisitDate: "内見希望曜日",
    optDay1: "月曜日", optDay2: "火曜日", optDay3: "水曜日", optDay4: "木曜日",
    optDay5: "金曜日", optDay6: "土曜日", optDay7: "日曜日", optDayAny: "いつでも可・相談",
    lblVisitSlot: "ご希望時間帯",
    optSlot1: "平日午後（13:00–17:00）", optSlot2: "平日夜間（18:00–20:30）", optSlot3: "土日祝（別途調整）", optSlot4: "終日可能",
    lblNotes: "イベント詳細・その他ご要望",
    phNotes: "テーマ、統一番号の有無、印刷予定枚数、ケータリングのご希望等をお知らせください...",
    btnSubmit: "お問い合わせを送信する", btnSending: "送信中…", btnReset: "リセット",
    resTitle: "✓ Muxu 公式メールへ自動送信しました",
    resSentDesc: "お問い合わせ内容は muxu.studio13@gmail.com へ届きました。確認後、メールまたはSNSにてご連絡いたします。",
    btnSendIg: "@muxu.tw Instagram DMで送る（予備） ↗",
    errSendTitle: "送信に失敗しました",
    errSendFallback: "現在メールを自動送信できません。時間をおいて再試行いただくか、@muxu.tw Instagram DMよりご連絡ください。",
    errNetwork: "通信エラーが発生しました。接続をご確認のうえ再試行いただくか、@muxu.tw Instagram DMよりご連絡ください。",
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

  const selectedIds = new Map();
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
        } else if (key === "btnSubmit" && el.disabled && dict.btnSending) {
          el.textContent = dict.btnSending;
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    updateCardButtons();
    renderSelectedSummary();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Form Submission (POST /api/inquiry -> muxu.studio13@gmail.com)
  const form = document.getElementById("muxu-form");
  const submitBtn = document.getElementById("submit-btn");
  const formError = document.getElementById("form-error");
  const formErrorMsg = document.getElementById("form-error-msg");
  const resultPanel = document.getElementById("result-panel");
  const resultText = document.getElementById("result-text");
  const resetBtn = document.getElementById("reset-btn");
  const eventDateStart = document.getElementById("event-date-start");
  const eventDateEnd = document.getElementById("event-date-end");

  if (eventDateStart && eventDateEnd) {
    eventDateStart.addEventListener("change", () => {
      eventDateEnd.min = eventDateStart.value || "";
      if (eventDateEnd.value && eventDateStart.value && eventDateEnd.value < eventDateStart.value) {
        eventDateEnd.value = eventDateStart.value;
      }
    });
  }

  let isSubmitting = false;

  function showFormError(message) {
    formErrorMsg.textContent = message;
    formError.classList.remove("hidden");
    formError.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function hideFormError() {
    formError.classList.add("hidden");
    formErrorMsg.textContent = "";
  }

  function clearSelectedItems() {
    selectedIds.clear();
    updateCardButtons();
    renderSelectedSummary();
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const dict = I18N[currentLang];
    hideFormError();
    resultPanel.classList.add("hidden");

    const checkedEls = Array.from(document.querySelectorAll('input[name="services"]:checked'));
    if (checkedEls.length === 0) {
      showFormError(dict.alertService);
      return;
    }

    const eventDateStartVal = eventDateStart ? eventDateStart.value : "";
    const eventDateEndVal = eventDateEnd ? eventDateEnd.value : "";
    if (eventDateStartVal && eventDateEndVal && eventDateEndVal < eventDateStartVal) {
      showFormError(dict.errDateRange);
      return;
    }

    const serviceMap = {
      venue_weekday: dict.srvVenueWeekday,
      venue_weekend: dict.srvVenueWeekend,
      catering: dict.srvCatering,
      design: dict.srvDesign,
      printing: dict.srvPrinting,
    };
    const checkedValues = checkedEls.map((el) => el.value);
    const checkedLabels = checkedValues.map((v) => serviceMap[v]);

    const name = document.getElementById("client-name").value.trim();
    const email = document.getElementById("client-email").value.trim();
    const rawSocial = document.getElementById("client-social").value.trim();
    const social = rawSocial || dict.sumNone;
    const typeSelect = document.getElementById("event-type");
    const eventType = typeSelect.options[typeSelect.selectedIndex].textContent;

    let rawEventDate = "";
    if (eventDateStartVal && eventDateEndVal) {
      rawEventDate = `${eventDateStartVal} ${dict.dateRangeSep} ${eventDateEndVal}`;
    } else if (eventDateStartVal) {
      rawEventDate = eventDateStartVal;
    } else if (eventDateEndVal) {
      rawEventDate = `${dict.dateRangeSep} ${eventDateEndVal}`;
    }
    const eventDate = rawEventDate || dict.sumUnset;

    const guestSelect = document.getElementById("guest-count");
    const guestCount = guestSelect.options[guestSelect.selectedIndex].textContent;
    const visitSelect = document.getElementById("visit-need");
    const visitVal = visitSelect.value;
    const visitText = visitSelect.options[visitSelect.selectedIndex].textContent;
    const visitDaySelect = document.getElementById("visit-date");
    const rawVisitDate = visitDaySelect.options[visitDaySelect.selectedIndex].textContent;
    const visitDate = rawVisitDate || dict.sumUnset;
    const slotSelect = document.getElementById("visit-slot");
    const visitSlot = slotSelect.options[slotSelect.selectedIndex].textContent;
    const rawNotes = document.getElementById("event-notes").value.trim();
    const notes = rawNotes || dict.sumNone;
    const website = (document.getElementById("website")?.value || "").trim();

    const pickedList = Array.from(selectedIds.entries()).map(([id, cat]) => {
      const catLabel = cat === "design" ? dict.catDesign : dict.catPrint;
      return `[${catLabel}] ${getItemTitle(id)}`;
    });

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
    const summaryText = summaryLines.join("\n");

    const payload = {
      clientName: name,
      clientEmail: email,
      clientSocial: rawSocial,
      eventType,
      eventDate: rawEventDate,
      eventDateStart: eventDateStartVal,
      eventDateEnd: eventDateEndVal,
      guestCount,
      services: checkedLabels,
      selectedItems: pickedList,
      visitNeed: visitText,
      visitDate: visitVal === "yes" ? rawVisitDate : "",
      visitSlot: visitVal === "yes" ? visitSlot : "",
      eventNotes: rawNotes,
      lang: currentLang,
      summaryText,
      website,
    };

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = dict.btnSending;

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        showFormError(data.error || dict.errSendFallback);
        return;
      }

      resultText.textContent = summaryText;
      resultPanel.classList.remove("hidden");
      form.reset();
      if (eventDateEnd) eventDateEnd.min = "";
      clearSelectedItems();
      resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch {
      showFormError(dict.errNetwork);
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = I18N[currentLang].btnSubmit;
    }
  });

  resetBtn.addEventListener("click", () => {
    clearSelectedItems();
    if (eventDateEnd) eventDateEnd.min = "";
    hideFormError();
    resultPanel.classList.add("hidden");
  });

  applyLanguage(currentLang);
});
