/* ANDO POOL VILLA — i18n + interactions */
(function () {
  "use strict";

  var I18N = {
    ko: {
      "nav.about": "안도", "nav.water": "물", "nav.rooms": "공간", "nav.amen": "시설",
      "nav.info": "이용안내", "nav.loc": "위치", "nav.book": "예약하기",
      "hero.eyebrow": "JEJU · HALLIM · PRIVATE POOL VILLA",
      "hero.t": "안도",
      "hero.sub": "숲이 건네는 다정한 숨결, 그 품에 안긴 푸른 물결. 하루 한 팀만을 위한 제주 한림의 프라이빗 독채 풀빌라.",
      "hero.cta1": "예약하기", "hero.cta2": "공간 둘러보기",
      "hero.m1": "전용 온수풀 · 연중 24시간", "hero.m2": "2층 프라이빗 자쿠지",
      "hero.m3": "독채 105㎡ · 최대 6인", "hero.m4": "제주공항에서 40분",
      "about.lbl": "ABOUT 安道", "about.title": "숲과 물이 머무는 공간",
      "about.p1": "세상의 소음이 아득히 멀어지고, 오직 자연의 정직한 속도만 남은 한림의 깊은 숲속. 이곳에 서면 나뭇잎을 스치는 청량한 바람과 마음의 결을 잔잔하게 고르는 물결 소리가 먼저 당신을 반깁니다.",
      "about.p2": "안도풀빌라는 호스트가 자연의 결을 따라 직접 지어 올린 독채입니다. 빛이 머물다 가는 자리, 자연을 가로막지 않고 그 일부가 되도록 설계한 장식 없는 콘크리트 벽면이 매 순간 변하는 제주의 햇살과 바람을 받아냅니다.",
      "about.quote": "“창을 열면 쏟아지는 푸른 숲과, 나른하게 일렁이는 우리만의 물속에서 — 삶이 맑아지는 깊은 서정을 시작해 보세요.”",
      "about.cap": "HALLIM · SANGDAE-RI",
      "water.lbl": "THREE WATERS", "water.title": "안도풀빌라의 세 가지 물",
      "water.lead": "숲 한가운데 오직 한 팀만을 위해 준비된 온수 수영장, 2층 침실 맞은편의 프라이빗 자쿠지, 그리고 숯불과 장작이 타오르는 밤의 화로. 물과 불이 함께 머무는 하루를 보내세요.",
      "water.pool.t": "전용 온수풀", "water.pool.en": "Heated Private Pool",
      "water.pool.d": "사계절 24시간, 오직 한 팀만을 위한 수영장. 주변의 시선은 짙은 녹음 뒤로 완전히 숨겨둔 채 새들의 지저귐을 배경음악 삼아 유영해 보세요. 밤이면 물 위로 쏟아지는 별빛이 또 다른 풍경이 됩니다.",
      "water.jac.t": "프라이빗 자쿠지", "water.jac.en": "Jacuzzi & Spa",
      "water.jac.d": "2층 침실 맞은편, 거친 듯 부드러운 콘크리트 질감과 원시림을 닮은 식물들 사이의 은밀한 아지트. 오후의 나른한 햇살이 물 표면에 부서지는 순간도, 해 저문 밤 숲의 서늘한 공기를 마시며 즐기는 스파도 좋습니다.",
      "water.fire.t": "불멍과 바비큐", "water.fire.en": "Fire Pit & BBQ",
      "water.fire.d": "도시의 소음이 아득히 멀어진 까만 제주의 밤하늘 아래, 우리만의 개별 바비큐 공간에 따스한 불씨가 지펴집니다. 타닥타닥 타오르는 장작 소리를 배경 삼아 깊은 사색에 잠겨 보세요.",
      "rooms.lbl": "THE SPACES", "rooms.title": "105㎡, 두 개의 층으로 나뉜 하루",
      "rooms.lead": "1층과 2층에 각각 침실과 욕실을 두어, 함께 머물러도 서로의 시간을 침범하지 않습니다. 템퍼 퀸 매트리스와 구스 침구, 다이슨 공기청정기가 숲속의 잠을 완성합니다.",
      "rm.living.t": "1층 거실", "rm.living.d": "큰 창과 식물, 낮은 소파. 대화가 길어지는 자리.",
      "rm.kit.t": "주방 · 다이닝", "rm.kit.d": "네스프레소, 와인잔, 조리도구와 6인 식탁.",
      "rm.bed1.t": "1층 침실", "rm.bed1.d": "템퍼 퀸 매트리스 · 구스 침구 · 다이슨 공기청정기.",
      "rm.bed2.t": "2층 침실 · 라운지", "rm.bed2.d": "통창 너머 숲, 소파와 퀸 베드.",
      "rm.bath.t": "욕실 2개", "rm.bath.d": "층마다 하나씩. 다이슨 슈퍼소닉 구비.",
      "amen.lbl": "AMENITIES", "amen.title": "조용한 하루를 위한 준비",
      "amen.g1": "BED", "amen.a1": "템퍼 오리지널 퀸 매트리스 (2개)", "amen.a2": "자리아 구스 침구 · 면 침구",
      "amen.a3": "수건 · 필수용품", "amen.a4": "옷걸이 · 의류 보관 공간",
      "amen.g2": "TECH & COMFORT", "amen.b1": "75인치 TV · 넷플릭스 · 디즈니+", "amen.b2": "제네바 블루투스 오디오",
      "amen.b3": "다이슨 공기청정기", "amen.b4": "다이슨 슈퍼소닉 헤어드라이어", "amen.b5": "LG 스타일러 · 건조기",
      "amen.g3": "KITCHEN", "amen.c1": "주방 · 식기 · 조리도구", "amen.c2": "네스프레소 커피머신",
      "amen.c3": "냉장고 · 전자레인지 · 토스터", "amen.c4": "와인잔 · 6인 식탁", "amen.c5": "숯 바비큐 그릴 (옵션)",
      "amen.g4": "OUTDOOR & SERVICE", "amen.d1": "전용 온수풀 · 화로 · 선베드", "amen.d2": "전용 뒷마당 (울타리 완비)",
      "amen.d3": "건물 부지 내 무료 주차", "amen.d4": "셀프 체크인 (키패드)", "amen.d5": "짐 보관 · 장기 숙박 가능",
      "info.lbl": "STAY INFO", "info.title": "이용 안내",
      "info.k1": "CHECK IN / OUT", "info.v1": "<b>체크인 16:00</b> 이후 · <b>체크아웃 11:00</b> 이전 (셀프 체크인 · 키패드)",
      "info.k2": "GUESTS", "info.v2": "기준 2인 / 최대 6인 · 침실 2 · 침대 2 · 욕실 2 · 독채 105㎡",
      "info.k3": "EXTRA", "info.v3": "기준 인원 초과 시 1인당 <b>30,000원</b> · 바비큐 숯·장작 세트 <b>30,000원</b>",
      "info.k4": "BREAKFAST", "info.v4": "조식은 제공하지 않습니다 · 주방과 네스프레소를 자유롭게 이용하세요",
      "info.k5": "QUIET", "info.v5": "<b>21:00 ~ 05:00</b>는 조용히 이용해 주세요 · 반려동물 동반 불가 · 실내 금연",
      "info.k6": "DEPOSIT", "info.v6": "보증금 없음 · 주차 무료",
      "info.k7": "LICENSE", "info.v7": "농어촌민박사업 허가 · 제주 한림읍 제962호",
      "loc.lbl": "LOCATION", "loc.title": "서쪽 바다까지 10분, 숲속의 주소",
      "loc.addr": "제주특별자치도 제주시<br>한림읍 한상로 116-6", "loc.addrEn": "116-6, Hansang-ro, Hallim-eup, Jeju-si, Jeju-do, Korea",
      "book.t1": "에어비앤비", "book.t2": "네이버", "book.t3": "트립닷컴",
            "loc.d1": "협재 · 곽지 해수욕장", "loc.d2": "제주국제공항", "loc.d3": "모디카 (카페)", "loc.d4": "우무 (한림점)",
      "loc.naver": "네이버 지도", "loc.kakao": "카카오맵", "loc.google": "Google 지도",
      "loc.note": "숲으로 둘러싸여 주변에 상점이 많지 않습니다. 오는 길에 장을 보고 들어오시면 더 여유로운 하루가 됩니다.",
      "book.lbl": "RESERVATION", "book.title": "예약 안내",
      "book.lead": "하루 한 팀만 머무는 독채입니다. 원하시는 날짜의 예약 가능 여부와 요금은 아래 채널에서 바로 확인하실 수 있습니다.",
      "book.rv": "후기 219개", "book.super": "슈퍼호스트 · 게스트 선호", "book.rv2": "리뷰 17개",
      "book.pay": "네이버페이 간편 결제 · 연박 할인", "book.rv3": "강력 추천",
      "book.global": "해외 결제 · 다국어 지원", "book.go": "예약하기", "book.call": "전화 문의",
      "book.insta": "인스타그램 @ando_poolvilla",
      "foot.addr": "제주특별자치도 제주시 한림읍 한상로 116-6", "foot.lic": "농어촌민박사업 허가 제주 한림읍 제962호",
      "foot.menu": "MENU", "foot.connect": "CONNECT", "foot.team": "제주 한림 · 하루 한 팀 프라이빗 독채"
    },
    en: {
      "nav.about": "Ando", "nav.water": "Water", "nav.rooms": "Spaces", "nav.amen": "Amenities",
      "nav.info": "Stay", "nav.loc": "Location", "nav.book": "Book",
      "hero.eyebrow": "JEJU · HALLIM · PRIVATE POOL VILLA",
      "hero.t": "Ando",
      "hero.sub": "A gentle breath of the forest, a blue ripple held inside it. A private pool villa in Hallim, Jeju — one party a day, and no one else.",
      "hero.cta1": "Book a stay", "hero.cta2": "Explore the villa",
      "hero.m1": "Heated pool · 24h, all year", "hero.m2": "Private jacuzzi on 2F",
      "hero.m3": "Whole villa 105㎡ · up to 6", "hero.m4": "40 min from Jeju Airport",
      "about.lbl": "ABOUT 安道", "about.title": "A place where forest and water stay",
      "about.p1": "Deep in the forest of Hallim, where the noise of the world falls far away and only the honest pace of nature remains. Stand here and the cool wind through the leaves and the sound of calm water come to greet you first.",
      "about.p2": "Ando Pool Villa was built by the host himself, following the grain of the land. Its bare concrete walls were designed not to block nature but to become part of it, quietly receiving Jeju's shifting light and wind.",
      "about.quote": "“Open the window to the pouring green forest, and step into your own slowly rippling water — begin a deeper, clearer kind of rest.”",
      "about.cap": "HALLIM · SANGDAE-RI",
      "water.lbl": "THREE WATERS", "water.title": "Three waters of Ando",
      "water.lead": "A heated pool in the middle of the forest, prepared for one party only; a private jacuzzi opposite the second-floor bedroom; and a fire pit where charcoal and wood burn into the night.",
      "water.pool.t": "Heated private pool", "water.pool.en": "Heated Private Pool",
      "water.pool.d": "Open 24 hours, all year, for your party alone. Hidden behind dense greenery, swim with birdsong as your soundtrack. After dark, starlight falls across the water and the scene changes entirely.",
      "water.jac.t": "Private jacuzzi", "water.jac.en": "Jacuzzi & Spa",
      "water.jac.d": "Opposite the second-floor bedroom, a secluded nook of raw concrete and jungle-like plants. Warm afternoon light breaks on the surface; at dusk, the cool forest air makes the spa even better.",
      "water.fire.t": "Fire pit & BBQ", "water.fire.en": "Fire Pit & BBQ",
      "water.fire.d": "Under a black Jeju sky far from the city, a fire is lit in your own barbecue corner. Let the crackle of burning wood be the soundtrack to a long, quiet thought.",
      "rooms.lbl": "THE SPACES", "rooms.title": "105㎡, a day divided into two floors",
      "rooms.lead": "A bedroom and a bathroom on each floor, so a group can stay together without crowding each other. Tempur queen mattresses, goose-down bedding and Dyson air purifiers complete the forest sleep.",
      "rm.living.t": "Living room · 1F", "rm.living.d": "Big windows, plants and a low sofa. Where conversation runs long.",
      "rm.kit.t": "Kitchen · Dining", "rm.kit.d": "Nespresso, wine glasses, cookware and a table for six.",
      "rm.bed1.t": "Bedroom · 1F", "rm.bed1.d": "Tempur queen mattress · goose-down bedding · Dyson purifier.",
      "rm.bed2.t": "Bedroom & lounge · 2F", "rm.bed2.d": "Forest through full-height windows, a sofa and a queen bed.",
      "rm.bath.t": "Two bathrooms", "rm.bath.d": "One on each floor. Dyson Supersonic included.",
      "amen.lbl": "AMENITIES", "amen.title": "Prepared for a quiet day",
      "amen.g1": "BED", "amen.a1": "Tempur Original queen mattresses (2)", "amen.a2": "Zaria goose-down · cotton bedding",
      "amen.a3": "Towels · essentials", "amen.a4": "Hangers · clothing storage",
      "amen.g2": "TECH & COMFORT", "amen.b1": "75-inch TV · Netflix · Disney+", "amen.b2": "Geneva Bluetooth audio",
      "amen.b3": "Dyson air purifier", "amen.b4": "Dyson Supersonic hair dryer", "amen.b5": "LG Styler · dryer",
      "amen.g3": "KITCHEN", "amen.c1": "Kitchen · tableware · cookware", "amen.c2": "Nespresso machine",
      "amen.c3": "Fridge · microwave · toaster", "amen.c4": "Wine glasses · table for six", "amen.c5": "Charcoal BBQ grill (option)",
      "amen.g4": "OUTDOOR & SERVICE", "amen.d1": "Private heated pool · fire pit · sun loungers", "amen.d2": "Private fenced backyard",
      "amen.d3": "Free parking on the property", "amen.d4": "Self check-in (keypad)", "amen.d5": "Luggage storage · long stays",
      "info.lbl": "STAY INFO", "info.title": "Before you come",
      "info.k1": "CHECK IN / OUT", "info.v1": "Check-in after <b>16:00</b> · check-out before <b>11:00</b> (self check-in, keypad)",
      "info.k2": "GUESTS", "info.v2": "2 guests standard / up to 6 · 2 bedrooms · 2 beds · 2 baths · 105㎡ whole villa",
      "info.k3": "EXTRA", "info.v3": "<b>₩30,000</b> per extra guest beyond 2 · BBQ charcoal &amp; wood set <b>₩30,000</b>",
      "info.k4": "BREAKFAST", "info.v4": "No breakfast service · please use the kitchen and Nespresso freely",
      "info.k5": "QUIET", "info.v5": "Quiet hours <b>21:00 – 05:00</b> · no pets · no smoking indoors",
      "info.k6": "DEPOSIT", "info.v6": "No deposit · free parking",
      "info.k7": "LICENSE", "info.v7": "Rural homestay licence · Hallim-eup, Jeju No. 962",
      "loc.lbl": "LOCATION", "loc.title": "Ten minutes to the west coast, an address in the forest",
      "loc.addr": "116-6 Hansang-ro, Hallim-eup<br>Jeju-si, Jeju-do, Korea", "loc.addrEn": "제주특별자치도 제주시 한림읍 한상로 116-6",
      "book.t1": "Airbnb", "book.t2": "Naver", "book.t3": "Trip.com",
            "loc.d1": "Hyeopjae · Gwakji beach", "loc.d2": "Jeju Intl. Airport", "loc.d3": "Modica (café)", "loc.d4": "Umu (Hallim)",
      "loc.naver": "Naver Map", "loc.kakao": "Kakao Map", "loc.google": "Google Maps",
      "loc.note": "The villa sits in the forest with few shops nearby. Pick up groceries on the way and the day unfolds more easily.",
      "book.lbl": "RESERVATION", "book.title": "Reservation",
      "book.lead": "The whole villa is yours, one party a day. Check availability and rates for your dates on any of the channels below.",
      "book.rv": "219 reviews", "book.super": "Superhost · Guest favourite", "book.rv2": "17 reviews",
      "book.pay": "Naver Pay · multi-night discount", "book.rv3": "Highly rated",
      "book.global": "International payment · 4 languages", "book.go": "Book now", "book.call": "Call us",
      "book.insta": "Instagram @ando_poolvilla",
      "foot.addr": "116-6 Hansang-ro, Hallim-eup, Jeju-si, Jeju-do, Korea", "foot.lic": "Rural homestay licence, Hallim-eup, Jeju No. 962",
      "foot.menu": "MENU", "foot.connect": "CONNECT", "foot.team": "Hallim, Jeju · one private villa a day"
    },
    ja: {
      "nav.about": "安道", "nav.water": "水", "nav.rooms": "空間", "nav.amen": "設備",
      "nav.info": "ご案内", "nav.loc": "場所", "nav.book": "予約",
      "hero.eyebrow": "JEJU · HALLIM · PRIVATE POOL VILLA",
      "hero.t": "安道",
      "hero.sub": "森が差し出すやさしい息吹、その胸に抱かれた青い波。1日1組だけのための、済州・翰林のプライベートプールヴィラ。",
      "hero.cta1": "予約する", "hero.cta2": "館内を見る",
      "hero.m1": "温水プール・年中24時間", "hero.m2": "2階プライベートジャグジー",
      "hero.m3": "一棟貸し105㎡・最大6名", "hero.m4": "済州空港から40分",
      "about.lbl": "ABOUT 安道", "about.title": "森と水がとどまる場所",
      "about.p1": "世の喧騒がはるか遠くなり、自然の正直な速度だけが残る翰林の深い森。ここに立つと、葉を渡る清らかな風と、心のすき間を静かに整える水の音が、まずあなたを迎えます。",
      "about.p2": "安道プールヴィラは、ホストが自然の導きに沿って自ら建てた一棟貸しの宿です。光がとどまる場所として、自然を遮らずその一部となるように設計された、装飾のないコンクリートの壁が、刻々と変わる済州の陽射しと風を受けとめます。",
      "about.quote": "「窓を開ければ降りそそぐ緑の森、ゆるやかに揺れるわたしたちだけの水の中で——暮らしが澄んでいく深い叙情を始めてください。」",
      "about.cap": "HALLIM · SANGDAE-RI",
      "water.lbl": "THREE WATERS", "water.title": "安道の三つの水",
      "water.lead": "森の真ん中、一組のためだけに用意された温水プール。2階の寝室の向かいにあるプライベートジャグジー。そして炭と薪が燃える夜の火炉。水と火が共に過ごす一日を。",
      "water.pool.t": "専用温水プール", "water.pool.en": "Heated Private Pool",
      "water.pool.d": "四季を通じて24時間、あなたたちだけのプール。深い緑の向こうに視線を隠し、鳥のさえずりをBGMに泳いでください。夜には水面に降る星明かりが、また違う景色をつくります。",
      "water.jac.t": "プライベートジャグジー", "water.jac.en": "Jacuzzi & Spa",
      "water.jac.d": "2階の寝室の向かい、荒々しくも柔らかなコンクリートと原生林を思わせる植物に囲まれた秘密の隠れ家。午後の光が水面に砕ける瞬間も、日が暮れた森の冷たい空気の中で楽しむスパも格別です。",
      "water.fire.t": "火を眺める時間とバーベキュー", "water.fire.en": "Fire Pit & BBQ",
      "water.fire.d": "都市の音が遠ざかった真っ黒な済州の夜空の下、自分たちだけのバーベキュー空間に火が灯ります。薪のはぜる音をBGMに、深い思索にひたってください。",
      "rooms.lbl": "THE SPACES", "rooms.title": "105㎡、二つの階に分かれた一日",
      "rooms.lead": "1階と2階にそれぞれ寝室と浴室を設え、一緒に過ごしても互いの時間を侵しません。テンピュールのクイーンマットレスとグースダウンの寝具、ダイソンの空気清浄機が森の眠りを完成させます。",
      "rm.living.t": "1階リビング", "rm.living.d": "大きな窓と植物、低いソファ。会話が長くなる場所。",
      "rm.kit.t": "キッチン・ダイニング", "rm.kit.d": "ネスプレッソ、ワイングラス、調理器具、6名用のテーブル。",
      "rm.bed1.t": "1階 寝室", "rm.bed1.d": "テンピュール クイーン・グースダウン寝具・ダイソン空気清浄機。",
      "rm.bed2.t": "2階 寝室・ラウンジ", "rm.bed2.d": "全面窓の向こうに森、ソファとクイーンベッド。",
      "rm.bath.t": "浴室2つ", "rm.bath.d": "各階にひとつずつ。ダイソン スーパーソニック完備。",
      "amen.lbl": "AMENITIES", "amen.title": "静かな一日のための準備",
      "amen.g1": "BED", "amen.a1": "テンピュール オリジナル クイーンマットレス（2台）", "amen.a2": "ザリア グースダウン・コットン寝具",
      "amen.a3": "タオル・アメニティ", "amen.a4": "ハンガー・衣類収納",
      "amen.g2": "TECH & COMFORT", "amen.b1": "75インチTV・Netflix・Disney+", "amen.b2": "Geneva Bluetoothオーディオ",
      "amen.b3": "ダイソン空気清浄機", "amen.b4": "ダイソン スーパーソニック ドライヤー", "amen.b5": "LGスタイラー・乾燥機",
      "amen.g3": "KITCHEN", "amen.c1": "キッチン・食器・調理器具", "amen.c2": "ネスプレッソ",
      "amen.c3": "冷蔵庫・電子レンジ・トースター", "amen.c4": "ワイングラス・6名テーブル", "amen.c5": "炭火バーベキューグリル（オプション）",
      "amen.g4": "OUTDOOR & SERVICE", "amen.d1": "専用温水プール・火炉・サンベッド", "amen.d2": "専用裏庭（フェンス完備）",
      "amen.d3": "敷地内無料駐車場", "amen.d4": "セルフチェックイン（キーパッド）", "amen.d5": "荷物預かり・長期滞在可",
      "info.lbl": "STAY INFO", "info.title": "ご利用案内",
      "info.k1": "CHECK IN / OUT", "info.v1": "チェックイン <b>16:00</b>以降・チェックアウト <b>11:00</b>まで（セルフチェックイン・キーパッド）",
      "info.k2": "GUESTS", "info.v2": "基本2名／最大6名・寝室2・ベッド2・浴室2・一棟105㎡",
      "info.k3": "EXTRA", "info.v3": "基本人数超過は1名につき<b>30,000ウォン</b>・バーベキュー炭薪セット<b>30,000ウォン</b>",
      "info.k4": "BREAKFAST", "info.v4": "朝食の提供はありません・キッチンとネスプレッソを自由にご利用ください",
      "info.k5": "QUIET", "info.v5": "<b>21:00〜05:00</b>はお静かにお過ごしください・ペット同伴不可・室内禁煙",
      "info.k6": "DEPOSIT", "info.v6": "デポジットなし・駐車無料",
      "info.k7": "LICENSE", "info.v7": "農漁村民宿業許可・済州 翰林邑 第962号",
      "loc.lbl": "LOCATION", "loc.title": "西の海まで10分、森の中の住所",
      "loc.addr": "済州特別自治道 済州市<br>翰林邑 ハンサンロ 116-6", "loc.addrEn": "116-6, Hansang-ro, Hallim-eup, Jeju-si, Jeju-do, Korea",
      "book.t1": "Airbnb", "book.t2": "Naver", "book.t3": "Trip.com",
            "loc.d1": "挟才・郭支ビーチ", "loc.d2": "済州国際空港", "loc.d3": "モディカ（カフェ）", "loc.d4": "ウム（翰林）",
      "loc.naver": "Naverマップ", "loc.kakao": "カカオマップ", "loc.google": "Googleマップ",
      "loc.note": "森に囲まれ周辺に店は多くありません。道中で買い物をしてからお越しになると、よりゆったりとした一日になります。",
      "book.lbl": "RESERVATION", "book.title": "予約のご案内",
      "book.lead": "1日1組限定の一棟貸しです。ご希望日の空室と料金は下記のチャネルからすぐにご確認いただけます。",
      "book.rv": "口コミ219件", "book.super": "スーパーホスト・ゲスト人気", "book.rv2": "口コミ17件",
      "book.pay": "Naver Pay決済・連泊割引", "book.rv3": "高評価",
      "book.global": "海外決済・4言語対応", "book.go": "予約する", "book.call": "電話でのお問い合わせ",
      "book.insta": "Instagram @ando_poolvilla",
      "foot.addr": "済州特別自治道 済州市 翰林邑 ハンサンロ 116-6", "foot.lic": "農漁村民宿業許可 済州 翰林邑 第962号",
      "foot.menu": "MENU", "foot.connect": "CONNECT", "foot.team": "済州 翰林・1日1組のプライベートヴィラ"
    },
    zh: {
      "nav.about": "安道", "nav.water": "水", "nav.rooms": "空间", "nav.amen": "设施",
      "nav.info": "须知", "nav.loc": "位置", "nav.book": "预订",
      "hero.eyebrow": "JEJU · HALLIM · PRIVATE POOL VILLA",
      "hero.t": "安道",
      "hero.sub": "森林递来的温柔呼吸，怀中一泓碧水。济州翰林，一天只为一组客人准备的独栋泳池别墅。",
      "hero.cta1": "立即预订", "hero.cta2": "浏览空间",
      "hero.m1": "专属温水泳池·全年24小时", "hero.m2": "二楼私享按摩浴缸",
      "hero.m3": "独栋105㎡·最多6人", "hero.m4": "距济州机场40分钟",
      "about.lbl": "ABOUT 安道", "about.title": "森林与水停留的地方",
      "about.p1": "世界的喧嚣远远退去，只留下自然最诚实的节奏——翰林深处的森林。站在这里，掠过树叶的清凉微风，与抚平心绪的水声，会先来迎接你。",
      "about.p2": "安道泳池别墅由主人顺着自然的纹理亲手筑起。为了让光停留、不阻挡自然而成为其一部分，无装饰的混凝土墙面静静承接济州时刻变化的光与风。",
      "about.quote": "“推开窗是倾泻而下的绿林，步入只属于我们的、缓缓荡漾的水中——开始一段让生活变得清透的深长抒情。”",
      "about.cap": "HALLIM · SANGDAE-RI",
      "water.lbl": "THREE WATERS", "water.title": "安道的三种水",
      "water.lead": "森林中央只为一组客人准备的温水泳池、二楼卧室对面的私享按摩浴缸，以及炭火与柴火燃起的夜晚火炉。让水与火陪伴你的一整天。",
      "water.pool.t": "专属温水泳池", "water.pool.en": "Heated Private Pool",
      "water.pool.d": "四季24小时，只属于你们一组的泳池。视线被浓密绿荫完全遮挡，以鸟鸣为背景音乐自在游泳。入夜后星光洒落水面，又是另一番景致。",
      "water.jac.t": "私享按摩浴缸", "water.jac.en": "Jacuzzi & Spa",
      "water.jac.d": "二楼卧室对面，粗犷而柔和的混凝土与宛如原始林的植物之间，一处隐秘的角落。午后阳光在睡眠碎裂的瞬间，或日落森林凉风中享受水疗，都同样美好。",
      "water.fire.t": "篝火与烧烤", "water.fire.en": "Fire Pit & BBQ",
      "water.fire.d": "在城市喧嚣远去的济州夜空下，属于你们的烧烤角落点起温暖的火。以柴火噼啪作响为背景，沉入深深的思绪。",
      "rooms.lbl": "THE SPACES", "rooms.title": "105㎡，分为两层的时光",
      "rooms.lead": "一、二楼各设卧室与浴室，多人同住也不打扰彼此的时间。Tempur 皇后床垫、鹅绒床品与戴森空气净化器，成就森林中的好眠。",
      "rm.living.t": "一楼客厅", "rm.living.d": "大窗、绿植与低矮沙发，让对话变长的地方。",
      "rm.kit.t": "厨房·餐厅", "rm.kit.d": "Nespresso、酒杯、厨具与六人餐桌。",
      "rm.bed1.t": "一楼卧室", "rm.bed1.d": "Tempur 皇后床垫·鹅绒床品·戴森空气净化器。",
      "rm.bed2.t": "二楼卧室·休息区", "rm.bed2.d": "落地窗外是森林，沙发与皇后床。",
      "rm.bath.t": "两间浴室", "rm.bath.d": "每层各一间，配备戴森 Supersonic 吹风机。",
      "amen.lbl": "AMENITIES", "amen.title": "为安静的一天所做的准备",
      "amen.g1": "BED", "amen.a1": "Tempur Original 皇后床垫（2张）", "amen.a2": "Zaria 鹅绒·棉质床品",
      "amen.a3": "毛巾·必备用品", "amen.a4": "衣架·衣物收纳",
      "amen.g2": "TECH & COMFORT", "amen.b1": "75英寸电视·Netflix·Disney+", "amen.b2": "Geneva 蓝牙音响",
      "amen.b3": "戴森空气净化器", "amen.b4": "戴森 Supersonic 吹风机", "amen.b5": "LG Styler·烘干机",
      "amen.g3": "KITCHEN", "amen.c1": "厨房·餐具·厨具", "amen.c2": "Nespresso 咖啡机",
      "amen.c3": "冰箱·微波炉·烤面包机", "amen.c4": "酒杯·六人餐桌", "amen.c5": "炭火烧烤炉（可选）",
      "amen.g4": "OUTDOOR & SERVICE", "amen.d1": "专属温水泳池·火炉·躺椅", "amen.d2": "专属后院（围墙围合）",
      "amen.d3": "院内免费停车", "amen.d4": "自助入住（密码锁）", "amen.d5": "行李寄存·可长住",
      "info.lbl": "STAY INFO", "info.title": "入住须知",
      "info.k1": "CHECK IN / OUT", "info.v1": "<b>16:00</b> 后入住·<b>11:00</b> 前退房（自助入住·密码锁）",
      "info.k2": "GUESTS", "info.v2": "标准2人／最多6人·卧室2·床2·浴室2·独栋105㎡",
      "info.k3": "EXTRA", "info.v3": "超出标准人数每人 <b>30,000韩元</b>·烧烤炭柴套装 <b>30,000韩元</b>",
      "info.k4": "BREAKFAST", "info.v4": "不提供早餐·可自由使用厨房与 Nespresso",
      "info.k5": "QUIET", "info.v5": "<b>21:00–05:00</b> 请保持安静·不可携带宠物·室内禁烟",
      "info.k6": "DEPOSIT", "info.v6": "免押金·免费停车",
      "info.k7": "LICENSE", "info.v7": "农渔村民宿业许可·济州 翰林邑 第962号",
      "loc.lbl": "LOCATION", "loc.title": "距西海岸十分钟，森林中的地址",
      "loc.addr": "韩国 济州特别自治道 济州市<br>翰林邑 韩上路 116-6", "loc.addrEn": "116-6, Hansang-ro, Hallim-eup, Jeju-si, Jeju-do, Korea",
      "book.t1": "Airbnb", "book.t2": "Naver", "book.t3": "Trip.com",
            "loc.d1": "挟才·郭支海水浴场", "loc.d2": "济州国际机场", "loc.d3": "Modica（咖啡）", "loc.d4": "Umu（翰林店）",
      "loc.naver": "Naver 地图", "loc.kakao": "Kakao 地图", "loc.google": "Google 地图",
      "loc.note": "别墅被森林环绕，周边商店不多。来路上顺便采购，会让一天更加从容。",
      "book.lbl": "RESERVATION", "book.title": "预订须知",
      "book.lead": "一天只接待一组客人的独栋别墅。所需日期的空房与价格，可在以下渠道立即确认。",
      "book.rv": "219条评价", "book.super": "超赞房东·房客最爱", "book.rv2": "17条评价",
      "book.pay": "Naver Pay 支付·连住优惠", "book.rv3": "强烈推荐",
      "book.global": "海外支付·多语言", "book.go": "立即预订", "book.call": "电话咨询",
      "book.insta": "Instagram @ando_poolvilla",
      "foot.addr": "韩国济州特别自治道济州市翰林邑韩上路 116-6", "foot.lic": "农渔村民宿业许可 济州 翰林邑 第962号",
      "foot.menu": "MENU", "foot.connect": "CONNECT", "foot.team": "济州翰林·一天一组的私享独栋"
    }
  };

  var META = {
    ko: { title: "안도풀빌라 · ANDO POOL VILLA — 제주 한림 숲속 프라이빗 독채 풀빌라", html: "ko" },
    en: { title: "Ando Pool Villa — Private forest pool villa in Hallim, Jeju", html: "en" },
    ja: { title: "安道プールヴィラ — 済州・翰林の森のプライベートプールヴィラ", html: "ja" },
    zh: { title: "安道泳池别墅 — 济州翰林森林中的私享泳池别墅", html: "zh" }
  };

  var SUPPORTED = ["ko", "en", "ja", "zh"];

  function applyLang(lang) {
    if (SUPPORTED.indexOf(lang) < 0) lang = "ko";
    var dict = I18N[lang];
    document.documentElement.setAttribute("lang", META[lang].html);
    document.title = META[lang].title;
    var nodes = document.querySelectorAll("[data-i]");
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute("data-i");
      var v = dict[k];
      if (typeof v === "string") nodes[i].textContent = v;
    }
    var htmlNodes = document.querySelectorAll("[data-ih]");
    for (var j = 0; j < htmlNodes.length; j++) {
      var kh = htmlNodes[j].getAttribute("data-ih");
      if (dict[kh]) htmlNodes[j].innerHTML = dict[kh];
    }
    var btns = document.querySelectorAll(".lang button");
    for (var b = 0; b < btns.length; b++) {
      btns[b].setAttribute("aria-pressed", btns[b].getAttribute("data-lang") === lang ? "true" : "false");
    }
    try { localStorage.setItem("ando-lang", lang); } catch (e) {}
  }

  // elements whose content contains markup use data-ih (set in the HTML)

  var params = new URLSearchParams(location.search);
  var initial = params.get("lang");
  if (SUPPORTED.indexOf(initial) < 0) {
    try { initial = localStorage.getItem("ando-lang"); } catch (e) { initial = null; }
  }
  if (SUPPORTED.indexOf(initial) < 0) {
    var nav = (navigator.language || "ko").toLowerCase();
    initial = nav.indexOf("ko") === 0 ? "ko" : nav.indexOf("ja") === 0 ? "ja" : nav.indexOf("zh") === 0 ? "zh" : "en";
  }
  applyLang(initial);

  document.querySelectorAll(".lang button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  /* header state */
  var head = document.getElementById("head");
  function onScroll() {
    if (window.scrollY > 40) head.classList.add("solid");
    else head.classList.remove("solid");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* mobile nav */
  var burger = document.getElementById("burger");
  var mnav = document.getElementById("mnav");
  function closeNav() {
    burger.setAttribute("aria-expanded", "false");
    mnav.classList.remove("open");
    document.body.style.overflow = "";
  }
  burger.addEventListener("click", function () {
    var open = burger.getAttribute("aria-expanded") === "true";
    if (open) closeNav();
    else {
      burger.setAttribute("aria-expanded", "true");
      mnav.classList.add("open");
      document.body.style.overflow = "hidden";
      head.classList.add("solid");
    }
  });
  mnav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeNav); });

  /* reveal */
  var rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    rv.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i, 4) * 70) + "ms";
      io.observe(el);
    });
  } else {
    rv.forEach(function (el) { el.classList.add("in"); });
  }

  /* lightbox */
  var lb = document.getElementById("lb");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var shots = [];
  document.querySelectorAll("[data-lb]").forEach(function (img) {
    shots.push(img);
    img.addEventListener("click", function () { openLb(img); });
    var fig = img.closest("figure");
    if (fig) fig.style.cursor = "zoom-in";
  });
  var current = 0;
  function openLb(img) {
    current = shots.indexOf(img);
    render();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function render() {
    var img = shots[current];
    lbImg.src = img.getAttribute("src");
    lbImg.alt = img.getAttribute("alt") || "";
    var fig = img.closest("figure");
    var cap = fig && fig.querySelector("figcaption b");
    lbCap.textContent = cap ? cap.textContent : (img.getAttribute("alt") || "");
  }
  function step(n) {
    current = (current + n + shots.length) % shots.length;
    render();
  }
  function closeLb() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }
  document.getElementById("lbClose").addEventListener("click", closeLb);
  document.getElementById("lbPrev").addEventListener("click", function () { step(-1); });
  document.getElementById("lbNext").addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* year */
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();
})();
