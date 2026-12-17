// 여행 데이터: 일정·장소를 바꿀 때는 이 파일만 고치면 됩니다.
// mark: "##"=갈 곳, "#"=후보지, "@"=후보 식당, "제안"=Claude가 넣은 임시 장소(미정)
// check: "확인"=공식 페이지, "일부"=2차 자료, "미확인"=출발 전 확인 필요
// addr는 Google 지도 주소이며 'Google 지도' 링크에 쓰입니다. 좌표(lat,lng)는 지도 핀용 대략값입니다.
window.TRIP = {
  title: "교토·오사카 3박 4일",
  period: "3박 4일 일정",
  places: {
    // ── 갈 곳 (##)
    doshisha: {mark:"##", name:"도시샤대학 윤동주 시비", jp:"同志社大学 尹東柱詩碑",
               hanja:"尹(윤, 성씨) 東(동, 동녘) 柱(주, 기둥) 詩(시, 시) 碑(비, 비석)",
               type:"관광", lat:35.0298, lng:135.7607, check:"미확인",
               addr:"Kamigyo Ward, Kyoto, 602-0898", note:"이마데가와 캠퍼스 · 연초 캠퍼스 출입 여부 확인 필요"},
    gosho:    {mark:"##", name:"교토고쇼 (경복궁과 같은 곳)", jp:"京都御所",
               hanja:"御(어, 임금) 所(소, 곳)", type:"관광", lat:35.0254, lng:135.7621, check:"일부",
               addr:"Kyotogyoen, Kamigyo Ward, Kyoto, 602-0881",
               note:"무료 · 9~3월 9:00~16:30(입장 15:50까지) · 월요일과 12/28~1/4 휴관 → 3일차 오전 배치"},
    sanjusan: {mark:"##", name:"산주산겐도 (정말 볼만한 불상들)", jp:"三十三間堂",
               hanja:"三(삼, 셋) 十(십, 열) 三(삼, 셋) 間(간, 칸) 堂(당, 집)", type:"관광", lat:34.9879, lng:135.7717, check:"확인",
               addr:"657 Sanjusangendomawari, Higashiyama Ward, Kyoto, 605-0941",
               note:"겨울철 9:00~16:00 (접수 마감 15:30) · 600엔", url:"https://www.sanjusangendo.jp/visit/"},
    kiyomizu: {mark:"##", name:"기요미즈데라", jp:"清水寺", hanja:"淸(청, 맑을) 水(수, 물) 寺(사, 절)",
               type:"관광", lat:34.9949, lng:135.7850, check:"일부",
               addr:"1 Chome-294 Kiyomizu, Higashiyama Ward, Kyoto, 605-0862",
               note:"보통 6:00~18:00 · 500엔 · 정월이라 붐빌 수 있음"},
    inari:    {mark:"##", name:"후시미 이나리 신사", jp:"伏見稲荷大社",
               hanja:"伏(복, 엎드릴) 見(견, 볼) 稻(도, 벼) 荷(하, 멜) 大(대, 큰) 社(사, 모일/사당)",
               type:"관광", lat:34.9671, lng:135.7727,
               addr:"68 Fukakusa Yabunouchicho, Fushimi Ward, Kyoto, 612-0882", note:"경내는 상시 개방 · 정월 참배객이 매우 많음"},
    chikurin: {mark:"##", name:"치쿠린 대나무숲 (아라시야마)", jp:"竹林の小径",
               hanja:"竹(죽, 대) 林(림, 수풀) 小(소, 작을) 徑(경, 지름길)",
               type:"관광", lat:35.0170, lng:135.6718,
               addr:"Sagaogurayama Tabuchiyamacho, Ukyo Ward, Kyoto, 616-8394", note:"이른 아침이 한산함"},

    // ── 후보지 (#)
    kitano:   {mark:"#", name:"기타노텐만구 (학자의 신사)", jp:"北野天満宮",
               hanja:"北(북, 북녘) 野(야, 들) 天(천, 하늘) 滿(만, 찰) 宮(궁, 집)",
               type:"관광", lat:35.0312, lng:135.7351, addr:"Bakurocho, Kamigyo Ward, Kyoto, 602-8386"},
    museum:   {mark:"#", name:"교토국립박물관", jp:"京都国立博物館", type:"관광", lat:34.9900, lng:135.7731, check:"미확인",
               addr:"527 Chayacho, Higashiyama Ward, Kyoto, 605-0931", note:"산주산겐도 바로 옆 · 연초 휴관일 확인 필요"},
    kinkaku:  {mark:"#", name:"금각사", jp:"金閣寺", hanja:"金(금, 쇠) 閣(각, 누각) 寺(사, 절)",
               type:"관광", lat:35.0394, lng:135.7292, check:"일부",
               addr:"1 Kinkakujicho, Kita Ward, Kyoto, 603-8361", note:"9:00~17:00, 연중무휴 · 500엔 · 기타노텐만구와 가까움"},

    // ── 후보 식당 (@)
    hirokawa: {mark:"@", name:"우나기 히로카와 (장어구이)", jp:"うなぎ屋 廣川", hanja:"廣(광, 넓을) 川(천, 내)",
               type:"식당", lat:35.0168, lng:135.6770, check:"미확인",
               addr:"44-1 Sagatenryuji Kitatsukurimichicho, Ukyo Ward, Kyoto, 616-8374",
               note:"줄이 매우 긴 인기점 · 예약 권장 · 정기 휴무와 연초 영업 확인 필요"},
    yano:     {mark:"@", name:"일본요리 야노", jp:"日本料理 矢野 (표기 추정)", hanja:"矢(시, 화살) 野(야, 들)",
               type:"식당", lat:35.0049, lng:135.7662, check:"미확인",
               addr:"436 Uoyacho, Nakagyo Ward, Kyoto, 604-0984", note:"숙소에서 걸어갈 수 있는 거리 · 영업시간·예약 확인 필요"},

    // ── 숙소·교통
    tawara:   {name:"타와라안 (마치야 숙소)", jp:"京都たわら庵", hanja:"庵(암, 암자)", type:"숙소", lat:35.0125, lng:135.7652, check:"일부",
               addr:"190 Tawaracho, Nakagyo Ward, Kyoto",
               note:"체크인 16:00~20:00, 체크아웃 11:00 · 비대면 체크인", url:"https://tawara-an.com/"},
    osakahotel:{name:"오사카 숙소 (미정)", type:"숙소", lat:34.6660, lng:135.5016, check:"미확인",
               note:"정해지면 이름·주소를 입력합니다. 지금 위치는 난바역 주변 임시 표시입니다."},
    kix:      {name:"간사이공항", jp:"関西国際空港", type:"교통", lat:34.4347, lng:135.2440},
    kyotost:  {name:"교토역", jp:"京都駅", type:"교통", lat:34.9858, lng:135.7588},
    namba:    {name:"난카이 난바역", jp:"南海なんば駅", type:"교통", lat:34.6633, lng:135.5020},

    // ── 오사카 (Claude 제안, 아직 미정)
    castle:   {mark:"제안", name:"오사카성", jp:"大阪城天守閣", type:"관광", lat:34.6873, lng:135.5262, check:"미확인"},
    shinsai:  {mark:"제안", name:"신사이바시", jp:"心斎橋筋商店街", type:"관광", lat:34.6723, lng:135.5013},
    dotonbori:{mark:"제안", name:"도톤보리", jp:"道頓堀", type:"관광", lat:34.6687, lng:135.5013},
    mizuno:   {mark:"제안", name:"미즈노 (오코노미야키)", jp:"美津の", type:"식당", lat:34.6684, lng:135.5030, check:"일부", note:"11:00~22:00 안내 · 연초 영업 확인"},
    kuromon:  {mark:"제안", name:"구로몬 시장", jp:"黒門市場", type:"식당", lat:34.6654, lng:135.5064, check:"미확인"}
  },
  days: [
    {id:"d1", label:"1일차", title:"도착 · 동쪽 교토", items:[
      {time:"오전", text:"인천 출발 → 간사이공항 도착 (오전)"},
      {time:"오전", place:"kix", text:"입국 수속 → 특급 하루카로 교토역 (약 75~80분)"},
      {time:"12:00", place:"kyotost", text:"짐 맡기기 · 점심"},
      {time:"13:30", place:"sanjusan", text:"접수 마감 15:30 (옆 국립박물관은 후보)"},
      {time:"15:15", place:"kiyomizu", text:"해 지기 전 관람"},
      {time:"18:00", place:"yano", text:"저녁 후보"},
      {time:"19:30", place:"tawara", text:"체크인 (20:00까지)"}
    ]},
    {id:"d2", label:"2일차", title:"아라시야마 · 이나리", items:[
      {time:"08:00", text:"숙소 출발 → 아라시야마 (약 40~50분)"},
      {time:"09:00", place:"chikurin", text:"아침 일찍 산책"},
      {time:"11:00", place:"hirokawa", text:"점심 후보"},
      {time:"13:00", text:"선택: 후보지 금각사·기타노텐만구를 넣거나 바로 이나리로"},
      {time:"15:00", place:"inari", text:"센본도리이 · 해 질 무렵까지"},
      {time:"18:30", place:"tawara", text:"숙소 근처에서 저녁 · 숙박"}
    ]},
    {id:"d3", label:"3일차", title:"고쇼 · 윤동주 시비 → 오사카", items:[
      {time:"08:30", place:"tawara", text:"짐 정리 · 체크아웃 (짐 보관 가능 여부 확인)"},
      {time:"09:00", place:"gosho", text:"참관 (무료, 소지품 검사)"},
      {time:"10:45", place:"doshisha", text:"고쇼 북쪽 길 건너편"},
      {time:"12:00", text:"숙소에서 짐 찾기 → 오사카로 이동 (약 1시간)"},
      {time:"13:30", place:"osakahotel", text:"짐 맡기기"},
      {time:"15:00", place:"shinsai", text:"쇼핑"},
      {time:"17:30", place:"dotonbori", text:"야경"},
      {time:"18:30", place:"mizuno", text:"저녁"}
    ]},
    {id:"d4", label:"4일차", title:"오사카 · 귀국", items:[
      {time:"10:00", place:"castle", text:"오사카성"},
      {time:"12:00", place:"kuromon", text:"점심 겸 시장 구경"},
      {time:"14:30", place:"namba", text:"공항으로 출발 (라피트 약 40분)"},
      {time:"16:00", place:"kix", text:"공항 도착 · 수속"},
      {time:"저녁", text:"간사이공항 출발 → 인천 도착 (밤)"}
    ]}
  ]
};
