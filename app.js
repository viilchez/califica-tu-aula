(() => {
  "use strict";

  const EXPECTED_REGISTER = "RegNotas_14185240_20_A22026_T3_61722.xlsx";
  const LEVELS = ["AD", "A", "B", "C"];
  const ANSWER_PREFIX = "califica-aula-v2:";
  const MAIN_NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
  const REL_NS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const XML_NS = "http://www.w3.org/XML/1998/namespace";
  const GENERATED_CONCLUSIONS = {
    "0006-DESEN TIC": {
      AD: [
        "Explora diversos dispositivos con iniciativa, elige funciones para registrar sus descubrimientos y crea imágenes o audios que comunican lo aprendido; propone nuevos usos y cuida los equipos.",
        "Compara herramientas digitales sencillas, combina imagen y sonido en una producción propia y explica cómo la elaboró, usando los dispositivos con responsabilidad.",
        "Propone registrar una experiencia, utiliza la cámara o la grabadora con autonomía y comparte con claridad los hallazgos que desea comunicar.",
        "Adapta una imagen o grabación para expresar una idea propia, organiza los elementos de su producción y explica sus elecciones mientras cuida el dispositivo.",
        "Propone qué desea explorar, elige una herramienta adecuada para registrar o comunicarlo y explica para qué la usará, demostrando cuidado y responsabilidad."
      ],
      A: [
        "Explora dispositivos tecnológicos con acompañamiento, reconoce algunas funciones básicas y los utiliza siguiendo acuerdos sencillos de cuidado.",
        "Usa una cámara con apoyo para registrar una experiencia, como el crecimiento de una planta, y comparte lo que observa mediante imágenes.",
        "Produce una imagen o un audio sencillo para comunicar una idea, con guía para elegir la herramienta y realizar los pasos necesarios.",
        "Manipula objetos de un entorno virtual para realizar una actividad de su interés y comunica una idea o emoción con apoyo de la docente.",
        "Sigue indicaciones sencillas para usar un dispositivo con un propósito de aprendizaje y lo entrega o guarda respetando las pautas acordadas."
      ],
      B: [
        "Explora algunos dispositivos con interés e identifica una función básica; requiere recordatorios para usarlos con cuidado y completar la actividad.",
        "Participa en registros con cámara o grabadora cuando recibe indicaciones paso a paso; se sugiere ofrecerle oportunidades breves para elegir qué comunicar.",
        "Muestra interés por crear una imagen o audio, aunque necesita ayuda para elegir la herramienta y relacionar su producción con la idea que desea expresar.",
        "Manipula objetos de un entorno virtual con acompañamiento cercano y requiere preguntas guía para mantener la actividad vinculada con su propósito.",
        "Reconoce algunos dispositivos de su entorno y empieza a explorar sus funciones; necesita modelado para seguir una secuencia y cuidar los equipos."
      ],
      C: [
        "En las situaciones observadas, necesita demostración y acompañamiento cercano para explorar un dispositivo y reconocer para qué puede utilizarse.",
        "Requiere ayuda directa para iniciar y completar acciones con la cámara o grabadora; se recomienda comenzar con registros breves y significativos.",
        "Aún está iniciando el uso de herramientas digitales para comunicar ideas; se sugiere ofrecerle elecciones simples y modelar cada paso con calma.",
        "Necesita apoyo constante para manipular elementos de un entorno virtual con un propósito; conviene proponer actividades cortas y acompañadas.",
        "Está empezando a reconocer pautas de cuidado de los dispositivos y requiere recordatorios frecuentes; se recomienda reforzarlas mediante rutinas visuales."
      ]
    },
    "0007-GEST AUTO": {
      AD: [
        "Define con claridad qué quiere lograr, organiza los pasos y materiales que necesita, revisa su avance y cambia de estrategia cuando lo requiere; explica lo aprendido y lo aplica en nuevas tareas.",
        "Propone metas propias para una tarea, anticipa cómo realizarla y busca recursos pertinentes; evalúa sus resultados y comunica con seguridad los ajustes que hizo.",
        "Planifica una actividad de interés, persiste ante las dificultades y adapta sus acciones a partir de lo que observa; explica qué estrategia le dio resultado.",
        "Monitorea su trabajo durante la tarea, reconoce cuándo necesita modificar un paso y fundamenta sus decisiones con lo que ha aprendido en experiencias anteriores.",
        "Organiza de manera autónoma una tarea individual o grupal, revisa si alcanza el propósito y propone cómo continuar o mejorar, compartiendo sus aprendizajes."
      ],
      A: [
        "Con preguntas de apoyo, identifica qué quiere lograr, propone acciones para una tarea y explica qué hizo y qué aprendió al finalizarla.",
        "Organiza materiales y sigue una estrategia sencilla para realizar una actividad; con orientación, revisa el resultado y ajusta sus acciones si lo necesita.",
        "Reconoce qué sabe y qué necesita averiguar para completar una tarea de su interés; busca información o ayuda y comunica el resultado con apoyo.",
        "Sigue los pasos acordados para alcanzar una meta, observa si le están funcionando y acepta sugerencias para realizar ajustes durante el proceso.",
        "Al terminar una actividad, cuenta las acciones que realizó y relaciona lo aprendido con una nueva tarea, con acompañamiento de la docente."
      ],
      B: [
        "Empieza a expresar qué necesita hacer cuando recibe preguntas guía; requiere ejemplos concretos para proponer los primeros pasos de la tarea.",
        "Realiza una actividad siguiendo una estrategia modelada y necesita recordatorios para revisar si sus acciones le permiten alcanzar el propósito.",
        "Elige entre algunas estrategias cuando se le ofrecen opciones, aunque requiere acompañamiento para modificar su plan si aparece una dificultad.",
        "Puede describir algunas acciones realizadas, pero necesita ayuda para reflexionar sobre el resultado y reconocer qué aprendió durante la tarea.",
        "Participa en tareas de su interés y mantiene el esfuerzo por periodos breves; se beneficia de dividir el propósito en pasos visibles y alcanzables."
      ],
      C: [
        "Necesita acompañamiento individual para comprender qué propone la tarea y elegir una primera acción entre opciones concretas.",
        "Está iniciando el seguimiento de estrategias para una actividad y requiere que el adulto modele los pasos y lo anime a continuar.",
        "Aún necesita ayuda para anticipar qué hacer después; una secuencia visual sencilla puede apoyarlo a organizarse y completar una tarea breve.",
        "Requiere preguntas y apoyo directo para observar si logró el propósito; conviene comparar juntos lo que intentó con el resultado obtenido.",
        "Con apoyo, empieza a comunicar qué hizo mediante palabras, gestos o dibujos; se sugiere proponer metas pequeñas y ayudarlo a reconocer sus avances."
      ]
    }
  };
  const el = (id) => document.getElementById(id);

  let registryFile = null;
  let bankFile = null;
  let registryWorkbook = null;
  let bankWorkbook = null;
  let students = [];
  let competencies = [];
  let bankEntries = [];
  let answers = Object.create(null);
  let generalComments = Object.create(null);
  let currentStudentKey = null;
  let currentCompetencyId = null;
  let viewMode = "area";
  let selectedArea = "";
  let draftLevel = "";
  let draftConclusion = "";
  let suggestionStart = 0;
  let storageKey = "";
  let batchSelection = null;
  let toastTimer = null;

  const normalize = (value) => String(value ?? "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, " ").trim().toLowerCase();

  const cellText = (sheet, row, col) => sheet?.getCell?.(row, col)?.text?.trim?.() || "";

  function parseXml(source, label) {
    const document = new DOMParser().parseFromString(source, "application/xml");
    if (document.getElementsByTagName("parsererror").length) throw new Error(`No pude leer la estructura de ${label}. Revisa que el archivo Excel no esté dañado.`);
    return document;
  }

  function colNumber(letters) {
    let result = 0;
    for (const char of letters.toUpperCase()) result = result * 26 + char.charCodeAt(0) - 64;
    return result;
  }

  function parseCellReference(reference) {
    const match = String(reference || "").match(/^([A-Z]+)(\d+)$/i);
    if (!match) return null;
    return { row: Number(match[2]), col: colNumber(match[1]) };
  }

  async function loadXlsxFile(file) {
    if (typeof JSZip === "undefined") throw new Error("No pude abrir la herramienta de Excel. Actualiza esta página y vuelve a intentarlo.");
    let zip;
    try { zip = await JSZip.loadAsync(await file.arrayBuffer()); }
    catch { throw new Error("No pude abrir ese archivo. Comprueba que sea un libro .xlsx y vuelve a intentarlo."); }
    const workbookEntry = zip.file("xl/workbook.xml");
    const relationshipsEntry = zip.file("xl/_rels/workbook.xml.rels");
    if (!workbookEntry || !relationshipsEntry) throw new Error("Ese archivo no parece ser un libro de Excel .xlsx. Elige el archivo original y vuelve a intentarlo.");
    const workbookDocument = parseXml(await workbookEntry.async("text"), "el registro");
    const relationshipsDocument = parseXml(await relationshipsEntry.async("text"), "las hojas del libro");
    const relationshipMap = new Map();
    for (const relationship of Array.from(relationshipsDocument.getElementsByTagNameNS("http://schemas.openxmlformats.org/package/2006/relationships", "Relationship"))) {
      relationshipMap.set(relationship.getAttribute("Id"), relationship.getAttribute("Target"));
    }

    let sharedStrings = [];
    const sharedEntry = zip.file("xl/sharedStrings.xml");
    if (sharedEntry) {
      const sharedDocument = parseXml(await sharedEntry.async("text"), "los textos del libro");
      sharedStrings = Array.from(sharedDocument.getElementsByTagNameNS(MAIN_NS, "si")).map((item) =>
        Array.from(item.getElementsByTagNameNS(MAIN_NS, "t")).map((text) => text.textContent || "").join("")
      );
    }

    const worksheets = [];
    const sheetMap = new Map();
    for (const sheetNode of Array.from(workbookDocument.getElementsByTagNameNS(MAIN_NS, "sheet"))) {
      const name = sheetNode.getAttribute("name");
      const relationId = sheetNode.getAttributeNS(REL_NS, "id") || sheetNode.getAttribute("r:id");
      const target = relationshipMap.get(relationId);
      if (!target) continue;
      const sheetPath = target.startsWith("/") ? target.slice(1) : `xl/${target.replace(/^\.\//, "")}`;
      const entry = zip.file(sheetPath);
      if (!entry) continue;
      const xml = await entry.async("text");
      const document = parseXml(xml, `la hoja ${name}`);
      const cellValues = new Map();
      let rowCount = 0;
      let columnCount = 0;
      for (const cell of Array.from(document.getElementsByTagNameNS(MAIN_NS, "c"))) {
        const reference = parseCellReference(cell.getAttribute("r"));
        if (!reference) continue;
        const type = cell.getAttribute("t");
        let text = "";
        if (type === "s") {
          const indexText = cell.getElementsByTagNameNS(MAIN_NS, "v")[0]?.textContent || "";
          text = indexText.trim() ? (sharedStrings[Number(indexText)] ?? "") : "";
        } else if (type === "inlineStr") {
          text = Array.from(cell.getElementsByTagNameNS(MAIN_NS, "t")).map((part) => part.textContent || "").join("");
        } else {
          text = cell.getElementsByTagNameNS(MAIN_NS, "v")[0]?.textContent || "";
        }
        cellValues.set(`${reference.row}:${reference.col}`, String(text));
        rowCount = Math.max(rowCount, reference.row);
        columnCount = Math.max(columnCount, reference.col);
      }
      for (const row of Array.from(document.getElementsByTagNameNS(MAIN_NS, "row"))) rowCount = Math.max(rowCount, Number(row.getAttribute("r") || 0));
      const model = {
        name,
        path: sheetPath,
        xml,
        document,
        cellValues,
        rowCount,
        columnCount,
        getCell(row, col) { return { text: cellValues.get(`${row}:${col}`) || "" }; }
      };
      worksheets.push(model);
      sheetMap.set(name, model);
    }
    return { zip, worksheets, getWorksheet(name) { return sheetMap.get(name) || null; } };
  }

  const registryArea = (sheetName) => {
    const key = normalize(sheetName);
    if (key.includes("cienc")) return "CIENCIA Y TECNOLOGIA";
    if (key.includes("comu")) return "COMUNICACION";
    if (key.includes("psico")) return "PSICOMOTRIZ";
    if (key.includes("mate")) return "MATEMATICA";
    if (key.includes("ppss")) return "PERSONAL SOCIAL";
    if (key.includes("tic")) return "DESARROLLO DE TIC";
    if (key.includes("gest auto")) return "GESTION DEL APRENDIZAJE";
    return sheetName;
  };

  const areaLabel = (area) => ({
    "CIENCIA Y TECNOLOGIA": "Ciencia y tecnología",
    "COMUNICACION": "Comunicación",
    "PSICOMOTRIZ": "Psicomotriz",
    "MATEMATICA": "Matemática",
    "PERSONAL SOCIAL": "Personal social",
    "DESARROLLO DE TIC": "Desarrollo de TIC",
    "GESTION DEL APRENDIZAJE": "Gestión del aprendizaje"
  })[area] || area;

  const studentKey = (value) => normalize(value).replace(/\s/g, "");
  const answerKey = (studentId, competencyId) => `${studentId}::${competencyId}`;
  const uniqueId = (sheetName, code) => `${sheetName}::${code}`;

  function showToast(message, bad = false) {
    const toast = el("toast");
    toast.textContent = message;
    toast.style.background = bad ? "#7e362c" : "#213b2f";
    toast.dataset.show = "true";
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toast.dataset.show = "false"; }, 3200);
  }

  function displayError(targetId, message) {
    el(targetId).textContent = message;
  }

  function hashText(text) {
    let hash = 2166136261;
    for (let index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16);
  }

  function readAssessmentSheets(workbook) {
    return workbook.worksheets.filter((sheet) => {
      if (normalize(sheet.name) === "comentarios") return false;
      const b1 = normalize(cellText(sheet, 1, 2));
      const c1 = normalize(cellText(sheet, 1, 3));
      return b1.includes("estudiante") && c1.includes("nombres");
    });
  }

  function parseBank(workbook) {
    const entries = [];
    workbook.worksheets.forEach((sheet) => {
      const area = normalize(sheet.name).toUpperCase();
      const maxCol = sheet.columnCount || sheet.actualColumnCount || 0;
      for (let gradeCol = 2; gradeCol <= maxCol; gradeCol += 2) {
        const competencyTitle = cellText(sheet, 3, gradeCol + 1);
        if (!competencyTitle) continue;
        for (let row = 4; row <= sheet.rowCount; row += 1) {
          const level = cellText(sheet, row, gradeCol).toUpperCase();
          const conclusion = cellText(sheet, row, gradeCol + 1);
          if (LEVELS.includes(level) && conclusion) entries.push({ area, competencyTitle, level, conclusion });
        }
      }
    });
    return entries;
  }

  function addGeneratedConclusions(existingEntries, registerCompetencies) {
    const generated = [];
    for (const competency of registerCompetencies) {
      const groups = GENERATED_CONCLUSIONS[competency.sheetName];
      if (!groups) continue;
      for (const [level, texts] of Object.entries(groups)) {
        for (const conclusion of texts) generated.push({
          area: normalize(competency.area).toUpperCase(),
          competencyTitle: competency.title,
          level,
          conclusion,
          generated: true
        });
      }
    }
    return [...existingEntries, ...generated];
  }

  function parseRegister(workbook) {
    const sheets = readAssessmentSheets(workbook);
    if (!sheets.length) throw new Error("No encuentro las hojas de evaluación. Selecciona el archivo RegNotas que te compartieron.");

    const compList = [];
    const byStudent = new Map();
    const roster = new Map();

    for (const sheet of sheets) {
      const localCompetencies = [];
      const legend = new Map();
      for (let row = 1; row <= sheet.rowCount; row += 1) {
        const label = cellText(sheet, row, 2);
        const match = label.match(/^\s*(\d{1,2})\s*=\s*(.+)$/);
        if (match) legend.set(match[1].padStart(2, "0"), match[2].trim());
      }
      const area = registryArea(sheet.name);
      const maxCol = sheet.columnCount || sheet.actualColumnCount || 0;
      for (let gradeCol = 4; gradeCol <= maxCol; gradeCol += 2) {
        const code = cellText(sheet, 1, gradeCol).padStart(2, "0");
        if (!/^\d{2}$/.test(code)) continue;
        const id = uniqueId(sheet.name, code);
        const competency = {
          id,
          code,
          sheetName: sheet.name,
          area,
          title: legend.get(code) || `Competencia ${code}`,
          gradeCol,
          conclusionCol: gradeCol + 1,
          bankMatch: null
        };
        localCompetencies.push(competency);
        if (!compList.some((item) => item.id === id)) compList.push(competency);
      }

      for (let row = 3; row <= sheet.rowCount; row += 1) {
        const code = cellText(sheet, row, 2);
        const name = cellText(sheet, row, 3);
        if (!code || !name) continue;
        const key = studentKey(code);
        if (!key) continue;
        if (!roster.has(key)) roster.set(key, { key, code, id: cellText(sheet, row, 1), name });
        for (const competency of localCompetencies) {
          const mapKey = answerKey(key, competency.id);
          const level = cellText(sheet, row, competency.gradeCol).toUpperCase();
          const conclusion = cellText(sheet, row, competency.conclusionCol);
          if (LEVELS.includes(level) || conclusion) {
            byStudent.set(mapKey, { level: LEVELS.includes(level) ? level : "", conclusion });
          }
          competency.rowByStudent ??= Object.create(null);
          competency.rowByStudent[key] = row;
        }
      }
    }

    if (!roster.size) throw new Error("El registro no contiene una lista de estudiantes. Revisa que hayas elegido el archivo correcto.");
    return { sheets, competencies: compList, students: Array.from(roster.values()), sourceAnswers: byStudent };
  }

  function tokenScore(left, right) {
    const ignored = new Set(["de", "del", "la", "el", "los", "las", "en", "su", "sus", "y", "a", "para", "con", "desde", "que", "por", "un", "una"]);
    const tokens = (input) => new Set(normalize(input).split(/\s+/).filter((word) => word && word.length > 2 && !ignored.has(word)));
    const first = tokens(left);
    const second = tokens(right);
    if (!first.size || !second.size) return 0;
    const overlap = [...first].filter((word) => second.has(word)).length;
    return overlap / (first.size + second.size - overlap);
  }

  function matchBankCompetencies() {
    const byArea = new Map();
    for (const item of bankEntries) {
      const mapKey = item.area;
      if (!byArea.has(mapKey)) byArea.set(mapKey, new Map());
      byArea.get(mapKey).set(normalize(item.competencyTitle), item.competencyTitle);
    }
    for (const competency of competencies) {
      const areaEntries = byArea.get(normalize(competency.area).toUpperCase());
      if (!areaEntries) continue;
      let bestTitle = null;
      let bestScore = 0;
      for (const title of areaEntries.values()) {
        const score = tokenScore(competency.title, title);
        if (score > bestScore) { bestTitle = title; bestScore = score; }
      }
      if (bestScore >= 0.34) competency.bankMatch = bestTitle;
    }
  }

  function suggestionsFor(competencyId, level) {
    const competency = competencies.find((item) => item.id === competencyId);
    if (!competency?.bankMatch || !level) return [];
    const area = normalize(competency.area).toUpperCase();
    const bankTitle = normalize(competency.bankMatch);
    return bankEntries.filter((item) => item.area === area && normalize(item.competencyTitle) === bankTitle && item.level === level);
  }

  function makeStorageKey() {
    const signature = [registryFile?.name || "", students.map((student) => student.key).join(","), competencies.map((comp) => comp.id).join("|")].join("::");
    return ANSWER_PREFIX + hashText(signature);
  }

  function loadSavedProgress(sourceAnswers) {
    answers = Object.create(null);
    for (const [key, value] of sourceAnswers.entries()) answers[key] = value;
    generalComments = Object.create(null);
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (saved && saved.version === 1) {
        answers = { ...answers, ...(saved.answers || {}) };
        generalComments = { ...(saved.generalComments || {}) };
      }
    } catch (error) {
      console.warn("No se pudo leer el progreso guardado.", error);
    }
  }

  function persistProgress() {
    if (!storageKey) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ version: 1, answers, generalComments }));
      el("saveStatus").innerHTML = '<span class="status-dot"></span><span>Progreso guardado aquí</span>';
    } catch (error) {
      el("saveStatus").innerHTML = '<span class="status-dot status-dot-warning"></span><span>No se pudo guardar el progreso</span>';
      console.warn("El navegador no permitió guardar el progreso localmente.", error);
    }
  }

  function completedFor(studentId, competencyId) {
    const item = answers[answerKey(studentId, competencyId)];
    return !!item?.level && !!String(item.conclusion || "").trim();
  }

  function counts() {
    const total = students.length * competencies.length;
    let complete = 0;
    for (const student of students) for (const competency of competencies) if (completedFor(student.key, competency.id)) complete += 1;
    return { total, complete, remaining: Math.max(0, total - complete) };
  }

  function currentStudent() { return students.find((student) => student.key === currentStudentKey) || null; }
  function currentCompetency() { return competencies.find((item) => item.id === currentCompetencyId) || null; }
  function competenciesForCurrentMode() {
    return viewMode === "area" ? competencies.filter((item) => item.area === selectedArea) : competencies;
  }

  function renderModeControls() {
    el("studentModeButton").setAttribute("aria-pressed", String(viewMode === "student"));
    el("areaModeButton").setAttribute("aria-pressed", String(viewMode === "area"));
    el("areaModeControls").hidden = viewMode !== "area";
    el("modeInstruction").textContent = viewMode === "area"
      ? "Elige un área y una competencia; luego avanza por los estudiantes, uno a la vez."
      : "Elige un estudiante y completa sus competencias.";
    const areaSelect = el("areaSelect");
    const areas = [...new Set(competencies.map((item) => item.area))];
    const previousValue = selectedArea;
    areaSelect.replaceChildren();
    for (const area of areas) {
      const option = document.createElement("option");
      option.value = area;
      option.textContent = areaLabel(area);
      areaSelect.append(option);
    }
    if (areas.includes(previousValue)) areaSelect.value = previousValue;
  }

  function setViewMode(mode) {
    viewMode = mode;
    const current = currentCompetency();
    if (mode === "area") {
      selectedArea = current?.area || competencies[0]?.area || "";
      const available = competenciesForCurrentMode();
      if (!available.some((item) => item.id === currentCompetencyId)) {
        currentCompetencyId = available.find((item) => !completedFor(currentStudentKey, item.id))?.id || available[0]?.id || null;
      }
    }
    renderModeControls();
    renderCompetencySelects();
    renderStudentList();
    renderMainEditor();
  }

  function selectArea(area) {
    selectedArea = area;
    const available = competenciesForCurrentMode();
    const student = currentStudent();
    currentCompetencyId = available.find((item) => student && !completedFor(student.key, item.id))?.id || available[0]?.id || null;
    renderCompetencySelects();
    renderStudentList();
    renderMainEditor();
  }

  function renderClassInfo() {
    const sheet = registryWorkbook.getWorksheet("Generalidades");
    const allText = [];
    if (sheet) {
      for (let row = 1; row <= sheet.rowCount; row += 1) {
        for (let col = 1; col <= (sheet.columnCount || 0); col += 1) {
          const text = cellText(sheet, row, col);
          if (text) allText.push(text);
        }
      }
    }
    const filtered = [];
    for (const item of allText) {
      const norm = normalize(item);
      if ((norm.includes("trimestre") || norm.includes("semestre") || norm.includes("bimestre") || norm.includes("2026") || norm.includes("5 anos") || norm === "azul") && !filtered.includes(item)) filtered.push(item);
    }
    el("classTitle").textContent = "Tu grupo";
    el("classSubtitle").textContent = filtered.length ? filtered.join(" · ") : `${students.length} estudiantes · ${competencies.length} competencias`;
  }

  function renderProgress() {
    const data = counts();
    const percent = data.total ? Math.round((data.complete / data.total) * 100) : 0;
    el("progressText").textContent = `${data.complete} de ${data.total} evaluaciones completas`;
    el("progressPercent").textContent = `${percent}%`;
    el("progressBar").setAttribute("aria-valuenow", String(percent));
    el("progressBar").querySelector("span").style.width = `${percent}%`;
    el("exportButton").disabled = data.remaining > 0;
    el("exportHint").textContent = data.remaining === 0 ? "El registro está completo y listo para descargar." : `Faltan ${data.remaining} evaluaciones para descargar el registro.`;
    el("studentCount").textContent = `${students.length} en total`;
  }

  function studentProgress(student) {
    return competenciesForCurrentMode().reduce((count, competency) => count + (completedFor(student.key, competency.id) ? 1 : 0), 0);
  }

  function renderStudentList() {
    const search = normalize(el("studentSearch").value);
    const list = el("studentList");
    const filtered = students.filter((student) => normalize(student.name).includes(search) || normalize(student.code).includes(search));
    list.replaceChildren();
    for (const student of filtered) {
      const li = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "student-button";
      button.setAttribute("aria-current", String(student.key === currentStudentKey));
      const visibleCount = competenciesForCurrentMode().length;
      button.setAttribute("aria-label", `${student.name}, ${studentProgress(student)} de ${visibleCount} competencias ${viewMode === "area" ? "del área" : "del registro"} completas`);
      const avatar = document.createElement("span");
      avatar.className = "student-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = initials(student.name);
      const name = document.createElement("span");
      name.className = "student-name";
      name.textContent = student.name;
      const count = document.createElement("span");
      count.className = "student-count";
      count.textContent = `${studentProgress(student)}/${visibleCount}`;
      button.append(avatar, name, count);
      button.addEventListener("click", () => selectStudent(student.key, viewMode === "area"));
      li.append(button);
      list.append(li);
    }
    if (!filtered.length) {
      const li = document.createElement("li");
      li.className = "empty-hint";
      li.textContent = "No encontré a ese estudiante. Prueba con parte del nombre.";
      list.append(li);
    }
  }

  function initials(name) {
    const parts = name.split(/[ ,]+/).filter(Boolean);
    const first = parts[0]?.[0] || "E";
    const second = parts[1]?.[0] || "";
    return `${first}${second}`.toUpperCase();
  }

  function nextIncompleteCompetency(studentId, startIndex = -1) {
    for (let offset = 1; offset <= competencies.length; offset += 1) {
      const index = (startIndex + offset + competencies.length) % competencies.length;
      if (!completedFor(studentId, competencies[index].id)) return competencies[index];
    }
    return null;
  }

  function firstIncompleteStudent(exceptKey = null) {
    const startAt = students.findIndex((student) => student.key === exceptKey);
    for (let offset = 1; offset <= students.length; offset += 1) {
      const student = students[(startAt + offset + students.length) % students.length];
      if (competencies.some((competency) => !completedFor(student.key, competency.id))) return student;
    }
    return null;
  }

  function selectStudent(key, preserveCompetency = false) {
    currentStudentKey = key;
    const available = competenciesForCurrentMode();
    if (!preserveCompetency || !currentCompetencyId || !available.some((item) => item.id === currentCompetencyId)) {
      const first = available.find((item) => !completedFor(key, item.id));
      currentCompetencyId = first?.id || available[0]?.id || null;
    }
    renderStudentList();
    renderMainEditor();
  }

  function renderCompetencySelects() {
    const selects = [el("competencySelect"), el("batchCompetency")];
    for (const select of selects) {
      select.replaceChildren();
      const groups = new Map();
      const visible = select.id === "competencySelect" || (select.id === "batchCompetency" && viewMode === "area")
        ? competenciesForCurrentMode() : competencies;
      for (const competency of visible) {
        const label = areaLabel(competency.area);
        if (!groups.has(label)) groups.set(label, []);
        groups.get(label).push(competency);
      }
      for (const [label, group] of groups.entries()) {
        const optgroup = document.createElement("optgroup");
        optgroup.label = label;
        for (const competency of group) {
          const option = document.createElement("option");
          option.value = competency.id;
          option.textContent = `${competency.code} · ${competency.title}`;
          optgroup.append(option);
        }
        select.append(optgroup);
      }
    }
    el("competencySelect").value = currentCompetencyId || "";
  }

  function renderCompetencyProgress() {
    const container = el("competencyProgress");
    const student = currentStudent();
    container.replaceChildren();
    if (!student) return;
    const steps = competenciesForCurrentMode();
    steps.forEach((competency) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "competency-step";
      button.dataset.state = competency.id === currentCompetencyId ? "active" : (completedFor(student.key, competency.id) ? "complete" : "pending");
      button.title = `${competency.area.replaceAll("_", " ")}: ${competency.title}${completedFor(student.key, competency.id) ? " (completa)" : " (pendiente)"}`;
      button.setAttribute("aria-label", `Ir a ${competency.title}${completedFor(student.key, competency.id) ? ", completa" : ", pendiente"}`);
      button.addEventListener("click", () => { currentCompetencyId = competency.id; renderMainEditor(); });
      container.append(button);
    });
  }

  function loadDraftFromSaved() {
    const student = currentStudent();
    const competency = currentCompetency();
    const saved = student && competency ? answers[answerKey(student.key, competency.id)] : null;
    draftLevel = saved?.level || "";
    draftConclusion = saved?.conclusion || "";
    suggestionStart = 0;
    for (const radio of document.querySelectorAll('input[name="level"]')) radio.checked = radio.value === draftLevel;
    el("manualConclusion").value = "";
  }

  function renderSuggestions() {
    const competency = currentCompetency();
    const hint = el("suggestionHint");
    const list = el("suggestionList");
    const another = el("anotherSuggestion");
    const manual = el("manualBlock");
    const manualHint = el("manualHint");
    list.replaceChildren();
    if (!draftLevel) {
      hint.textContent = "Primero elige un nivel para ver las sugerencias.";
      manual.hidden = true;
      another.hidden = true;
      list.innerHTML = '<div class="empty-hint">Las conclusiones sugeridas cambiarán según el nivel y la competencia que elijas.</div>';
      return;
    }
    const suggestions = suggestionsFor(competency?.id, draftLevel);
    if (!suggestions.length) {
      hint.textContent = "No hay sugerencias de este nivel disponibles.";
      another.hidden = true;
      manual.hidden = false;
      el("manualConclusion").value = draftConclusion;
      manualHint.textContent = "No hay sugerencias para esta competencia y nivel. Escribe aquí una descripción basada en lo que observaste.";
      const message = competency?.bankMatch ? "No hay textos para este nivel. Puedes escribir la conclusión." : "El archivo de conclusiones no incluye esta competencia. Puedes escribir la conclusión aquí.";
      list.innerHTML = `<div class="empty-hint">${escapeHtml(message)}</div>`;
      return;
    }
    manual.hidden = false;
    const generatedCount = suggestions.filter((entry) => entry.generated).length;
    manualHint.textContent = generatedCount
      ? "Añadimos cinco sugerencias para cada nivel en esta competencia. Puedes ajustarlas o escribir otra conclusión según lo observado."
      : "También puedes ajustar el texto sugerido para que describa lo que observaste.";
    hint.textContent = generatedCount === suggestions.length
      ? `5 opciones preparadas para ${draftLevel}. Elige la que mejor describa al estudiante.`
      : `${suggestions.length} opciones para ${draftLevel}. Elige la que mejor describa al estudiante.`;
    const visible = suggestions.slice(suggestionStart, suggestionStart + Math.min(3, suggestions.length));
    for (const entry of visible) {
      const label = document.createElement("label");
      label.className = "suggestion-card";
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "suggestion";
      radio.value = entry.conclusion;
      radio.checked = draftConclusion === entry.conclusion;
      const text = document.createElement("span");
      text.textContent = entry.conclusion;
      radio.addEventListener("change", () => {
        draftConclusion = entry.conclusion;
        el("manualConclusion").value = entry.conclusion;
        updateSaveButton();
      });
      label.append(radio, text);
      list.append(label);
    }
    const savedIsCustom = draftConclusion && !suggestions.some((entry) => entry.conclusion === draftConclusion);
    el("manualConclusion").value = savedIsCustom ? draftConclusion : "";
    another.hidden = suggestions.length <= 3;
    another.textContent = suggestionStart === 0 ? "Ver otras" : "Ver siguientes";
  }

  function renderMainEditor() {
    const student = currentStudent();
    const competency = currentCompetency();
    if (!student || !competency) return;
    const studentIndex = students.findIndex((item) => item.key === student.key);
    el("studentOrdinal").textContent = `Estudiante ${studentIndex + 1} de ${students.length}`;
    el("studentName").textContent = student.name;
    document.querySelector('label[for="competencySelect"]').textContent = viewMode === "area" ? "¿Qué competencia evaluarás en esta área?" : "¿Qué competencia vas a evaluar?";
    el("competencySelect").value = competency.id;
    el("competencySelect").setAttribute("aria-label", `Competencia para ${student.name}`);
    el("competencySelect").onchange = () => {
      currentCompetencyId = el("competencySelect").value;
      loadDraftFromSaved();
      renderMainEditor();
    };
    renderCompetencyProgress();
    loadDraftFromSaved();
    for (const radio of document.querySelectorAll('input[name="level"]')) {
      radio.onchange = () => {
        draftLevel = radio.value;
        draftConclusion = "";
        suggestionStart = 0;
        el("manualConclusion").value = "";
        renderSuggestions();
        updateSaveButton();
      };
    }
    el("manualConclusion").oninput = () => {
      const value = el("manualConclusion").value.trim();
      if (value) {
        draftConclusion = value;
        document.querySelectorAll('input[name="suggestion"]').forEach((radio) => { radio.checked = radio.value === value; });
      } else if (!suggestionsFor(competency.id, draftLevel).some((item) => item.conclusion === draftConclusion)) {
        draftConclusion = "";
      }
      updateSaveButton();
    };
    const savedGeneral = generalComments[student.key] || "";
    el("generalComment").value = savedGeneral;
    el("saveGeneralComment").onclick = () => {
      generalComments[student.key] = el("generalComment").value.trim();
      persistProgress();
      showToast("Comentario general guardado.");
    };
    const previousButton = el("previousStudent");
    const nextButton = el("nextStudent");
    if (viewMode === "area") {
      previousButton.disabled = studentIndex === 0;
      previousButton.onclick = () => { if (studentIndex > 0) selectStudent(students[studentIndex - 1].key, true); };
      nextButton.disabled = studentIndex >= students.length - 1;
      nextButton.innerHTML = 'Siguiente alumno <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
      nextButton.onclick = () => { if (studentIndex < students.length - 1) selectStudent(students[studentIndex + 1].key, true); };
      el("evaluationMessage").textContent = "Al guardar, pasarás al siguiente estudiante en esta competencia.";
    } else {
      previousButton.disabled = studentIndex === 0;
      previousButton.onclick = () => { if (studentIndex > 0) selectStudent(students[studentIndex - 1].key); };
      nextButton.disabled = false;
      nextButton.innerHTML = 'Siguiente pendiente <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
      nextButton.onclick = () => {
      const next = firstIncompleteStudent(student.key);
      if (next) {
        selectStudent(next.key);
        const pending = nextIncompleteCompetency(next.key, -1);
        if (pending) { currentCompetencyId = pending.id; renderMainEditor(); }
      } else {
        const pending = nextIncompleteCompetency(student.key, competencies.findIndex((item) => item.id === competency.id));
        if (pending) {
          currentCompetencyId = pending.id;
          renderMainEditor();
        } else showToast("Todas las evaluaciones de este grupo están completas.");
      }
      };
      el("evaluationMessage").textContent = competencies.some((item) => item.id !== competency.id && !completedFor(student.key, item.id))
        ? "Al guardar, te llevaré a la siguiente competencia pendiente de este estudiante."
        : "Al guardar, podrás pasar al siguiente estudiante pendiente.";
    }
    renderSuggestions();
    updateSaveButton();
  }

  function updateSaveButton() {
    const valid = !!draftLevel && !!String(draftConclusion || "").trim();
    el("saveEvaluation").disabled = !valid;
  }

  function updateWholeView() {
    renderClassInfo();
    renderModeControls();
    renderCompetencySelects();
    renderProgress();
    renderStudentList();
    renderMainEditor();
  }

  function metadataFilename(file) {
    return (file?.name || "").toLowerCase();
  }

  async function loadWorkbooks() {
    const message = el("loadMessage");
    message.textContent = "";
    if (!registryFile || !bankFile) {
      message.textContent = "Elige los dos archivos para continuar.";
      return;
    }
    if (typeof JSZip === "undefined") {
      message.textContent = "No pude abrir la herramienta de Excel. Actualiza esta página y vuelve a intentarlo.";
      return;
    }
    const button = el("loadButton");
    button.disabled = true;
    button.textContent = "Abriendo archivos…";
    try {
      const newRegistry = await loadXlsxFile(registryFile);
      const newBank = await loadXlsxFile(bankFile);
      const parsed = parseRegister(newRegistry);
      if (!parsed.competencies.length) throw new Error("No encontré las competencias del registro. Revisa que hayas elegido el archivo correcto.");
      const newBankEntries = addGeneratedConclusions(parseBank(newBank), parsed.competencies);
      if (!newBankEntries.length) throw new Error("No encontré conclusiones en ese archivo. Selecciona el banco de conclusiones.");

      registryWorkbook = newRegistry;
      bankWorkbook = newBank;
      students = parsed.students;
      competencies = parsed.competencies;
      bankEntries = newBankEntries;
      for (const competency of competencies) competency.bankMatch = null;
      matchBankCompetencies();
      selectedArea = competencies[0]?.area || "";
      storageKey = makeStorageKey();
      loadSavedProgress(parsed.sourceAnswers);
      currentStudentKey = students[0].key;
      const initialAreaCompetencies = competencies.filter((item) => item.area === selectedArea);
      currentCompetencyId = initialAreaCompetencies.find((item) => !completedFor(currentStudentKey, item.id))?.id || initialAreaCompetencies[0]?.id || competencies[0].id;
      currentStudentKey = students.find((item) => !completedFor(item.key, currentCompetencyId))?.key || students[0].key;
      el("loadingScreen").hidden = true;
      el("appScreen").hidden = false;
      updateWholeView();
      const missing = competencies.filter((item) => !item.bankMatch);
      const generatedCompetencyCount = competencies.filter((item) => GENERATED_CONCLUSIONS[item.sheetName]).length;
      const nameMatch = metadataFilename(registryFile).includes("regnotas");
      if (missing.length) showToast(`Listo. ${missing.length} competencias no tienen sugerencias; se completan escribiendo la conclusión.`, true);
      else if (generatedCompetencyCount) showToast(`Listo. Añadí 5 sugerencias por nivel para ${generatedCompetencyCount} competencias. También puedes escribirlas a mano.`);
      else if (!nameMatch) showToast("Registro abierto. Al descargar se conservará el nombre del archivo cargado.");
      else showToast(`Registro abierto: ${students.length} estudiantes y ${competencies.length} competencias.`);
      persistProgress();
    } catch (error) {
      console.error(error);
      message.textContent = error instanceof Error ? error.message : "No pude abrir los archivos. Revisa que sean Excel y vuelve a intentarlo.";
    } finally {
      button.disabled = !registryFile || !bankFile;
      button.textContent = "Continuar";
    }
  }

  function saveEvaluation() {
    const student = currentStudent();
    const competency = currentCompetency();
    const conclusion = String(draftConclusion || "").trim();
    if (!student || !competency || !LEVELS.includes(draftLevel) || !conclusion) return;
    const oldIndex = competencies.findIndex((item) => item.id === competency.id);
    answers[answerKey(student.key, competency.id)] = { level: draftLevel, conclusion };
    persistProgress();
    renderProgress();
    renderStudentList();
    showToast(`Guardado: ${student.name} · ${draftLevel}.`);
    if (viewMode === "area") {
      const studentIndex = students.findIndex((item) => item.key === student.key);
      const nextStudent = students.slice(studentIndex + 1).find((item) => !completedFor(item.key, competency.id))
        || students.slice(0, studentIndex).find((item) => !completedFor(item.key, competency.id));
      if (nextStudent) {
        currentStudentKey = nextStudent.key;
        renderStudentList();
        renderMainEditor();
      } else {
        const areaCompetencies = competenciesForCurrentMode();
        const competencyIndex = areaCompetencies.findIndex((item) => item.id === competency.id);
        const nextCompetency = areaCompetencies.slice(competencyIndex + 1).find((item) => students.some((itemStudent) => !completedFor(itemStudent.key, item.id)));
        if (nextCompetency) {
          currentCompetencyId = nextCompetency.id;
          currentStudentKey = students.find((item) => !completedFor(item.key, nextCompetency.id))?.key || student.key;
          renderCompetencySelects();
          renderStudentList();
          renderMainEditor();
          showToast(`Competencia completa. Seguimos con ${nextCompetency.title}.`);
        } else {
          const areas = [...new Set(competencies.map((item) => item.area))];
          const areaIndex = areas.indexOf(selectedArea);
          const nextArea = areas.slice(areaIndex + 1).find((area) => competencies.some((item) => item.area === area && students.some((itemStudent) => !completedFor(itemStudent.key, item.id))));
          if (nextArea) {
            selectedArea = nextArea;
            const nextAreaCompetency = competencies.find((item) => item.area === nextArea && students.some((itemStudent) => !completedFor(itemStudent.key, item.id)));
            currentCompetencyId = nextAreaCompetency.id;
            currentStudentKey = students.find((item) => !completedFor(item.key, nextAreaCompetency.id))?.key || student.key;
            renderModeControls();
            renderCompetencySelects();
            renderStudentList();
            renderMainEditor();
            showToast(`Área completa. Seguimos con ${areaLabel(nextArea)}.`);
          } else {
            renderMainEditor();
            showToast("¡Terminaste todas las evaluaciones! Ya puedes descargar el registro.");
          }
        }
      }
      return;
    }
    const next = nextIncompleteCompetency(student.key, oldIndex);
    if (next) {
      currentCompetencyId = next.id;
      renderMainEditor();
    } else {
      const nextStudent = firstIncompleteStudent(student.key);
      if (nextStudent) {
        currentStudentKey = nextStudent.key;
        const first = nextIncompleteCompetency(nextStudent.key, -1);
        currentCompetencyId = first?.id || competencies[0].id;
        renderStudentList();
        renderMainEditor();
      } else {
        renderMainEditor();
        showToast("¡Terminaste todas las evaluaciones! Ya puedes descargar el registro.");
      }
    }
  }

  function commentsWorksheet() {
    return registryWorkbook.getWorksheet("Comentarios") || null;
  }

  function rowForStudent(sheet, student) {
    for (let row = 3; row <= sheet.rowCount; row += 1) {
      const code = cellText(sheet, row, 2);
      if (code && studentKey(code) === student.key) return row;
    }
    return null;
  }

  function columnLetters(number) {
    let value = number;
    let result = "";
    while (value > 0) {
      const remainder = (value - 1) % 26;
      result = String.fromCharCode(65 + remainder) + result;
      value = Math.floor((value - 1) / 26);
    }
    return result;
  }

  function patchWorksheetXml(sheet, changes) {
    const document = parseXml(sheet.xml, `la hoja ${sheet.name}`);
    const sheetData = document.getElementsByTagNameNS(MAIN_NS, "sheetData")[0];
    if (!sheetData) throw new Error(`No encuentro las celdas de la hoja ${sheet.name}.`);
    const findRow = (rowNumber) => Array.from(sheetData.getElementsByTagNameNS(MAIN_NS, "row")).find((row) => Number(row.getAttribute("r")) === rowNumber);
    for (const change of changes) {
      const address = `${columnLetters(change.col)}${change.row}`;
      let row = findRow(change.row);
      if (!row) {
        row = document.createElementNS(MAIN_NS, "row");
        row.setAttribute("r", String(change.row));
        const rows = Array.from(sheetData.getElementsByTagNameNS(MAIN_NS, "row"));
        const after = rows.find((item) => Number(item.getAttribute("r")) > change.row);
        if (after) sheetData.insertBefore(row, after); else sheetData.appendChild(row);
      }
      const cells = Array.from(row.getElementsByTagNameNS(MAIN_NS, "c"));
      let cell = cells.find((item) => item.getAttribute("r") === address);
      if (!cell) {
        cell = document.createElementNS(MAIN_NS, "c");
        cell.setAttribute("r", address);
        const after = cells.find((item) => (parseCellReference(item.getAttribute("r"))?.col || 0) > change.col);
        if (after) row.insertBefore(cell, after); else row.appendChild(cell);
      }
      cell.setAttribute("t", "inlineStr");
      while (cell.firstChild) cell.removeChild(cell.firstChild);
      const inline = document.createElementNS(MAIN_NS, "is");
      const text = document.createElementNS(MAIN_NS, "t");
      text.setAttributeNS(XML_NS, "xml:space", "preserve");
      text.textContent = String(change.value ?? "");
      inline.appendChild(text);
      cell.appendChild(inline);
    }
    const serialized = new XMLSerializer().serializeToString(document);
    const xmlBody = serialized.replace(/^\s*<\?xml[^?]*\?>/i, "");
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>${xmlBody}`;
  }

  async function exportWorkbook() {
    if (counts().remaining > 0) return;
    const button = el("exportButton");
    button.disabled = true;
    const oldLabel = button.innerHTML;
    button.textContent = "Preparando Excel…";
    try {
      const changesBySheet = new Map();
      const addChange = (sheet, row, col, value) => {
        if (!changesBySheet.has(sheet.name)) changesBySheet.set(sheet.name, { sheet, changes: [] });
        changesBySheet.get(sheet.name).changes.push({ row, col, value });
      };
      for (const competency of competencies) {
        const worksheet = registryWorkbook.getWorksheet(competency.sheetName);
        if (!worksheet) throw new Error(`No encuentro la hoja ${competency.sheetName} en el registro.`);
        for (const student of students) {
          const item = answers[answerKey(student.key, competency.id)];
          const row = competency.rowByStudent?.[student.key] || rowForStudent(worksheet, student);
          if (!row || !item?.level || !item?.conclusion) throw new Error(`Falta una evaluación de ${student.name} en ${competency.title}.`);
          addChange(worksheet, row, competency.gradeCol, item.level);
          addChange(worksheet, row, competency.conclusionCol, item.conclusion);
        }
      }
      const comments = commentsWorksheet();
      if (comments) for (const student of students) {
        const text = String(generalComments[student.key] || "").trim();
        if (!text) continue;
        const row = rowForStudent(comments, student);
        if (row) addChange(comments, row, 4, text);
      }
      for (const { sheet, changes } of changesBySheet.values()) registryWorkbook.zip.file(sheet.path, patchWorksheetXml(sheet, changes));
      const blob = await registryWorkbook.zip.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", compression: "DEFLATE", compressionOptions: { level: 6 } });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = registryFile?.name || EXPECTED_REGISTER;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 2000);
      showToast(`Excel listo: ${link.download}`);
    } catch (error) {
      console.error(error);
      showToast(error instanceof Error ? error.message : "No pude generar el Excel. Vuelve a intentarlo.", true);
    } finally {
      button.disabled = counts().remaining > 0;
      button.innerHTML = oldLabel;
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  function randomItem(items) { return items[Math.floor(Math.random() * items.length)]; }

  function openBatch() {
    if (!competencies.length) return;
    el("batchCompetency").value = currentCompetencyId;
    for (const radio of document.querySelectorAll('input[name="batchLevel"]')) radio.checked = false;
    document.querySelector('input[name="batchAssignmentMode"][value="same"]').checked = true;
    document.querySelector('input[name="batchAssignmentMode"][value="individual"]').disabled = false;
    el("batchCount").value = "3";
    el("batchPreview").innerHTML = '<p class="muted">Elige una competencia y un nivel para hacer el sorteo.</p>';
    el("batchManualBlock").hidden = true;
    el("batchManualConclusion").value = "";
    el("applyBatch").disabled = true;
    el("allPendingBatch").onclick = () => {
      const competency = competencies.find((item) => item.id === el("batchCompetency").value);
      const pendingCount = competency ? students.filter((student) => {
        const saved = answers[answerKey(student.key, competency.id)];
        return !saved?.level && !String(saved?.conclusion || "").trim();
      }).length : 0;
      el("batchCount").value = String(Math.max(1, pendingCount));
      batchSelection = null;
      el("applyBatch").disabled = true;
    };
    batchSelection = null;
    el("batchDialog").showModal();
  }

  function drawRandomBatch() {
    const competencyId = el("batchCompetency").value;
    const competency = competencies.find((item) => item.id === competencyId);
    const level = document.querySelector('input[name="batchLevel"]:checked')?.value;
    const count = Number.parseInt(el("batchCount").value, 10);
    if (!competency || !LEVELS.includes(level) || !Number.isInteger(count) || count < 1) {
      el("batchPreview").innerHTML = '<p class="muted">Elige una competencia, un nivel y una cantidad válida.</p>';
      el("applyBatch").disabled = true;
      return;
    }
    const pending = students.filter((student) => {
      const existing = answers[answerKey(student.key, competency.id)];
      return !existing?.level && !String(existing?.conclusion || "").trim();
    });
    if (!pending.length) {
      el("batchPreview").innerHTML = '<p class="muted">Todos los estudiantes ya tienen información en esta competencia. No haré cambios a evaluaciones existentes.</p>';
      el("applyBatch").disabled = true;
      return;
    }
    if (count > pending.length) {
      el("batchPreview").innerHTML = `<p class="muted">Hay ${pending.length} estudiantes sin esta evaluación. Reduce la cantidad para continuar.</p>`;
      el("applyBatch").disabled = true;
      return;
    }
    const copy = [...pending];
    const selectedStudents = [];
    while (selectedStudents.length < count) selectedStudents.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
    const options = suggestionsFor(competency.id, level);
    const assignmentMode = document.querySelector('input[name="batchAssignmentMode"]:checked')?.value || "same";
    document.querySelector('input[name="batchAssignmentMode"][value="individual"]').disabled = !options.length;
    if (!options.length) document.querySelector('input[name="batchAssignmentMode"][value="same"]').checked = true;
    const effectiveMode = options.length ? assignmentMode : "same";
    const assignments = selectedStudents.map((student) => ({
      student,
      conclusion: options.length ? randomItem(options).conclusion : ""
    }));
    if (effectiveMode === "same" && assignments.length) assignments.forEach((assignment) => { assignment.conclusion = assignments[0].conclusion; });
    batchSelection = { competencyId, level, assignments, assignmentMode: effectiveMode };
    el("batchManualBlock").hidden = options.length > 0;
    el("batchManualConclusion").value = "";
    if (options.length) renderBatchPreview(competency, level, assignments, effectiveMode);
    else {
      el("batchPreview").innerHTML = `<p><strong>${assignments.length} estudiantes sorteados</strong> para ${escapeHtml(competency.title)} · ${level}.</p><ul class="preview-list">${assignments.map(({ student }) => `<li>${escapeHtml(student.name)} — ${level}</li>`).join("")}</ul><p class="muted">Esta competencia no tiene sugerencias. Escribe la conclusión para este grupo abajo; se mostrará junto a cada nombre antes de confirmar.</p>`;
    }
    el("applyBatch").disabled = !options.length;
  }

  function renderBatchPreview(competency, level, assignments, assignmentMode) {
    const intro = assignmentMode === "same"
      ? "A cada estudiante se le asignará la misma conclusión:"
      : "Así quedará la asignación sorteada para cada estudiante:";
    const rows = assignments.map(({ student, conclusion }) => `<li><strong>${escapeHtml(student.name)} — ${level}</strong><br>${escapeHtml(conclusion)}</li>`).join("");
    el("batchPreview").innerHTML = `<p><strong>${assignments.length} estudiantes sorteados</strong> para ${escapeHtml(competency.title)}.</p><p class="muted">${intro}</p><ul class="preview-list preview-assignments">${rows}</ul><p class="muted">No se guardará ningún cambio hasta que confirmes.</p>`;
    el("applyBatch").disabled = false;
  }

  function applyBatchToStudents() {
    if (!batchSelection) return;
    const competency = competencies.find((item) => item.id === batchSelection.competencyId);
    const manualConclusion = String(el("batchManualConclusion").value || "").trim();
    if (!competency || (!batchSelection.assignments.every((assignment) => assignment.conclusion) && !manualConclusion)) {
      showToast("Escribe una conclusión para continuar.", true);
      return;
    }
    const assignments = batchSelection.assignments;
    for (const { student, conclusion } of assignments) {
      answers[answerKey(student.key, competency.id)] = { level: batchSelection.level, conclusion: conclusion || manualConclusion };
    }
    persistProgress();
    renderProgress();
    renderStudentList();
    el("batchDialog").close();
    showToast(`Asignación confirmada para ${assignments.length} estudiantes.`);
    if (currentStudentKey && assignments.some(({ student }) => student.key === currentStudentKey)) renderMainEditor();
    batchSelection = null;
  }

  function attachHandlers() {
    el("studentModeButton").addEventListener("click", () => setViewMode("student"));
    el("areaModeButton").addEventListener("click", () => setViewMode("area"));
    el("areaSelect").addEventListener("change", () => selectArea(el("areaSelect").value));
    el("registryFile").addEventListener("change", (event) => {
      registryFile = event.target.files?.[0] || null;
      el("registryFileName").textContent = registryFile?.name || "RegNotas_...xlsx";
      el("loadButton").disabled = !registryFile || !bankFile;
      el("loadMessage").textContent = "";
    });
    el("bankFile").addEventListener("change", (event) => {
      bankFile = event.target.files?.[0] || null;
      el("bankFileName").textContent = bankFile?.name || "Conclusiones 5 años 2025.xlsx";
      el("loadButton").disabled = !registryFile || !bankFile;
      el("loadMessage").textContent = "";
    });
    el("loadButton").addEventListener("click", loadWorkbooks);
    el("studentSearch").addEventListener("input", renderStudentList);
    el("anotherSuggestion").addEventListener("click", () => {
      const suggestions = suggestionsFor(currentCompetencyId, draftLevel);
      suggestionStart += 3;
      if (suggestionStart >= suggestions.length) suggestionStart = 0;
      renderSuggestions();
    });
    el("saveEvaluation").addEventListener("click", saveEvaluation);
    el("exportButton").addEventListener("click", exportWorkbook);
    el("changeFiles").addEventListener("click", () => {
      el("loadingScreen").hidden = false;
      el("appScreen").hidden = true;
      el("loadButton").disabled = !registryFile || !bankFile;
    });
    el("batchOpen").addEventListener("click", openBatch);
    el("drawBatch").addEventListener("click", drawRandomBatch);
    el("batchCompetency").addEventListener("change", () => { batchSelection = null; el("applyBatch").disabled = true; });
    el("batchCount").addEventListener("input", () => { batchSelection = null; el("applyBatch").disabled = true; });
    document.querySelectorAll('input[name="batchAssignmentMode"]').forEach((radio) => radio.addEventListener("change", () => { batchSelection = null; el("applyBatch").disabled = true; }));
    document.querySelectorAll('input[name="batchLevel"]').forEach((radio) => radio.addEventListener("change", () => { batchSelection = null; el("applyBatch").disabled = true; }));
    el("batchManualConclusion").addEventListener("input", () => {
      const manual = el("batchManualConclusion").value.trim();
      if (batchSelection && manual && !batchSelection.assignments.some((assignment) => assignment.conclusion)) {
        const competency = competencies.find((item) => item.id === batchSelection.competencyId);
        renderBatchPreview(competency, batchSelection.level, batchSelection.assignments.map(({ student }) => ({ student, conclusion: manual })), batchSelection.assignmentMode);
      }
      el("applyBatch").disabled = !batchSelection || (!manual && !batchSelection.assignments.every((assignment) => assignment.conclusion));
    });
    el("applyBatch").addEventListener("click", applyBatchToStudents);
    el("cancelBatch").addEventListener("click", () => el("batchDialog").close());
    el("batchDialog").addEventListener("click", (event) => {
      if (event.target === el("batchDialog")) el("batchDialog").close();
    });
  }

  attachHandlers();
})();
