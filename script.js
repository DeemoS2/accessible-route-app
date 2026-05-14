const FIXED_START_ID = "main_gate";

const places = {
  main_gate: {
    name: "아주대학교 정문",
    coord: [37.280060, 127.043724],
    elevator: "해당 없음",
    restroom: "해당 없음",
    note: "출발지"
  },

  central_library: {
    name: "중앙도서관",
    coord: [37.281673, 127.044233],
    elevator: "있음",
    restroom: "있음",
    note: "출입구 턱 없음 / 장애인 화장실 있음"
  },

  seongho: {
    name: "성호관",
    coord: [37.282868, 127.045097],
    elevator: "있음",
    restroom: "있음",
    note: "출입구 턱 없음 / 장애인 화장실 있음"
  },

  woncheon: {
    name: "원천관",
    coord: [37.282933, 127.043509],
    elevator: "없음",
    restroom: "남자 있음 / 여자 없음",
    note: "출입구 턱 없음 / 1층 남자화장실, 2층 여자화장실"
  },

  paldal: {
    name: "팔달관",
    coord: [37.284298, 127.044432],
    elevator: "있음",
    restroom: "있음",
    note: "출입구 턱 없음 / 계단 경로와 우회 경로 구분 필요"
  },

  student_center_1: {
    name: "제1학생회관",
    coord: [37.283598, 127.045344],
    elevator: "있음",
    restroom: "없음",
    note: "출입구 턱 약 8cm / 장애인 화장실 없음"
  },

  student_center_2: {
    name: "제2학생회관",
    coord: [37.283206, 127.045966],
    elevator: "있음",
    restroom: "있음",
    note: "출입구 턱 없음 / 장애인 화장실 있음"
  },

  yulgok: {
    name: "율곡관",
    coord: [37.282114, 127.046374],
    elevator: "있음",
    restroom: "있음",
    note: "출입구 턱 없음 / 장애인 화장실 있음"
  },

  dasan: {
    name: "다산관",
    coord: [37.283030, 127.047527],
    elevator: "있음",
    restroom: "있음",
    note: "출입구 턱 없음 / 장애인 화장실 있음"
  },

  hyegang: {
    name: "혜강관",
    coord: [37.283629, 127.048584],
    elevator: "있음",
    restroom: "있음",
    note: "출입구 턱 없음 / 장애인 화장실 있음"
  }
};

const destinations = {
  central_library: { name: "중앙도서관" },
  seongho: { name: "성호관" },
  woncheon: { name: "원천관" },
  paldal: { name: "팔달관" },
  student_center_1: { name: "제1학생회관" },
  student_center_2: { name: "제2학생회관" },
  yulgok: { name: "율곡관" },
  dasan: { name: "다산관" },
  hyegang: { name: "혜강관" }
};

const destinationIds = Object.keys(destinations);

const mobilityLabels = {
  wheelchair: "휠체어 사용자",
  crutch: "목발 사용자",
  stroller: "유모차 이용자",
  carrier: "캐리어 이용자"
};

const gradeText = {
  available: "이동 가능",
  caution: "주의 필요",
  assist: "보조 권장",
  blocked: "통행 어려움"
};

const gradeScore = {
  available: 1,
  caution: 2,
  assist: 3,
  blocked: 4
};

const slopeWarnings = [
  {
    coord: [37.282912, 127.044557],
    angle: "16.1도",
    text: "16.1도 급경사 구간"
  },
  {
    coord: [37.283324, 127.044642],
    angle: "9.6도",
    text: "9.6도 경사 구간"
  },
  {
    coord: [37.283450, 127.044533],
    angle: "9.9도",
    text: "9.9도 경사 구간"
  },
  {
    coord: [37.284009, 127.043517],
    angle: "10.8도",
    text: "10.8도 급경사 구간"
  },
  {
    coord: [37.283255, 127.042426],
    angle: "8.4도",
    text: "8.4도 경사 구간"
  },
  {
    coord: [37.281436, 127.044767],
    angle: "7.2도",
    text: "7.2도 경사 구간"
  },
  {
    coord: [37.281343, 127.044888],
    angle: "7.8도",
    text: "7.8도 경사 구간"
  },
  {
    coord: [37.282711, 127.045905],
    angle: "5.4도",
    text: "5.4도 경사 구간"
  }
];

const WARNING_DISTANCE_METERS = 8;

const routes = {
  "main_gate-central_library": [
    {
      id: "main_gate_library_1",
      title: "정문 → 중앙도서관 기본 경로",
      arrivalName: "중앙도서관",
      summary: "정문에서 중앙도서관으로 이동하는 기본 보행 경로입니다.",
      distance: "약 188m",
      time: "약 4분",
      slope: "평지 구간",
      curb: "없음",
      elevator: "중앙도서관 엘리베이터: 있음",
      restroom: "중앙도서관 장애인 화장실: 있음",
      surface: "노면 상태: 양호",
      profileGrades: {
        wheelchair: "available",
        crutch: "available",
        stroller: "available",
        carrier: "available"
      },
      path: [
        [37.280060, 127.043724],
        [37.281316, 127.043684],
        [37.281333, 127.044228]
      ]
    }
  ],

  "main_gate-seongho": [
    {
      id: "main_gate_seongho_accessible",
      title: "정문 → 성호관 접근성 우선 경로",
      arrivalName: "성호관",
      summary: "정문에서 성호관으로 이동하는 우회형 보행 경로입니다.",
      distance: "약 424m",
      time: "약 9분",
      slope: "경사 정보 조사 중",
      curb: "없음",
      elevator: "성호관 엘리베이터: 있음",
      restroom: "성호관 장애인 화장실: 있음",
      surface: "노면 상태: 현장조사 후 입력",
      profileGrades: {
        wheelchair: "available",
        crutch: "available",
        stroller: "available",
        carrier: "available"
      },
      path: [
        [37.280060, 127.043724],
        [37.281316, 127.043684],
        [37.281344, 127.044773],
        [37.281830, 127.044773],
        [37.282642, 127.045211],
        [37.282804, 127.044864]
      ]
    },
    {
      id: "main_gate_seongho_short",
      title: "정문 → 성호관 단축 경로",
      arrivalName: "성호관",
      summary: "정문에서 성호관으로 이동하는 비교적 짧은 경로입니다. 중간에 급경사 구간이 있어 주의가 필요합니다.",
      distance: "약 372m",
      time: "약 8분",
      slope: "16.1도 급경사 구간 포함",
      curb: "없음",
      elevator: "성호관 엘리베이터: 있음",
      restroom: "성호관 장애인 화장실: 있음",
      surface: "노면 상태: 현장조사 후 입력",
      profileGrades: {
        wheelchair: "blocked",
        crutch: "caution",
        stroller: "blocked",
        carrier: "assist"
      },
      path: [
        [37.280060, 127.043724],
        [37.281826, 127.043662],
        [37.282919, 127.044549],
        [37.282804, 127.044864]
      ]
    }
  ],

  "main_gate-woncheon": [
    {
      id: "main_gate_woncheon_stairs_2f",
      title: "정문 → 원천관 2층 계단 포함 경로",
      arrivalName: "원천관 2층",
      summary: "정문에서 원천관 2층으로 직접 접근하는 경로입니다. 계단이 포함될 수 있습니다.",
      distance: "약 395m",
      time: "약 8분",
      slope: "경사 정보 조사 중",
      curb: "없음",
      elevator: "원천관 엘리베이터: 없음",
      restroom: "원천관 1층 남자 장애인 화장실: 있음 / 여자 장애인 화장실: 없음",
      surface: "계단 포함 가능",
      profileGrades: {
        wheelchair: "blocked",
        crutch: "available",
        stroller: "blocked",
        carrier: "assist"
      },
      path: [
        [37.280060, 127.043724],
        [37.281832, 127.043649],
        [37.282784, 127.044368],
        [37.282754, 127.043525]
      ]
    },
    {
      id: "main_gate_woncheon_back_2f",
      title: "정문 → 원천관 후문 2층 무계단 경로",
      arrivalName: "원천관 후문 2층",
      summary: "정문에서 원천관 후문 2층으로 접근하는 무계단 경로입니다.",
      distance: "약 405m",
      time: "약 9분",
      slope: "경사 정보 조사 중",
      curb: "없음",
      elevator: "원천관 엘리베이터: 없음",
      restroom: "원천관 2층 여자화장실 / 여자 장애인 화장실: 없음",
      surface: "무계단 우선 경로",
      profileGrades: {
        wheelchair: "available",
        crutch: "caution",
        stroller: "available",
        carrier: "caution"
      },
      path: [
        [37.280060, 127.043724],
        [37.281832, 127.043649],
        [37.283237, 127.044601],
        [37.283326, 127.044271]
      ]
    },
    {
      id: "main_gate_woncheon_back_1f",
      title: "정문 → 원천관 후문 1층 무계단 경로",
      arrivalName: "원천관 후문 1층",
      summary: "정문에서 원천관 후문 1층으로 접근하는 무계단 경로입니다.",
      distance: "약 371m",
      time: "약 8분",
      slope: "경사 정보 조사 중",
      curb: "없음",
      elevator: "원천관 엘리베이터: 없음",
      restroom: "원천관 1층 남자 장애인 화장실: 있음",
      surface: "무계단 우선 경로",
      profileGrades: {
        wheelchair: "available",
        crutch: "available",
        stroller: "available",
        carrier: "available"
      },
      path: [
        [37.280060, 127.043724],
        [37.281832, 127.043649],
        [37.283071, 127.044470],
        [37.283086, 127.044263]
      ]
    }
  ],

  "main_gate-paldal": [
    {
      id: "main_gate_paldal_stairs",
      title: "정문 → 팔달관 계단 포함 경로",
      arrivalName: "팔달관",
      summary: "가장 직접적인 경로이지만 계단이 포함될 수 있습니다.",
      distance: "약 508m",
      time: "약 11분",
      slope: "경사 정보 조사 중",
      curb: "없음",
      elevator: "팔달관 엘리베이터: 있음",
      restroom: "팔달관 장애인 화장실: 있음",
      surface: "계단 포함 가능",
      profileGrades: {
        wheelchair: "blocked",
        crutch: "available",
        stroller: "blocked",
        carrier: "assist"
      },
      path: [
        [37.280060, 127.043724],
        [37.281832, 127.043649],
        [37.283770, 127.044936],
        [37.283868, 127.044837],
        [37.283964, 127.044791],
        [37.284031, 127.044727],
        [37.284073, 127.044531],
        [37.284182, 127.044443]
      ]
    },
    {
      id: "main_gate_paldal_accessible_1",
      title: "정문 → 팔달관 무계단 우회 경로 1",
      arrivalName: "팔달관",
      summary: "휠체어와 유모차 사용자를 고려한 팔달관 우회 경로입니다.",
      distance: "약 669m",
      time: "약 14분",
      slope: "경사 정보 조사 중",
      curb: "없음",
      elevator: "팔달관 엘리베이터: 있음",
      restroom: "팔달관 장애인 화장실: 있음",
      surface: "무계단 우선 경로",
      profileGrades: {
        wheelchair: "available",
        crutch: "caution",
        stroller: "available",
        carrier: "caution"
      },
      path: [
        [37.280060, 127.043724],
        [37.282022, 127.043378],
        [37.283858, 127.042069],
        [37.283969, 127.043378],
        [37.284120, 127.044115],
        [37.284182, 127.044443]
      ]
    },
    {
      id: "main_gate_paldal_accessible_2",
      title: "정문 → 팔달관 무계단 우회 경로 2",
      arrivalName: "팔달관",
      summary: "계단을 피하기 위해 돌아가는 팔달관 대체 경로입니다.",
      distance: "약 648m",
      time: "약 13분",
      slope: "경사 정보 조사 중",
      curb: "없음",
      elevator: "팔달관 엘리베이터: 있음",
      restroom: "팔달관 장애인 화장실: 있음",
      surface: "무계단 우선 경로",
      profileGrades: {
        wheelchair: "available",
        crutch: "caution",
        stroller: "available",
        carrier: "caution"
      },
      path: [
        [37.280060, 127.043724],
        [37.281832, 127.043649],
        [37.283403, 127.044706],
        [37.283548, 127.044223],
        [37.283663, 127.044062],
        [37.283655, 127.043466],
        [37.283706, 127.043391],
        [37.283964, 127.043372],
        [37.284133, 127.044091],
        [37.284182, 127.044443]
      ]
    }
  ],

  "main_gate-student_center_1": [
    {
      id: "main_gate_student1_2f",
      title: "정문 → 제1학생회관 2층 경로",
      arrivalName: "제1학생회관 2층",
      summary: "정문에서 제1학생회관 2층 방향으로 접근하는 경로입니다.",
      distance: "약 450m",
      time: "약 10분",
      slope: "경사 정보 조사 중",
      curb: "약 8cm",
      elevator: "제1학생회관 엘리베이터: 있음",
      restroom: "제1학생회관 장애인 화장실: 없음",
      surface: "출입구 턱 있음",
      profileGrades: {
        wheelchair: "assist",
        crutch: "available",
        stroller: "assist",
        carrier: "caution"
      },
      path: [
        [37.280060, 127.043724],
        [37.281832, 127.043649],
        [37.283768, 127.044939],
        [37.283730, 127.045035]
      ]
    },
    {
      id: "main_gate_student1_1f",
      title: "정문 → 제1학생회관 1층 경로",
      arrivalName: "제1학생회관 1층",
      summary: "정문에서 제1학생회관 1층으로 접근하는 경로입니다.",
      distance: "약 456m",
      time: "약 10분",
      slope: "경사 정보 조사 중",
      curb: "약 8cm",
      elevator: "제1학생회관 엘리베이터: 있음",
      restroom: "제1학생회관 장애인 화장실: 없음",
      surface: "출입구 턱 있음",
      profileGrades: {
        wheelchair: "assist",
        crutch: "available",
        stroller: "assist",
        carrier: "caution"
      },
      path: [
        [37.280060, 127.043724],
        [37.281832, 127.043649],
        [37.283232, 127.044612],
        [37.283499, 127.045465]
      ]
    }
  ],

  "main_gate-student_center_2": [
    {
      id: "main_gate_student2_no_stairs",
      title: "정문 → 제2학생회관 무계단 경로",
      arrivalName: "제2학생회관 정문",
      summary: "휠체어와 유모차 사용자를 고려한 제2학생회관 무계단 접근 경로입니다.",
      distance: "약 511m",
      time: "약 11분",
      slope: "경사 정보 조사 중",
      curb: "없음",
      elevator: "제2학생회관 엘리베이터: 있음",
      restroom: "제2학생회관 장애인 화장실: 있음",
      surface: "무계단 우선 경로",
      profileGrades: {
        wheelchair: "available",
        crutch: "caution",
        stroller: "available",
        carrier: "caution"
      },
      path: [
        [37.280060, 127.043724],
        [37.281314, 127.043684],
        [37.281380, 127.045945],
        [37.282449, 127.045899],
        [37.282554, 127.045918],
        [37.282923, 127.045891]
      ]
    },
    {
      id: "main_gate_student2_stairs",
      title: "정문 → 제2학생회관 계단 포함 경로",
      arrivalName: "제2학생회관 옆문",
      summary: "계단이 포함될 수 있는 제2학생회관 단축 경로입니다.",
      distance: "약 505m",
      time: "약 11분",
      slope: "경사 정보 조사 중",
      curb: "없음",
      elevator: "제2학생회관 엘리베이터: 있음",
      restroom: "제2학생회관 장애인 화장실: 있음",
      surface: "계단 포함 가능",
      profileGrades: {
        wheelchair: "blocked",
        crutch: "available",
        stroller: "blocked",
        carrier: "assist"
      },
      path: [
        [37.280060, 127.043724],
        [37.281832, 127.043649],
        [37.283260, 127.044628],
        [37.283384, 127.044893],
        [37.283535, 127.045558],
        [37.283318, 127.045899]
      ]
    }
  ],

  "main_gate-yulgok": [
    {
      id: "main_gate_yulgok_1",
      title: "정문 → 율곡관 기본 경로",
      arrivalName: "율곡관",
      summary: "정문에서 율곡관으로 이동하는 평지 중심의 기본 보행 경로입니다.",
      distance: "약 421m",
      time: "약 9분",
      slope: "평지 구간",
      curb: "없음",
      elevator: "율곡관 엘리베이터: 있음",
      restroom: "율곡관 장애인 화장실: 있음",
      surface: "노면 상태: 양호",
      ignoreSlopeWarnings: true,
      profileGrades: {
        wheelchair: "available",
        crutch: "available",
        stroller: "available",
        carrier: "available"
      },
      path: [
        [37.280060, 127.043724],
        [37.281316, 127.043684],
        [37.281413, 127.046079],
        [37.281767, 127.046060],
        [37.281827, 127.046382]
      ]
    }
  ],

  "main_gate-dasan": [
    {
      id: "main_gate_dasan_1",
      title: "정문 → 다산관 기본 경로",
      arrivalName: "다산관",
      summary: "정문에서 다산관으로 이동하는 평지 중심의 기본 보행 경로입니다.",
      distance: "약 651m",
      time: "약 14분",
      slope: "평지 구간",
      curb: "없음",
      elevator: "다산관 엘리베이터: 있음",
      restroom: "다산관 장애인 화장실: 있음",
      surface: "노면 상태: 양호",
      ignoreSlopeWarnings: true,
      profileGrades: {
        wheelchair: "available",
        crutch: "available",
        stroller: "available",
        carrier: "available"
      },
      path: [
        [37.280060, 127.043724],
        [37.281316, 127.043684],
        [37.281424, 127.046866],
        [37.282536, 127.046830],
        [37.282592, 127.047028],
        [37.282609, 127.047685],
        [37.282866, 127.047675]
      ]
    }
  ],

  "main_gate-hyegang": [
    {
      id: "main_gate_hyegang_1",
      title: "정문 → 혜강관 기본 경로",
      arrivalName: "혜강관",
      summary: "정문에서 혜강관으로 이동하는 평지 중심의 기본 보행 경로입니다.",
      distance: "약 798m",
      time: "약 16분",
      slope: "평지 구간",
      curb: "없음",
      elevator: "혜강관 엘리베이터: 있음",
      restroom: "혜강관 장애인 화장실: 있음",
      surface: "노면 상태: 양호",
      ignoreSlopeWarnings: true,
      profileGrades: {
        wheelchair: "available",
        crutch: "available",
        stroller: "available",
        carrier: "available"
      },
      path: [
        [37.280060, 127.043724],
        [37.281316, 127.043684],
        [37.281424, 127.046866],
        [37.282536, 127.046830],
        [37.282592, 127.047028],
        [37.282609, 127.047685],
        [37.282776, 127.047697],
        [37.282787, 127.048053],
        [37.283310, 127.048050],
        [37.283304, 127.048175],
        [37.283595, 127.048187],
        [37.283593, 127.048465]
      ]
    }
  ]
};

let map;
let routeLine = null;
let routeMarkers = [];
let buildingMarkers = [];
let selectedIssue = "";
let openedInfoWindow = null;

function closeOpenedInfoWindow() {
  if (openedInfoWindow) {
    openedInfoWindow.close();
    openedInfoWindow = null;
  }
}

window.closeOpenedInfoWindow = closeOpenedInfoWindow;

const startSelect = document.getElementById("start");
const endSelect = document.getElementById("end");
const mobilitySelect = document.getElementById("mobilityType");
const routeList = document.getElementById("routeList");

function createLatLng(coord) {
  return new naver.maps.LatLng(coord[0], coord[1]);
}

function toMeterPoint(coord) {
  const lat = coord[0];
  const lng = coord[1];
  const baseLat = 37.2825;

  return {
    x: lng * 111320 * Math.cos(baseLat * Math.PI / 180),
    y: lat * 111320
  };
}

function distancePointToSegmentMeters(point, start, end) {
  const p = toMeterPoint(point);
  const a = toMeterPoint(start);
  const b = toMeterPoint(end);

  const dx = b.x - a.x;
  const dy = b.y - a.y;

  if (dx === 0 && dy === 0) {
    return Math.hypot(p.x - a.x, p.y - a.y);
  }

  const t = Math.max(
    0,
    Math.min(
      1,
      ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy)
    )
  );

  const closest = {
    x: a.x + t * dx,
    y: a.y + t * dy
  };

  return Math.hypot(p.x - closest.x, p.y - closest.y);
}

function isWarningOnRoute(warning, path) {
  for (let i = 0; i < path.length - 1; i++) {
    const distance = distancePointToSegmentMeters(
      warning.coord,
      path[i],
      path[i + 1]
    );

    if (distance <= WARNING_DISTANCE_METERS) {
      return true;
    }
  }

  return false;
}

function getWarningsForRoute(route) {
  if (route.ignoreSlopeWarnings) {
    return [];
  }

  return slopeWarnings.filter(warning => isWarningOnRoute(warning, route.path));
}

function initMap() {
  map = new naver.maps.Map("map", {
    center: createLatLng([37.2824, 127.0448]),
    zoom: 16,
    mapTypeControl: true,
    zoomControl: true,
    zoomControlOptions: {
      position: naver.maps.Position.RIGHT_CENTER
    }
  });
}

function setupFixedStart() {
  startSelect.innerHTML = "";

  const option = document.createElement("option");
  option.value = FIXED_START_ID;
  option.textContent = places[FIXED_START_ID].name;

  startSelect.appendChild(option);
  startSelect.value = FIXED_START_ID;
  startSelect.disabled = false;
}

function populateDestinationSelect() {
  endSelect.innerHTML = "";

  destinationIds.forEach(id => {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = destinations[id].name;
    endSelect.appendChild(option);
  });

  endSelect.value = "central_library";
}

function renderBuildingMarkers() {
  Object.entries(places).forEach(([id, place]) => {
    const marker = new naver.maps.Marker({
      position: createLatLng(place.coord),
      map,
      title: place.name
    });

    const infoWindow = new naver.maps.InfoWindow({
      content: `
        <div style="
          position:relative;
          padding:14px 40px 14px 14px;
          min-width:220px;
          font-size:13px;
          line-height:1.6;
          background:white;
        ">
          <button
            type="button"
            onclick="closeOpenedInfoWindow()"
            style="
              position:absolute;
              top:8px;
              right:8px;
              width:24px;
              height:24px;
              border:none;
              border-radius:50%;
              background:#eeeeee;
              color:#333333;
              font-weight:bold;
              cursor:pointer;
              line-height:24px;
              padding:0;
              font-size:16px;
            "
          >×</button>

          <strong style="font-size:15px;">${place.name}</strong><br>
          엘리베이터: ${place.elevator}<br>
          장애인 화장실: ${place.restroom}<br>
          비고: ${place.note}
        </div>
      `
    });

    naver.maps.Event.addListener(marker, "click", () => {
      closeOpenedInfoWindow();
      infoWindow.open(map, marker);
      openedInfoWindow = infoWindow;
    });

    buildingMarkers.push(marker);
  });
}

function getGrade(route, profile) {
  return route.profileGrades[profile] || "caution";
}

function getRouteCandidates(destinationId) {
  const key = `${FIXED_START_ID}-${destinationId}`;
  return routes[key] || [];
}

function clearRoute() {
  if (routeLine) {
    routeLine.setMap(null);
    routeLine = null;
  }

  routeMarkers.forEach(marker => marker.setMap(null));
  routeMarkers = [];
}

function fitRouteBounds(path) {
  const bounds = new naver.maps.LatLngBounds(
    createLatLng(path[0]),
    createLatLng(path[0])
  );

  path.forEach(coord => {
    bounds.extend(createLatLng(coord));
  });

  map.fitBounds(bounds);
}

function renderRouteOptions() {
  const destinationId = endSelect.value;
  const profile = mobilitySelect.value;
  const candidates = getRouteCandidates(destinationId);

  if (candidates.length === 0) {
    routeList.innerHTML = `
      <div class="empty-message">
        아직 등록되지 않은 경로입니다.<br>
        현장조사 후 이 구간의 경로 데이터를 추가하면 됩니다.
      </div>
    `;
    clearRoute();
    document.getElementById("routeCard").classList.add("hidden");
    return;
  }

  const sortedCandidates = [...candidates].sort((a, b) => {
    const aGrade = getGrade(a, profile);
    const bGrade = getGrade(b, profile);
    return gradeScore[aGrade] - gradeScore[bGrade];
  });

  routeList.innerHTML = "";

  sortedCandidates.forEach((route, index) => {
    const grade = getGrade(route, profile);
    const warnings = getWarningsForRoute(route);

    const warningText = warnings.length > 0
      ? `<p style="color:#d46b08;font-weight:bold;">주의 경사 ${warnings.length}개 구간 포함</p>`
      : "";

    const card = document.createElement("div");
    card.className = "route-option-card";

    card.innerHTML = `
      <span class="grade ${grade}">${gradeText[grade]}</span>
      <h3>${index + 1}. ${route.title}</h3>
      <p>${route.summary}</p>
      <p>거리 ${route.distance} · 예상 시간 ${route.time}</p>
      <p>${mobilityLabels[profile]} 기준: <strong>${gradeText[grade]}</strong></p>
      ${warningText}
    `;

    card.addEventListener("click", () => showRoute(route));
    routeList.appendChild(card);
  });

  showRoute(sortedCandidates[0]);
}

function showRoute(route) {
  const profile = mobilitySelect.value;
  const startName = places[FIXED_START_ID].name;
  const arrivalName = route.arrivalName || destinations[endSelect.value].name;
  const grade = getGrade(route, profile);
  const warningsOnRoute = getWarningsForRoute(route);

  clearRoute();

  const naverPath = route.path.map(coord => createLatLng(coord));

  routeLine = new naver.maps.Polyline({
    map,
    path: naverPath,
    strokeColor: "#0068ff",
    strokeOpacity: 0.95,
    strokeWeight: 7,
    strokeLineCap: "round",
    strokeLineJoin: "round"
  });

  const startMarker = new naver.maps.Marker({
    position: createLatLng(route.path[0]),
    map,
    title: "출발: " + startName,
    icon: {
      content: `<div style="background:#00a86b;color:white;padding:6px 10px;border-radius:999px;font-weight:bold;font-size:13px;">출발</div>`,
      anchor: new naver.maps.Point(20, 20)
    }
  });

  const endMarker = new naver.maps.Marker({
    position: createLatLng(route.path[route.path.length - 1]),
    map,
    title: "도착: " + arrivalName,
    icon: {
      content: `<div style="background:#ff4d4f;color:white;padding:6px 10px;border-radius:999px;font-weight:bold;font-size:13px;">도착</div>`,
      anchor: new naver.maps.Point(20, 20)
    }
  });

  routeMarkers.push(startMarker, endMarker);

  warningsOnRoute.forEach(warning => {
    const warningMarker = new naver.maps.Marker({
      position: createLatLng(warning.coord),
      map,
      title: warning.text,
      icon: {
        content: `
          <div style="
            background:#ff9800;
            color:white;
            padding:6px 10px;
            border-radius:999px;
            font-weight:bold;
            font-size:12px;
            white-space:nowrap;
            box-shadow:0 4px 12px rgba(0,0,0,0.25);
          ">
            경사 ${warning.angle}
          </div>
        `,
        anchor: new naver.maps.Point(35, 20)
      }
    });

    const warningInfo = new naver.maps.InfoWindow({
      content: `
        <div style="padding:10px;min-width:160px;font-size:13px;line-height:1.5;">
          <strong>주의 지점</strong><br>
          ${warning.text}<br>
          이동약자 유형에 따라 보조가 필요할 수 있습니다.
        </div>
      `
    });

    naver.maps.Event.addListener(warningMarker, "click", () => {
      closeOpenedInfoWindow();
      warningInfo.open(map, warningMarker);
      openedInfoWindow = warningInfo;
    });

    routeMarkers.push(warningMarker);
  });

  fitRouteBounds(route.path);

  const routeCard = document.getElementById("routeCard");
  routeCard.classList.remove("hidden");

 const warningSlopeText = warningsOnRoute.length > 0
  ? warningsOnRoute.map(warning => warning.angle).join(", ") + " 경사 구간 포함"
  : "평지 구간";

  document.getElementById("routeName").textContent = `${startName} → ${arrivalName}`;
  document.getElementById("routeSummary").textContent = route.summary;

  const gradeEl = document.getElementById("routeGrade");
  gradeEl.textContent = gradeText[grade];
  gradeEl.className = "grade " + grade;

  document.getElementById("distance").textContent = route.distance;
  document.getElementById("time").textContent = route.time;
  document.getElementById("slope").textContent = warningSlopeText;
  document.getElementById("curb").textContent = route.curb;
  document.getElementById("elevator").textContent = route.elevator;
  document.getElementById("restroom").textContent = route.restroom;
  document.getElementById("surface").textContent = route.surface;
}

document.getElementById("routeBtn").addEventListener("click", renderRouteOptions);

mobilitySelect.addEventListener("change", () => {
  renderRouteOptions();
});

endSelect.addEventListener("change", () => {
  renderRouteOptions();
});

document.getElementById("locationBtn").addEventListener("click", () => {
  if (!navigator.geolocation) {
    alert("이 브라우저는 위치 정보를 지원하지 않습니다.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    position => {
      const current = new naver.maps.LatLng(
        position.coords.latitude,
        position.coords.longitude
      );

      new naver.maps.Marker({
        position: current,
        map,
        title: "현재 위치",
        icon: {
          content: `<div style="background:#111;color:white;padding:6px 10px;border-radius:999px;font-weight:bold;font-size:13px;">내 위치</div>`,
          anchor: new naver.maps.Point(20, 20)
        }
      });

      map.setCenter(current);
      map.setZoom(17);
    },
    () => {
      alert("위치 권한이 허용되지 않았습니다.");
    }
  );
});

document.getElementById("reportBtn").addEventListener("click", () => {
  document.getElementById("reportModal").classList.remove("hidden");
});

const issueButtons = document.querySelectorAll(".issue-option");

issueButtons.forEach(button => {
  button.addEventListener("click", () => {
    issueButtons.forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");
    selectedIssue = button.dataset.issue;
  });
});

document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("reportModal").classList.add("hidden");
  issueButtons.forEach(btn => btn.classList.remove("selected"));
  selectedIssue = "";
});

document.getElementById("submitReport").addEventListener("click", () => {
  if (!selectedIssue) {
    alert("문제 상황을 먼저 선택해 주세요.");
    return;
  }

  alert(`"${selectedIssue}" 제보가 접수되었습니다.`);
  document.getElementById("reportModal").classList.add("hidden");

  issueButtons.forEach(btn => btn.classList.remove("selected"));
  selectedIssue = "";
});

document.getElementById("surveyBtn").addEventListener("click", () => {
  alert("설문 링크는 추후 Google Forms로 연결하면 됩니다.");
});

initMap();
setupFixedStart();
populateDestinationSelect();
renderBuildingMarkers();
renderRouteOptions();
