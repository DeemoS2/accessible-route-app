const FIXED_START_ID = "main_gate";

const places = {
  main_gate: {
    name: "아주대학교 정문",
    coord: [37.28148, 127.04309],
    elevator: "해당 없음",
    restroom: "해당 없음",
    note: "출발지 고정"
  },

  woncheon: {
    name: "원천관",
    coord: [37.28405, 127.04435],
    elevator: "현장조사 후 입력",
    restroom: "현장조사 후 입력",
    note: "주요 건물"
  },

  central_library: {
    name: "중앙도서관",
    coord: [37.28328, 127.04572],
    elevator: "현장조사 후 입력",
    restroom: "현장조사 후 입력",
    note: "주요 건물"
  },

  seongho: {
    name: "성호관",
    coord: [37.28382, 127.04525],
    elevator: "현장조사 후 입력",
    restroom: "현장조사 후 입력",
    note: "주요 건물"
  },

  student_center_1: {
    name: "제1학생회관",
    coord: [37.28418, 127.04602],
    elevator: "현장조사 후 입력",
    restroom: "현장조사 후 입력",
    note: "주요 건물"
  },

  student_center_2: {
    name: "제2학생회관",
    coord: [37.28462, 127.04658],
    elevator: "현장조사 후 입력",
    restroom: "현장조사 후 입력",
    note: "주요 건물"
  },

  paldal: {
    name: "팔달관",
    coord: [37.28522, 127.04508],
    elevator: "현장조사 후 입력",
    restroom: "현장조사 후 입력",
    note: "계단 경로와 우회 경로 구분 필요"
  },

  yulgok: {
    name: "율곡관",
    coord: [37.28430, 127.04725],
    elevator: "현장조사 후 입력",
    restroom: "현장조사 후 입력",
    note: "주요 건물"
  },

  dasan: {
    name: "다산관",
    coord: [37.28455, 127.04810],
    elevator: "현장조사 후 입력",
    restroom: "현장조사 후 입력",
    note: "주요 건물"
  },

  ajou_hospital: {
    name: "아주대학교 병원",
    coord: [37.28005, 127.04918],
    elevator: "현장조사 후 입력",
    restroom: "현장조사 후 입력",
    note: "주요 건물"
  }
};

const destinationIds = [
  "woncheon",
  "central_library",
  "seongho",
  "student_center_1",
  "student_center_2",
  "paldal",
  "yulgok",
  "dasan",
  "ajou_hospital"
];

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

const routes = {
  "main_gate-woncheon": [
    {
      id: "main_gate_woncheon_1",
      title: "정문 → 원천관 기본 경로",
      summary: "정문에서 원천관으로 이동하는 기본 보행 경로입니다.",
      distance: "약 376m",
      time: "약 6분",
      slope: "현장조사 후 입력",
      curb: "현장조사 후 입력",
      elevator: "원천관 엘리베이터: 현장조사 후 입력",
      restroom: "원천관 장애인 화장실: 현장조사 후 입력",
      surface: "노면 상태: 현장조사 후 입력",
      profileGrades: {
        wheelchair: "caution",
        crutch: "available",
        stroller: "caution",
        carrier: "available"
      },
      path: [
        [37.28148, 127.04309],
        [37.28240, 127.04310],
        [37.28300, 127.04315],
        [37.28355, 127.04370],
        [37.28405, 127.04435]
      ]
    }
  ],

  "main_gate-central_library": [
    {
      id: "main_gate_library_1",
      title: "정문 → 중앙도서관 기본 경로",
      summary: "정문에서 중앙도서관으로 이동하는 기본 보행 경로입니다.",
      distance: "약 289m",
      time: "약 4분",
      slope: "현장조사 후 입력",
      curb: "현장조사 후 입력",
      elevator: "중앙도서관 엘리베이터: 현장조사 후 입력",
      restroom: "중앙도서관 장애인 화장실: 현장조사 후 입력",
      surface: "노면 상태: 현장조사 후 입력",
      profileGrades: {
        wheelchair: "available",
        crutch: "available",
        stroller: "available",
        carrier: "available"
      },
      path: [
        [37.28148, 127.04309],
        [37.28252, 127.04308],
        [37.28252, 127.04558],
        [37.28328, 127.04558],
        [37.28328, 127.04572]
      ]
    }
  ],

  "main_gate-seongho": [
    {
      id: "main_gate_seongho_1",
      title: "정문 → 성호관 기본 경로",
      summary: "정문에서 성호관으로 이동하는 기본 보행 경로입니다.",
      distance: "약 364m",
      time: "약 6분",
      slope: "현장조사 후 입력",
      curb: "현장조사 후 입력",
      elevator: "성호관 엘리베이터: 현장조사 후 입력",
      restroom: "성호관 장애인 화장실: 현장조사 후 입력",
      surface: "노면 상태: 현장조사 후 입력",
      profileGrades: {
        wheelchair: "caution",
        crutch: "available",
        stroller: "caution",
        carrier: "available"
      },
      path: [
        [37.28148, 127.04309],
        [37.28240, 127.04310],
        [37.28300, 127.04315],
        [37.28345, 127.04410],
        [37.28365, 127.04475],
        [37.28382, 127.04525]
      ]
    }
  ],

  "main_gate-student_center_1": [
    {
      id: "main_gate_student1_1",
      title: "정문 → 제1학생회관 기본 경로",
      summary: "정문에서 제1학생회관으로 이동하는 기본 보행 경로입니다.",
      distance: "약 445m",
      time: "약 8분",
      slope: "현장조사 후 입력",
      curb: "현장조사 후 입력",
      elevator: "제1학생회관 엘리베이터: 현장조사 후 입력",
      restroom: "제1학생회관 장애인 화장실: 현장조사 후 입력",
      surface: "노면 상태: 현장조사 후 입력",
      profileGrades: {
        wheelchair: "caution",
        crutch: "available",
        stroller: "caution",
        carrier: "available"
      },
      path: [
        [37.28148, 127.04309],
        [37.28240, 127.04310],
        [37.28300, 127.04315],
        [37.28355, 127.04430],
        [37.28392, 127.04518],
        [37.28418, 127.04602]
      ]
    }
  ],

  "main_gate-student_center_2": [
    {
      id: "main_gate_student2_1",
      title: "정문 → 제2학생회관 기본 경로",
      summary: "정문에서 제2학생회관으로 이동하는 기본 보행 경로입니다.",
      distance: "약 550m",
      time: "약 14분",
      slope: "현장조사 후 입력",
      curb: "현장조사 후 입력",
      elevator: "제2학생회관 엘리베이터: 현장조사 후 입력",
      restroom: "제2학생회관 장애인 화장실: 현장조사 후 입력",
      surface: "노면 상태: 현장조사 후 입력",
      profileGrades: {
        wheelchair: "caution",
        crutch: "available",
        stroller: "caution",
        carrier: "caution"
      },
      path: [
        [37.28148, 127.04309],
        [37.28248, 127.04308],
        [37.28248, 127.04510],
        [37.28372, 127.04510],
        [37.28408, 127.04590],
        [37.28436, 127.04618],
        [37.28462, 127.04658]
      ]
    }
  ],

  "main_gate-paldal": [
    {
      id: "main_gate_paldal_direct",
      title: "직선 경로(계단 포함)",
      summary: "가장 짧은 경로이지만 계단이 포함될 수 있는 경로입니다.",
      distance: "약 503m",
      time: "약 9분",
      slope: "현장조사 후 입력",
      curb: "현장조사 후 입력",
      elevator: "팔달관 엘리베이터: 현장조사 후 입력",
      restroom: "팔달관 장애인 화장실: 현장조사 후 입력",
      surface: "계단 포함 가능",
      profileGrades: {
        wheelchair: "blocked",
        crutch: "available",
        stroller: "blocked",
        carrier: "caution"
      },
      path: [
        [37.28148, 127.04309],
        [37.28242, 127.04310],
        [37.28305, 127.04318],
        [37.28370, 127.04420],
        [37.28440, 127.04475],
        [37.28482, 127.04505],
        [37.28522, 127.04508]
      ]
    },
    {
      id: "main_gate_paldal_accessible",
      title: "우회 경로(무계단 우선)",
      summary: "휠체어, 유모차 사용자를 고려한 우회 경로입니다.",
      distance: "약 620m",
      time: "약 11분",
      slope: "현장조사 후 입력",
      curb: "현장조사 후 입력",
      elevator: "팔달관 엘리베이터: 현장조사 후 입력",
      restroom: "팔달관 장애인 화장실: 현장조사 후 입력",
      surface: "무계단 우선 경로",
      profileGrades: {
        wheelchair: "available",
        crutch: "caution",
        stroller: "available",
        carrier: "caution"
      },
      path: [
        [37.28148, 127.04309],
        [37.28248, 127.04308],
        [37.28335, 127.04310],
        [37.28405, 127.04355],
        [37.28448, 127.04415],
        [37.28482, 127.04472],
        [37.28505, 127.04495],
        [37.28522, 127.04508]
      ]
    }
  ],

  "main_gate-yulgok": [
    {
      id: "main_gate_yulgok_1",
      title: "정문 → 율곡관 기본 경로",
      summary: "정문에서 율곡관으로 이동하는 기본 보행 경로입니다.",
      distance: "약 426m",
      time: "약 7분",
      slope: "현장조사 후 입력",
      curb: "현장조사 후 입력",
      elevator: "율곡관 엘리베이터: 현장조사 후 입력",
      restroom: "율곡관 장애인 화장실: 현장조사 후 입력",
      surface: "노면 상태: 현장조사 후 입력",
      profileGrades: {
        wheelchair: "available",
        crutch: "available",
        stroller: "available",
        carrier: "available"
      },
      path: [
        [37.28148, 127.04309],
        [37.28252, 127.04308],
        [37.28252, 127.04662],
        [37.28382, 127.04662],
        [37.28430, 127.04725]
      ]
    }
  ],

  "main_gate-dasan": [
    {
      id: "main_gate_dasan_1",
      title: "정문 → 다산관 기본 경로",
      summary: "정문에서 다산관으로 이동하는 기본 보행 경로입니다.",
      distance: "약 601m",
      time: "약 10분",
      slope: "현장조사 후 입력",
      curb: "현장조사 후 입력",
      elevator: "다산관 엘리베이터: 현장조사 후 입력",
      restroom: "다산관 장애인 화장실: 현장조사 후 입력",
      surface: "노면 상태: 현장조사 후 입력",
      profileGrades: {
        wheelchair: "caution",
        crutch: "available",
        stroller: "caution",
        carrier: "caution"
      },
      path: [
        [37.28148, 127.04309],
        [37.28248, 127.04308],
        [37.28248, 127.04520],
        [37.28372, 127.04520],
        [37.28405, 127.04605],
        [37.28405, 127.04755],
        [37.28455, 127.04810]
      ]
    }
  ],

  "main_gate-ajou_hospital": [
    {
      id: "main_gate_hospital_1",
      title: "정문 → 아주대학교 병원 기본 경로",
      summary: "정문에서 아주대학교 병원으로 이동하는 기본 보행 경로입니다.",
      distance: "약 604m",
      time: "약 10분",
      slope: "현장조사 후 입력",
      curb: "현장조사 후 입력",
      elevator: "병원 엘리베이터: 현장조사 후 입력",
      restroom: "병원 장애인 화장실: 현장조사 후 입력",
      surface: "노면 상태: 현장조사 후 입력",
      profileGrades: {
        wheelchair: "available",
        crutch: "available",
        stroller: "available",
        carrier: "available"
      },
      path: [
        [37.28148, 127.04309],
        [37.28115, 127.04335],
        [37.28085, 127.04445],
        [37.28052, 127.04585],
        [37.28018, 127.04745],
        [37.27992, 127.04875],
        [37.28005, 127.04918]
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

const startSelect = document.getElementById("start");
const endSelect = document.getElementById("end");
const mobilitySelect = document.getElementById("mobilityType");
const routeList = document.getElementById("routeList");

function createLatLng(coord) {
  return new naver.maps.LatLng(coord[0], coord[1]);
}

function initMap() {
  map = new naver.maps.Map("map", {
    center: createLatLng([37.2829, 127.0454]),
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
  option.textContent = places[FIXED_START_ID].name + " (고정)";

  startSelect.appendChild(option);
  startSelect.value = FIXED_START_ID;
  startSelect.disabled = true;
}

function populateDestinationSelect() {
  endSelect.innerHTML = "";

  destinationIds.forEach(id => {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = places[id].name;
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
        <div style="padding:12px;min-width:190px;font-size:13px;line-height:1.6;">
          <strong style="font-size:15px;">${place.name}</strong><br>
          엘리베이터: ${place.elevator}<br>
          장애인 화장실: ${place.restroom}<br>
          비고: ${place.note}
        </div>
      `
    });

    naver.maps.Event.addListener(marker, "click", () => {
      if (openedInfoWindow) {
        openedInfoWindow.close();
      }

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
  const bounds = new naver.maps.LatLngBounds();

  path.forEach(coord => {
    bounds.extend(createLatLng(coord));
  });

  map.fitBounds(bounds, {
    top: 70,
    right: 70,
    bottom: 70,
    left: 70
  });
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
    const card = document.createElement("div");
    card.className = "route-option-card";

    card.innerHTML = `
      <span class="grade ${grade}">${gradeText[grade]}</span>
      <h3>${index + 1}. ${route.title}</h3>
      <p>${route.summary}</p>
      <p>거리 ${route.distance} · 예상 시간 ${route.time}</p>
      <p>${mobilityLabels[profile]} 기준: <strong>${gradeText[grade]}</strong></p>
    `;

    card.addEventListener("click", () => showRoute(route));
    routeList.appendChild(card);
  });

  showRoute(sortedCandidates[0]);
}

function showRoute(route) {
  const profile = mobilitySelect.value;
  const startName = places[FIXED_START_ID].name;
  const endName = places[endSelect.value].name;
  const grade = getGrade(route, profile);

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
    title: "도착: " + endName,
    icon: {
      content: `<div style="background:#ff4d4f;color:white;padding:6px 10px;border-radius:999px;font-weight:bold;font-size:13px;">도착</div>`,
      anchor: new naver.maps.Point(20, 20)
    }
  });

  routeMarkers.push(startMarker, endMarker);

  fitRouteBounds(route.path);

  const routeCard = document.getElementById("routeCard");
  routeCard.classList.remove("hidden");

  document.getElementById("routeName").textContent = `${startName} → ${endName}`;
  document.getElementById("routeSummary").textContent = route.summary;

  const gradeEl = document.getElementById("routeGrade");
  gradeEl.textContent = gradeText[grade];
  gradeEl.className = "grade " + grade;

  document.getElementById("distance").textContent = route.distance;
  document.getElementById("time").textContent = route.time;
  document.getElementById("slope").textContent = route.slope;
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
function enableCoordinatePicker() {
  const panel = document.createElement("div");
  panel.style.position = "fixed";
  panel.style.left = "12px";
  panel.style.bottom = "12px";
  panel.style.zIndex = "9999";
  panel.style.background = "white";
  panel.style.border = "1px solid #ddd";
  panel.style.borderRadius = "14px";
  panel.style.padding = "12px";
  panel.style.boxShadow = "0 8px 24px rgba(0,0,0,0.15)";
  panel.style.fontSize = "13px";
  panel.style.maxWidth = "320px";

  panel.innerHTML = `
    <strong>좌표 찍기 모드</strong>
    <p style="margin:6px 0;color:#666;">
      지도에서 건물 입구나 경로 꺾이는 지점을 클릭하면 좌표가 복사됩니다.
    </p>
    <div id="pickedCoord" style="font-family:monospace;color:#111;">
      아직 선택된 좌표 없음
    </div>
  `;

  document.body.appendChild(panel);

  let tempMarker = null;

  naver.maps.Event.addListener(map, "click", function (e) {
    const lat = e.coord.lat();
    const lng = e.coord.lng();

    const coordText = `[${lat.toFixed(6)}, ${lng.toFixed(6)}]`;

    document.getElementById("pickedCoord").textContent = coordText;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(coordText);
    }

    if (tempMarker) {
      tempMarker.setMap(null);
    }

    tempMarker = new naver.maps.Marker({
      position: new naver.maps.LatLng(lat, lng),
      map: map,
      icon: {
        content: `
          <div style="
            background:#ff4d4f;
            color:white;
            padding:6px 10px;
            border-radius:999px;
            font-weight:bold;
            font-size:12px;
            white-space:nowrap;
          ">
            선택 좌표
          </div>
        `,
        anchor: new naver.maps.Point(20, 20)
      }
    });

    console.log(coordText);
  });
}

enableCoordinatePicker();