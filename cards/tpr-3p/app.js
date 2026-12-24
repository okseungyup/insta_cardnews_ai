const WIDTH = 1080;
const HEIGHT = 1350;
const LOGO_SRC = "assets/hanyoung-nux-logo.png";
const PRODUCT_SRC = "assets/tpr-3p-product.png";
const COLORS = {
  ink: "#111827",
  navy: "#142238",
  red: "#c8102e",
  blue: "#2465aa",
  muted: "#66758a",
  paper: "#f3f5f7",
  white: "#ffffff",
  line: "#d8dee8",
};

const COPY = {
  ko: [
    {
      label: "3상 사이리스터 전력조정기",
      title: ["200A부터", "500A까지"],
      subtitle: ["대용량 히터 제어", "한영넉스 TPR-3P"],
      description: "TPR-3P 3상 전력조정기. 200A부터 500A까지.",
    },
    {
      label: "정격전류 선택",
      title: ["필요한 용량에", "맞춰 고르세요"],
      values: ["200", "250", "320", "500"],
      detail: "A",
      rows: [["전원", "220 / 380 / 440V AC"], ["주파수", "50 / 60Hz"]],
      description: "정격전류 200, 250, 320, 500암페어 모델을 선택할 수 있습니다.",
    },
    {
      label: "제어 입력",
      title: ["제어 신호는", "필요에 맞게"],
      rows: [
        ["전류 입력", "4–20mA DC"],
        ["전압 입력", "0–5 / 1–5 / 0–10V DC"],
        ["접점 입력", "ON / OFF"],
        ["외부 VR", "10kΩ"],
      ],
      description: "전류, 전압, 접점, 외부 VR 제어 입력 사양.",
    },
    {
      label: "제어 · 부하",
      title: ["부하에 맞는", "제어 모드"],
      modes: ["위상제어", "ON / OFF", "고정주기"],
      note: "출력 조정 범위: 0–100%",
      badge: "적용 부하: 저항 부하",
      description: "위상제어, ON/OFF, 고정주기 제어. 저항 부하용. 출력 조정 범위 0–100%.",
    },
    {
      label: "기동 · 출력",
      title: ["부드러운 기동,", "출력까지 확인"],
      feature: "SOFT START / DOWN",
      note: "출력 전압: 입력 전압의 95% 초과*",
      badge: "*최대 전류 입력 시",
      description: "SOFT START/DOWN. 최대 전류 입력 시 출력 전압은 입력 전압의 95% 초과입니다.",
    },
    {
      label: "보호 · 표시 · 냉각",
      title: ["보호 기능과", "냉각 방식"],
      feature: "감지 · 알람 기능",
      items: ["퓨즈 단락 감지", "과전류 감지 알람", "히트싱크 과열 알람", "단선 감지"],
      note: "강제 공랭 · 팬 운전용 별도 전원 필요",
      badge: "출력 상태: LED 표시",
      description: "퓨즈 단락, 과전류, 히트싱크 과열 및 단선을 감지합니다. 강제 공랭, 팬 별도 전원, 출력 LED 표시.",
    },
    {
      label: "절연 · 내전압 · 노이즈",
      title: ["전기적 사양도", "함께 확인하세요"],
      rows: [
        ["절연 저항", "100MΩ 이상 · 500V DC 메거 기준"],
        ["내전압", "2000V AC · 50/60Hz · 1분"],
        ["라인 노이즈", "노이즈 시뮬레이터 2kV"],
      ],
      description: "절연 저항, 내전압, 라인 노이즈 사양.",
    },
    {
      label: "사용 환경 · 무게",
      title: ["설치 환경과", "모델별 무게"],
      rows: [
        ["주위 온도", "0–40°C"],
        ["습도", "35–85% RH · 결빙 없음"],
        ["보관 온도", "−25–70°C"],
        ["제품 무게", "200/250A 약 15kg · 320A 약 22kg · 500A 약 35kg"],
      ],
      cta: "공식 사양 확인",
      description: "주위 온도 0–40도, 습도 35–85퍼센트, 보관 온도 영하 25–70도, 모델별 무게.",
    },
  ],
  vi: [
    {
      label: "Bộ điều chỉnh công suất Thyristor 3 pha",
      title: ["Từ 200 A", "đến 500 A"],
      subtitle: ["Điều khiển gia nhiệt công suất lớn", "HANYOUNG NUX TPR-3P"],
      description: "TPR-3P, bộ điều chỉnh công suất 3 pha. Từ 200 đến 500 ampe.",
    },
    {
      label: "Dòng điện định mức",
      title: ["Chọn mức dòng", "phù hợp hệ thống"],
      values: ["200", "250", "320", "500"],
      detail: "A",
      rows: [["Nguồn", "220 / 380 / 440V AC"], ["Tần số", "50 / 60Hz"]],
      description: "Chọn model 200, 250, 320 hoặc 500 ampe.",
    },
    {
      label: "NGÕ VÀO ĐIỀU KHIỂN",
      title: ["Ngõ vào điều khiển", "theo yêu cầu"],
      rows: [
        ["Ngõ vào dòng", "4–20mA DC"],
        ["Ngõ vào áp", "0–5 / 1–5 / 0–10V DC"],
        ["Ngõ vào tiếp điểm", "ON / OFF"],
        ["VR ngoài", "10kΩ"],
      ],
      description: "Thông số ngõ vào dòng, điện áp, tiếp điểm và biến trở ngoài.",
    },
    {
      label: "ĐIỀU KHIỂN · TẢI",
      title: ["Chọn chế độ", "theo tải"],
      modes: ["Điều khiển pha", "ON / OFF", "Chu kỳ cố định"],
      note: "Dải điều chỉnh đầu ra: 0–100%",
      badge: "Tải áp dụng: tải thuần trở",
      description: "Điều khiển pha, ON/OFF và chu kỳ cố định. Tải thuần trở. Dải điều chỉnh đầu ra 0–100%.",
    },
    {
      label: "KHỞI ĐỘNG · ĐẦU RA",
      title: ["Khởi động mềm,", "kiểm tra đầu ra"],
      feature: "SOFT START / DOWN",
      note: "Điện áp đầu ra: >95% điện áp nguồn*",
      badge: "*Khi dòng vào đạt mức tối đa",
      description: "SOFT START/DOWN. Điện áp đầu ra trên 95% điện áp nguồn khi dòng vào ở mức tối đa.",
    },
    {
      label: "BẢO VỆ · HIỂN THỊ · LÀM MÁT",
      title: ["Bảo vệ và", "làm mát"],
      feature: "PHÁT HIỆN · CẢNH BÁO",
      items: ["Phát hiện ngắn mạch cầu chì", "Cảnh báo quá dòng", "Cảnh báo quá nhiệt tản nhiệt", "Phát hiện ngắt kết nối đường dây"],
      note: "Làm mát cưỡng bức · quạt cần nguồn riêng",
      badge: "Hiển thị đầu ra bằng LED",
      description: "Phát hiện ngắn mạch cầu chì, quá dòng, quá nhiệt tản nhiệt và ngắt kết nối đường dây. Quạt cần nguồn riêng.",
    },
    {
      label: "CÁCH ĐIỆN · ĐIỆN ÁP · NHIỄU",
      title: ["Thông số điện", "cần lưu ý"],
      rows: [
        ["Điện trở cách điện", "≥100MΩ · megohm kế 500V DC"],
        ["Độ bền điện môi", "2000V AC · 50/60Hz · 1 phút"],
        ["Nhiễu đường dây", "Bộ mô phỏng nhiễu 2kV"],
      ],
      description: "Điện trở cách điện, độ bền điện môi và thông số nhiễu đường dây.",
    },
    {
      label: "MÔI TRƯỜNG · KHỐI LƯỢNG",
      title: ["Điều kiện lắp đặt", "và khối lượng"],
      rows: [
        ["Nhiệt độ", "0–40°C"],
        ["Độ ẩm", "35–85% RH · không đóng băng"],
        ["Bảo quản", "−25–70°C"],
        ["Khối lượng", "200/250A ~15kg · 320A ~22kg · 500A ~35kg"],
      ],
      cta: "Xem thông số chính thức",
      description: "Nhiệt độ hoạt động, độ ẩm, nhiệt độ bảo quản và khối lượng theo model.",
    },
  ],
  en: [
    {
      label: "THREE-PHASE THYRISTOR POWER REGULATOR",
      title: ["200 A", "to 500 A"],
      subtitle: ["High-capacity heater control", "HANYOUNG NUX TPR-3P"],
      description: "TPR-3P three-phase power regulator. Rated current from 200 to 500 amps.",
    },
    {
      label: "RATED CURRENT OPTIONS",
      title: ["Choose the rating", "your system needs"],
      values: ["200", "250", "320", "500"],
      detail: "A",
      rows: [["Supply", "220 / 380 / 440V AC"], ["Frequency", "50 / 60Hz"]],
      description: "Select a 200, 250, 320 or 500 amp model.",
    },
    {
      label: "CONTROL INPUTS",
      title: ["Control inputs", "for your setup"],
      rows: [
        ["Current input", "4–20mA DC"],
        ["Voltage input", "0–5 / 1–5 / 0–10V DC"],
        ["Contact input", "ON / OFF"],
        ["External VR", "10kΩ"],
      ],
      description: "Current, voltage, contact and external variable-resistor input specifications.",
    },
    {
      label: "CONTROL · LOAD",
      title: ["Control modes", "to suit the load"],
      modes: ["Phase control", "ON / OFF", "Fixed cycle"],
      note: "Output adjustment range: 0–100%",
      badge: "Applicable load: resistive",
      description: "Phase, ON/OFF and fixed-cycle control. Resistive load. Output adjustment range 0–100%.",
    },
    {
      label: "START · OUTPUT",
      title: ["Soft start.", "Check the output."],
      feature: "SOFT START / DOWN",
      note: "Output voltage: >95% of supply voltage*",
      badge: "*At maximum current input",
      description: "SOFT START/DOWN. Output voltage is more than 95% of supply voltage at maximum current input.",
    },
    {
      label: "PROTECTION · DISPLAY · COOLING",
      title: ["Protection and", "cooling details"],
      feature: "DETECTION / ALARMS",
      items: ["Fuse short-circuit detection", "Overcurrent alarm", "Heatsink overheat alarm", "Disconnected-line detection"],
      note: "Forced cooling · fan requires a separate power supply",
      badge: "Output status shown by LED",
      description: "Detects fuse short-circuit, overcurrent, heatsink overheat and disconnected lines. Fan needs separate power.",
    },
    {
      label: "INSULATION · DIELECTRIC · NOISE",
      title: ["Electrical specs", "to check"],
      rows: [
        ["Insulation resistance", "≥100MΩ · 500V DC megger basis"],
        ["Dielectric strength", "2000V AC · 50/60Hz · 1 min"],
        ["Line noise", "2kV noise simulator"],
      ],
      description: "Insulation resistance, dielectric strength and line-noise specifications.",
    },
    {
      label: "ENVIRONMENT · WEIGHT",
      title: ["Installation conditions", "and model weights"],
      rows: [
        ["Ambient temperature", "0–40°C"],
        ["Humidity", "35–85% RH · no icing"],
        ["Storage temperature", "−25–70°C"],
        ["Weight", "200/250A approx. 15kg · 320A approx. 22kg · 500A approx. 35kg"],
      ],
      cta: "View official specifications",
      description: "Ambient temperature, humidity, storage temperature and weight by model.",
    },
  ],
};

const canvas = document.querySelector("#card");
const ctx = canvas.getContext("2d");
let logoImage;
let productImage;
const assetsReady = Promise.all([loadImage(LOGO_SRC), loadImage(PRODUCT_SRC)]).then(([logo, product]) => {
  logoImage = logo;
  productImage = product;
});
let language = "ko";
let index = 0;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Unable to load card asset: ${src}`));
    image.src = src;
  });
}

function setFont(size, weight = 600, family = '"Noto Sans KR", "DM Sans", Arial, sans-serif') {
  ctx.font = `${weight} ${size}px ${family}`;
}

function drawLogo(x = 68, y = 52, width = 250) {
  const height = width * logoImage.height / logoImage.width;
  ctx.drawImage(logoImage, x, y, width, height);
}

function drawBase(page, number) {
  const cover = number === 0;
  ctx.fillStyle = cover ? COLORS.navy : COLORS.paper;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = COLORS.red;
  ctx.fillRect(0, 0, WIDTH, 14);
  if (cover) {
    drawLogo(68, 54, 260);
    ctx.fillStyle = "#d5dce7";
  } else {
    ctx.fillStyle = COLORS.white;
    ctx.fillRect(0, 14, WIDTH, 148);
    drawLogo(68, 54, 250);
    ctx.fillStyle = COLORS.muted;
  }
  setFont(22, 700, '"DM Sans", Arial, sans-serif');
  ctx.textAlign = "right";
  ctx.fillText(`${String(number + 1).padStart(2, "0")} / ${String(COPY[language].length).padStart(2, "0")}`, WIDTH - 68, 82);
  ctx.textAlign = "left";
  ctx.fillStyle = cover ? "#f4a8b6" : COLORS.red;
  setFont(22, 700, '"DM Sans", "Noto Sans KR", Arial, sans-serif');
  ctx.fillText(page.label, 68, 196);
}

function drawWrapped(text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth || !line) {
      line = next;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  lines.slice(0, maxLines).forEach((row, i) => ctx.fillText(row, x, y + i * lineHeight));
  return Math.min(lines.length, maxLines) * lineHeight;
}

function drawTitle(page, y, color = COLORS.ink, size = 68) {
  ctx.fillStyle = color;
  setFont(size, 700);
  let nextY = y;
  for (const line of page.title) {
    ctx.fillText(line, 68, nextY);
    nextY += size * 1.24;
  }
  if (page.titleEnd) {
    ctx.fillText(page.titleEnd, 68, nextY);
    nextY += size * 1.24;
  }
  return nextY;
}

function drawCover(page) {
  drawTitle(page, 308, COLORS.white, 104);
  ctx.fillStyle = "#d5dce7";
  setFont(34, 500);
  page.subtitle.forEach((line, i) => ctx.fillText(line, 72, 590 + i * 54));
  ctx.fillStyle = COLORS.white;
  ctx.fillRect(54, 718, WIDTH - 108, 500);
  ctx.drawImage(productImage, 444, 718, 500, 500);
  ctx.fillStyle = "#aeb9ca";
  setFont(20, 500, '"DM Sans", "Noto Sans KR", Arial, sans-serif');
  ctx.fillText("TPR-3P  |  3-PHASE POWER REGULATOR", 68, 1288);
}

function drawCurrent(page) {
  drawTitle(page, 270, COLORS.ink, 70);
  const x = 68, y = 550, gap = 18, boxW = (WIDTH - 136 - gap) / 2, boxH = 174;
  page.values.forEach((value, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const bx = x + col * (boxW + gap), by = y + row * (boxH + gap);
    ctx.fillStyle = i === 3 ? COLORS.navy : COLORS.white;
    ctx.fillRect(bx, by, boxW, boxH);
    ctx.fillStyle = i === 3 ? COLORS.white : COLORS.ink;
    setFont(86, 700, '"DM Sans", Arial, sans-serif');
    ctx.fillText(value, bx + 30, by + 96);
    ctx.fillStyle = i === 3 ? "#f4a8b6" : COLORS.red;
    setFont(30, 700, '"DM Sans", Arial, sans-serif');
    ctx.fillText(page.detail, bx + 35 + ctx.measureText(value).width, by + 92);
  });
  page.rows.forEach((row, i) => {
    const rowY = 1010 + i * 82;
    ctx.fillStyle = i === 0 ? COLORS.red : COLORS.muted;
    setFont(22, 700);
    ctx.fillText(row[0], 68, rowY);
    ctx.fillStyle = COLORS.ink;
    setFont(28, 600, '"DM Sans", "Noto Sans KR", Arial, sans-serif');
    ctx.textAlign = "right";
    ctx.fillText(row[1], WIDTH - 68, rowY);
    ctx.textAlign = "left";
  });
}

function drawModes(page) {
  drawTitle(page, 270, COLORS.ink, 72);
  const startY = 570;
  page.modes.forEach((mode, i) => {
    const y = startY + i * 128;
    ctx.fillStyle = i === 0 ? COLORS.navy : COLORS.white;
    ctx.fillRect(68, y, WIDTH - 136, 98);
    ctx.fillStyle = i === 0 ? COLORS.white : COLORS.ink;
    setFont(34, 700, '"DM Sans", "Noto Sans KR", Arial, sans-serif');
    ctx.fillText(mode, 100, y + 61);
    ctx.fillStyle = COLORS.red;
    ctx.fillRect(WIDTH - 120, y + 35, 18, 18);
  });
  ctx.fillStyle = COLORS.muted;
  setFont(24, 500);
  drawWrapped(page.note, 68, 1030, WIDTH - 136, 38, 3);
  ctx.fillStyle = COLORS.blue;
  setFont(23, 700);
  ctx.fillText(page.badge, 68, 1150);
}

function drawOutput(page) {
  drawTitle(page, 286, COLORS.ink, 72);
  ctx.fillStyle = COLORS.navy;
  ctx.fillRect(68, 610, WIDTH - 136, 220);
  ctx.fillStyle = COLORS.white;
  setFont(46, 700, '"DM Sans", Arial, sans-serif');
  drawWrapped(page.feature, 100, 704, WIDTH - 200, 60, 2);
  ctx.fillStyle = COLORS.white;
  ctx.fillRect(68, 900, WIDTH - 136, 146);
  ctx.fillStyle = COLORS.red;
  setFont(23, 700);
  ctx.fillText(page.note, 98, 958);
  ctx.fillStyle = COLORS.muted;
  setFont(22, 500);
  ctx.fillText(page.badge, 98, 1005);
}

function drawProtection(page) {
  drawTitle(page, 270, COLORS.ink, 72);
  ctx.fillStyle = COLORS.navy;
  ctx.fillRect(68, 610, WIDTH - 136, 206);
  ctx.fillStyle = COLORS.white;
  setFont(48, 700, '"DM Sans", Arial, sans-serif');
  drawWrapped(page.feature, 100, 704, WIDTH - 200, 60, 2);
  page.items.forEach((item, i) => {
    const y = 865 + i * 66;
    ctx.fillStyle = COLORS.red;
    ctx.fillRect(70, y - 18, 12, 12);
    ctx.fillStyle = COLORS.ink;
    setFont(30, 600);
    ctx.fillText(item, 108, y);
  });
  ctx.fillStyle = COLORS.white;
  ctx.fillRect(68, 1150, WIDTH - 136, 76);
  ctx.fillStyle = COLORS.red;
  setFont(22, 700);
  ctx.fillText(page.note, 94, 1197);
  ctx.fillStyle = COLORS.muted;
  setFont(19, 600);
  ctx.textAlign = "right";
  ctx.fillText(page.badge, WIDTH - 94, 1197);
  ctx.textAlign = "left";
}

function drawSpecifications(page) {
  drawTitle(page, 270, COLORS.ink, 68);
  const compact = page.rows.length === 4;
  const startY = compact ? 550 : 610;
  const step = compact ? 112 : 124;
  const height = compact ? 92 : 100;
  page.rows.forEach((row, i) => {
    const y = startY + i * step;
    ctx.fillStyle = COLORS.white;
    ctx.fillRect(68, y, WIDTH - 136, height);
    ctx.fillStyle = COLORS.red;
    setFont(compact ? 21 : 22, 700);
    ctx.fillText(row[0].toUpperCase(), 96, y + height / 2 + 8);
    ctx.fillStyle = COLORS.ink;
    setFont(compact ? 24 : 26, 600, '"DM Sans", "Noto Sans KR", Arial, sans-serif');
    ctx.textAlign = "right";
    ctx.fillText(row[1], WIDTH - 96, y + height / 2 + 8);
    ctx.textAlign = "left";
  });
  if (page.cta) {
    ctx.fillStyle = COLORS.navy;
    ctx.fillRect(68, 1118, WIDTH - 136, 92);
    ctx.fillStyle = COLORS.white;
    setFont(28, 700);
    ctx.textAlign = "center";
    ctx.fillText(page.cta, WIDTH / 2, 1175);
    ctx.textAlign = "left";
  }
}

async function render() {
  await Promise.all([assetsReady, document.fonts.ready]);
  const page = COPY[language][index];
  drawBase(page, index);
  if (index === 0) drawCover(page);
  if (index === 1) drawCurrent(page);
  if (index === 2 || index === 6 || index === 7) drawSpecifications(page);
  if (index === 3) drawModes(page);
  if (index === 4) drawOutput(page);
  if (index === 5) drawProtection(page);
  document.querySelector("#counter").textContent = `${String(index + 1).padStart(2, "0")} / ${String(COPY[language].length).padStart(2, "0")}`;
  document.querySelector("#card-description").textContent = page.description;
  canvas.setAttribute("aria-label", page.description);
}

function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

function filename(cardIndex) {
  return `tpr-3p-${language}-${String(cardIndex + 1).padStart(2, "0")}.png`;
}

function saveCurrent() {
  canvas.toBlob(blob => {
    if (!blob) throw new Error("Unable to export the card as a PNG.");
    saveBlob(blob, filename(index));
  }, "image/png");
}

async function saveAll(button) {
  button.disabled = true;
  const previous = index;
  try {
    for (let cardIndex = 0; cardIndex < COPY[language].length; cardIndex += 1) {
      index = cardIndex;
      await render();
      const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error(`Unable to export card ${cardIndex + 1}.`);
      saveBlob(blob, filename(cardIndex));
      await new Promise(resolve => setTimeout(resolve, 350));
    }
  } finally {
    index = previous;
    await render();
    button.disabled = false;
  }
}

document.querySelectorAll("[data-lang]").forEach(button => {
  button.addEventListener("click", async () => {
    language = button.dataset.lang;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-lang]").forEach(option => {
      option.setAttribute("aria-pressed", String(option === button));
    });
    await render();
  });
});

document.querySelector("#previous").addEventListener("click", async () => {
  index = (index + COPY[language].length - 1) % COPY[language].length;
  await render();
});

document.querySelector("#next").addEventListener("click", async () => {
  index = (index + 1) % COPY[language].length;
  await render();
});

document.querySelector("#download").addEventListener("click", saveCurrent);
document.querySelector("#download-all").addEventListener("click", event => saveAll(event.currentTarget));
document.addEventListener("keydown", async event => {
  if (event.key === "ArrowLeft") {
    index = (index + COPY[language].length - 1) % COPY[language].length;
    await render();
  }
  if (event.key === "ArrowRight") {
    index = (index + 1) % COPY[language].length;
    await render();
  }
});

render().catch(error => {
  document.querySelector("#card-description").textContent = error.message;
  console.error(error);
});
