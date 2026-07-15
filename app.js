const FONT_REGISTRY = Object.freeze({
  'system-ui': {
    label: '内置无衬线',
    css: '"Noto Sans SC Variable", "PingFang SC", "Microsoft YaHei", sans-serif',
  },
  serif: {
    label: '内置阅读衬线',
    css: '"Noto Serif SC Variable", "Songti SC", "SimSun", serif',
  },
  mono: {
    label: '等宽字体',
    css: '"JetBrains Mono", "Consolas", "Courier New", monospace',
  },
});

const BASE_DEFAULTS = Object.freeze({
  title: '狗狗日记',
  subtitle: 'Timeline Archive',
  width: 1080,
  fontScale: 1,
  themeColor: '#b84646',
  avatars: {
    left: null,
    right: null,
  },
  visibility: {
    floor: true,
    chatName: true,
    characterName: true,
    note: true,
  },
});

const TEMPLATE_REGISTRY = Object.freeze({
  default: {
    id: 'default',
    name: 'Archive Folder',
    description: '带有档案书脊、证件照与索引目录的纸张档案。',
    status: 'available',
    renderer: 'archive-folder',
    typography: {
      fontFamily: 'system-ui',
      titleFontFamily: 'serif',
      quoteFontFamily: 'serif',
      metaFontFamily: 'mono',
    },
    colors: {
      background: '#e9e5dd',
      surface: '#fbf8f0',
      text: '#292722',
      mutedText: '#746f65',
      line: 'rgba(48, 44, 36, 0.2)',
      quote: '#4d4941',
      soft: '#eee8dc',
      accent: '#b84646',
      paperEdge: '#d7d0c3',
    },
    layout: {
      avatarMode: 'passport-pair',
      timelineMode: 'archive-index',
      nodeAlign: 'right',
      cardRadius: 0,
      cardPadding: 0,
      nodeGap: 0,
      showCards: false,
      archiveSpineWidth: 236,
      numberColumnWidth: 176,
      timelineInset: 20,
      tabCount: 3,
    },
    cardStyle: {
      type: 'soft-card',
      border: true,
      shadow: 'none',
      opacity: 1,
    },
    decorativeStyle: {
      type: 'paper-archive',
      axisMarker: 'floor-index',
      titleIcon: 'none',
      texture: 'subtle-paper',
    },
    exposedControls: {
      themeColor: true,
      width: true,
      fontScale: true,
      avatars: true,
      visibility: true,
    },
  },
  'story-magazine': {
    id: 'story-magazine',
    name: 'Story Magazine',
    description: '以杂志专题、非对称人物照片与编辑目录组织剧情节点。',
    status: 'available',
    renderer: 'story-magazine',
    typography: {
      fontFamily: 'system-ui',
      titleFontFamily: 'serif',
      quoteFontFamily: 'serif',
      metaFontFamily: 'mono',
    },
    colors: {
      background: '#dededb',
      surface: '#fbfbf9',
      text: '#202020',
      mutedText: '#696969',
      line: 'rgba(28, 28, 28, 0.25)',
      quote: '#3f3f3f',
      soft: '#e7e7e4',
      accent: '#b84646',
      grayPanel: '#e3e3e0',
      ink: '#151515',
    },
    layout: {
      avatarMode: 'diagonal-editorial',
      timelineMode: 'magazine-index',
      nodeAlign: 'right',
      cardRadius: 0,
      cardPadding: 0,
      nodeGap: 0,
      showCards: false,
      heroHeight: 356,
      storyNumberWidth: 142,
      featureNumberWidth: 184,
    },
    cardStyle: {
      type: 'editorial-row',
      border: false,
      shadow: 'none',
      opacity: 1,
    },
    decorativeStyle: {
      type: 'editorial-grid',
      axisMarker: 'story-number',
      titleIcon: 'none',
      texture: 'none',
    },
    exposedControls: {
      themeColor: true,
      width: true,
      fontScale: true,
      avatars: true,
      visibility: true,
      collectionLabel: true,
    },
  },
  'profile-blog': {
    id: 'profile-blog',
    name: 'Profile Blog',
    description: '浏览器主页与编号博客列表结合的剧情档案。',
    status: 'available',
    renderer: 'profile-blog',
    typography: {
      fontFamily: 'system-ui',
      titleFontFamily: 'system-ui',
      quoteFontFamily: 'system-ui',
      metaFontFamily: 'mono',
    },
    colors: {
      background: '#e8e8e6',
      surface: '#fdfdfb',
      text: '#252525',
      mutedText: '#767676',
      line: 'rgba(36, 36, 36, 0.16)',
      quote: '#4b4b4b',
      soft: '#efefec',
      accent: '#b84646',
      card: '#f3f3f1',
      browserBar: '#ececea',
    },
    layout: {
      avatarMode: 'banner-overlap',
      timelineMode: 'numbered-list',
      nodeAlign: 'right',
      cardRadius: 14,
      cardPadding: 28,
      nodeGap: 16,
      showCards: true,
      browserFrame: true,
      bannerHeight: 230,
      numberColumnWidth: 154,
    },
    cardStyle: {
      type: 'list-card',
      border: true,
      shadow: 'none',
      opacity: 1,
    },
    decorativeStyle: {
      type: 'browser-profile',
      axisMarker: 'floor-number',
      titleIcon: 'none',
      texture: 'none',
    },
    exposedControls: {
      themeColor: true,
      width: true,
      fontScale: true,
      avatars: true,
      visibility: true,
      bannerImage: true,
    },
  },
});

const state = {
  importedData: null,
  folder: null,
  timelineItems: [],
  selectedTemplateId: 'default',
  baseConfig: {
    ...BASE_DEFAULTS,
    avatars: { ...BASE_DEFAULTS.avatars },
    visibility: { ...BASE_DEFAULTS.visibility },
  },
  touched: {
    title: false,
    subtitle: false,
  },
  templateAssets: {
    'profile-blog': {
      banner: null,
    },
  },
  templateSettings: {
    'story-magazine': {
      collectionLabel: '',
    },
  },
};

const els = {
  fileInput: document.querySelector('#fileInput'),
  dropZone: document.querySelector('#dropZone'),
  status: document.querySelector('#status'),
  posterTitle: document.querySelector('#posterTitle'),
  posterSubtitle: document.querySelector('#posterSubtitle'),
  templateSelect: document.querySelector('#templateSelect'),
  posterWidth: document.querySelector('#posterWidth'),
  accentColor: document.querySelector('#accentColor'),
  fontScale: document.querySelector('#fontScale'),
  fontScaleValue: document.querySelector('#fontScaleValue'),
  leftAvatar: document.querySelector('#leftAvatar'),
  rightAvatar: document.querySelector('#rightAvatar'),
  showFloor: document.querySelector('#showFloor'),
  showChat: document.querySelector('#showChat'),
  showCharacter: document.querySelector('#showCharacter'),
  showNote: document.querySelector('#showNote'),
  storyMagazineOptions: document.querySelector('#storyMagazineOptions'),
  magazineCollectionLabel: document.querySelector('#magazineCollectionLabel'),
  profileBlogOptions: document.querySelector('#profileBlogOptions'),
  bannerImage: document.querySelector('#bannerImage'),
  clearBanner: document.querySelector('#clearBanner'),
  renderButton: document.querySelector('#renderButton'),
  downloadButton: document.querySelector('#downloadButton'),
  canvas: document.querySelector('#posterCanvas'),
  previewTitle: document.querySelector('#previewTitle'),
  nodeCount: document.querySelector('#nodeCount'),
};

const ctx = els.canvas.getContext('2d');

function escapeFileName(text) {
  return String(text || 'dog-diary-poster')
    .replace(/[\\/:*?"<>|]+/g, '_')
    .replace(/\s+/g, '_')
    .slice(0, 60) || 'dog-diary-poster';
}

function setStatus(message, type = '') {
  els.status.textContent = message;
  els.status.dataset.type = type;
}

function isDogDiaryExport(data) {
  const script = String(data?.metadata?.script || '');
  return script.includes('Story Archive') || script.includes('狗狗日记');
}

function getFolder(data) {
  if (!Array.isArray(data?.folders) || !data.folders.length) return null;
  return data.folders.find(folder => folder?.metadata?.exportedFromFolder) || data.folders[0];
}

function normalizeImportedData(data) {
  if (!data || typeof data !== 'object') throw new Error('JSON 内容为空。');
  if (!isDogDiaryExport(data)) throw new Error('这不是狗狗日记的导出文件。');
  if (data?.metadata?.exportType !== 'folder') {
    throw new Error('请导入狗狗日记“导出此收藏夹”的 JSON，而不是全量备份。');
  }

  const folder = getFolder(data);
  if (!folder?.metadata?.exportedFromFolder || !Array.isArray(folder.itemIds)) {
    throw new Error('没有找到收藏夹数据。请导入“导出此收藏夹”的 JSON。');
  }

  const itemsMap = data.items && typeof data.items === 'object' ? data.items : {};
  const timelineItems = folder.itemIds
    .map(id => itemsMap[id])
    .filter(item => item?.timeline?.enabled)
    .sort((a, b) => (a.messageIndex ?? 0) - (b.messageIndex ?? 0));

  return { folder, timelineItems };
}

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve(String(reader.result || '')));
    reader.addEventListener('error', () => reject(new Error('文件读取失败。')));
    reader.readAsText(file);
  });
}

function readFileAsImage(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve(null);
      return;
    }
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      const image = new Image();
      image.addEventListener('load', () => resolve(image));
      image.addEventListener('error', () => reject(new Error('图片读取失败。')));
      image.src = String(reader.result || '');
    });
    reader.addEventListener('error', () => reject(new Error('图片读取失败。')));
    reader.readAsDataURL(file);
  });
}

async function handleJsonFile(file) {
  try {
    const text = await readFileAsText(file);
    const importedData = JSON.parse(text);
    const { folder, timelineItems } = normalizeImportedData(importedData);
    state.importedData = importedData;
    state.folder = folder;
    state.timelineItems = timelineItems;

    if (!state.touched.title) {
      state.baseConfig.title = folder.name || BASE_DEFAULTS.title;
      els.posterTitle.value = state.baseConfig.title;
    }
    if (!state.touched.subtitle) {
      state.baseConfig.subtitle = `${timelineItems.length} 个时间线节点`;
      els.posterSubtitle.value = state.baseConfig.subtitle;
    }

    setStatus(`已导入「${folder.name || '未命名收藏夹'}」 · ${timelineItems.length} 个时间线节点`);
  } catch (error) {
    state.importedData = null;
    state.folder = null;
    state.timelineItems = [];
    setStatus(error.message || '导入失败。', 'error');
  }
  renderPoster();
}

function hexToRgb(hex) {
  const clean = String(hex || '#b84646').replace('#', '');
  const value = Number.parseInt(clean.length === 3
    ? clean.split('').map(char => char + char).join('')
    : clean, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
}

function rgba(hex, alpha) {
  const rgb = hexToRgb(hex);
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}

function syncBaseConfigFromControls() {
  state.selectedTemplateId = TEMPLATE_REGISTRY[els.templateSelect.value]
    ? els.templateSelect.value
    : 'default';
  state.baseConfig.title = els.posterTitle.value.trim() || BASE_DEFAULTS.title;
  state.baseConfig.subtitle = els.posterSubtitle.value.trim();
  state.baseConfig.width = Number(els.posterWidth.value || BASE_DEFAULTS.width);
  state.baseConfig.fontScale = Number(els.fontScale.value || 100) / 100;
  state.baseConfig.themeColor = els.accentColor.value || BASE_DEFAULTS.themeColor;
  state.baseConfig.visibility = {
    floor: els.showFloor.checked,
    chatName: els.showChat.checked,
    characterName: els.showCharacter.checked,
    note: els.showNote.checked,
  };
  state.templateSettings['story-magazine'].collectionLabel = els.magazineCollectionLabel.value.trim();
  els.fontScaleValue.value = `${Math.round(state.baseConfig.fontScale * 100)}%`;
}

function mergeTemplateWithBase(template, baseConfig) {
  return {
    ...baseConfig,
    templateId: template.id,
    renderer: template.renderer || 'default',
    assets: { ...(state.templateAssets[template.id] || {}) },
    typography: {
      ...template.typography,
      fontScale: baseConfig.fontScale,
    },
    colors: {
      ...template.colors,
      accent: baseConfig.themeColor || template.colors.accent,
    },
    layout: { ...template.layout },
    cardStyle: { ...template.cardStyle },
    decorativeStyle: { ...template.decorativeStyle },
    exposedControls: { ...template.exposedControls },
  };
}

function getRenderConfig() {
  syncBaseConfigFromControls();
  const template = TEMPLATE_REGISTRY[state.selectedTemplateId] || TEMPLATE_REGISTRY.default;
  return mergeTemplateWithBase(template, state.baseConfig);
}

function fontCss(fontKey) {
  return (FONT_REGISTRY[fontKey] || FONT_REGISTRY['system-ui']).css;
}

function setFont(size, weight = 400, fontKey = 'system-ui') {
  ctx.font = `${weight} ${size}px ${fontCss(fontKey)}`;
}

function textOf(item, config) {
  if (!config.visibility.note) return '';
  return String(item?.note || item?.contentPreview || item?.content || '')
    .replace(/\s+/g, ' ')
    .trim();
}

function timelineTitle(item) {
  return String(item?.timeline?.title || '未命名节点').trim();
}

function sourceLine(item, config) {
  const parts = [];
  if (config.visibility.floor) parts.push(`L${item.messageIndex ?? '?'}`);
  if (config.visibility.characterName && item.characterName) parts.push(item.characterName);
  if (config.visibility.chatName && item.chatName) parts.push(item.chatName);
  return parts.join(' · ');
}

function wrapText(text, maxWidth, fontSize, weight = 400, maxLines = 2, fontKey = 'system-ui') {
  setFont(fontSize, weight, fontKey);
  const chars = Array.from(String(text || ''));
  const lines = [];
  let line = '';
  for (const char of chars) {
    const test = line + char;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = char;
      if (lines.length >= maxLines) break;
    } else {
      line = test;
    }
  }
  if (lines.length < maxLines && line) lines.push(line);
  if (lines.length > maxLines) lines.length = maxLines;
  if (chars.length && lines.join('').length < chars.length && lines.length) {
    lines[lines.length - 1] = `${lines[lines.length - 1].replace(/.{1,2}$/, '')}…`;
  }
  return lines;
}

function quotedLine(lines, index) {
  const line = lines[index] || '';
  if (lines.length === 1) return `「${line}」`;
  if (index === 0) return `「${line}`;
  if (index === lines.length - 1) return `${line}」`;
  return line;
}

function calculateLayout(config) {
  const width = config.width;
  const scale = config.typography.fontScale;
  const margin = Math.round(width * 0.075);
  const contentWidth = width - margin * 2;
  const hasAvatar = config.avatars.left || config.avatars.right;
  const headerHeight = hasAvatar ? 310 : 210;
  const nodeGap = config.layout.nodeGap * scale;
  const nodes = state.timelineItems.map(item => {
    const titleLines = wrapText(
      timelineTitle(item),
      contentWidth - 110,
      31 * scale,
      800,
      2,
      config.typography.titleFontFamily,
    );
    const quoteLines = wrapText(
      textOf(item, config),
      contentWidth - 150,
      25 * scale,
      400,
      2,
      config.typography.quoteFontFamily,
    );
    const metaLines = wrapText(
      sourceLine(item, config),
      contentWidth - 110,
      22 * scale,
      400,
      1,
      config.typography.fontFamily,
    );
    const height = 38
      + titleLines.length * 38 * scale
      + metaLines.length * 30 * scale
      + quoteLines.length * 33 * scale
      + 22;
    return { item, titleLines, quoteLines, metaLines, height };
  });
  const timelineHeight = nodes.reduce((sum, node) => sum + node.height + nodeGap, 0);
  return {
    width,
    margin,
    contentWidth,
    headerHeight,
    nodeGap,
    nodes,
    height: Math.max(960, Math.ceil(headerHeight + timelineHeight + 120)),
  };
}

function roundRectPath(x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function fillRoundRect(x, y, width, height, radius) {
  roundRectPath(x, y, width, height, radius);
  ctx.fill();
}

function strokeRoundRect(x, y, width, height, radius) {
  roundRectPath(x, y, width, height, radius);
  ctx.stroke();
}

function drawCircleImage(image, x, y, size, fallbackText, config) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
  ctx.clip();
  if (image) {
    const ratio = Math.max(size / image.width, size / image.height);
    const drawWidth = image.width * ratio;
    const drawHeight = image.height * ratio;
    ctx.drawImage(image, x + (size - drawWidth) / 2, y + (size - drawHeight) / 2, drawWidth, drawHeight);
  } else {
    ctx.fillStyle = config.colors.soft;
    ctx.fillRect(x, y, size, size);
    ctx.fillStyle = config.colors.mutedText;
    setFont(size * 0.28, 700, config.typography.fontFamily);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(fallbackText, x + size / 2, y + size / 2);
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.86)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size / 2, size / 2 - 2, 0, Math.PI * 2);
  ctx.stroke();
}

function drawHeader(config, layout) {
  const { width, margin } = layout;
  ctx.fillStyle = config.colors.text;
  setFont(52 * config.typography.fontScale, 800, config.typography.titleFontFamily);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(config.title, margin, 92);

  ctx.fillStyle = config.colors.mutedText;
  setFont(24 * config.typography.fontScale, 500, config.typography.fontFamily);
  ctx.fillText(config.subtitle || state.folder?.name || 'Timeline Archive', margin, 132);

  ctx.textAlign = 'right';
  ctx.fillText(new Date().toLocaleDateString(), width - margin, 132);

  if (config.avatars.left || config.avatars.right) {
    const avatarSize = 132;
    const y = 166;
    drawCircleImage(config.avatars.left, margin, y, avatarSize, 'USER', config);
    drawCircleImage(config.avatars.right, width - margin - avatarSize, y, avatarSize, 'CHAR', config);

    ctx.strokeStyle = rgba(config.colors.accent, 0.36);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(margin + avatarSize + 20, y + avatarSize / 2);
    ctx.bezierCurveTo(
      width * 0.38,
      y + 122,
      width * 0.62,
      y + 12,
      width - margin - avatarSize - 20,
      y + avatarSize / 2,
    );
    ctx.stroke();
  }
}

function drawTimeline(config, layout) {
  const axisX = layout.margin + 26;
  let y = layout.headerHeight;
  const lastY = layout.height - 92;

  ctx.strokeStyle = config.colors.line;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(axisX, y - 18);
  ctx.lineTo(axisX, lastY);
  ctx.stroke();

  for (const node of layout.nodes) {
    const cardX = axisX + 46;
    const cardY = y - 14;
    const cardWidth = layout.width - cardX - layout.margin;
    const cardHeight = node.height;

    if (config.layout.showCards) {
      ctx.globalAlpha = config.cardStyle.opacity;
      ctx.fillStyle = config.colors.surface;
      fillRoundRect(cardX, cardY, cardWidth, cardHeight, config.layout.cardRadius);
      if (config.cardStyle.border) {
        ctx.strokeStyle = config.colors.line;
        ctx.lineWidth = 1.5;
        strokeRoundRect(cardX, cardY, cardWidth, cardHeight, config.layout.cardRadius);
      }
      ctx.globalAlpha = 1;
    }

    ctx.fillStyle = config.colors.accent;
    ctx.beginPath();
    ctx.arc(axisX, y + 12, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = config.colors.surface;
    ctx.beginPath();
    ctx.arc(axisX, y + 12, 4, 0, Math.PI * 2);
    ctx.fill();

    let textY = cardY + 42;
    ctx.fillStyle = config.colors.text;
    setFont(31 * config.typography.fontScale, 800, config.typography.titleFontFamily);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    for (const line of node.titleLines) {
      ctx.fillText(line, cardX + config.layout.cardPadding, textY);
      textY += 38 * config.typography.fontScale;
    }

    ctx.fillStyle = config.colors.mutedText;
    setFont(22 * config.typography.fontScale, 500, config.typography.fontFamily);
    for (const line of node.metaLines) {
      ctx.fillText(line, cardX + config.layout.cardPadding, textY + 2);
      textY += 30 * config.typography.fontScale;
    }

    if (node.quoteLines.length) {
      ctx.strokeStyle = rgba(config.colors.accent, 0.26);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cardX + 34, textY + 10);
      ctx.lineTo(cardX + 34, textY + 10 + node.quoteLines.length * 30 * config.typography.fontScale);
      ctx.stroke();

      ctx.fillStyle = config.colors.quote;
      setFont(25 * config.typography.fontScale, 400, config.typography.quoteFontFamily);
      node.quoteLines.forEach((line, index) => {
        ctx.fillText(quotedLine(node.quoteLines, index), cardX + 54, textY + 34);
        textY += 33 * config.typography.fontScale;
      });
    }

    y += node.height + layout.nodeGap;
  }
}

function getFloorRange(items = state.timelineItems) {
  const floors = items
    .map(item => Number(item.messageIndex))
    .filter(Number.isFinite);
  if (!floors.length) return 'NO FLOOR';
  return `L${Math.min(...floors)} - L${Math.max(...floors)}`;
}

function calculateArchiveFolderLayout(config) {
  const width = config.width;
  const unit = width / 1080;
  const fontScale = config.typography.fontScale;
  const pageX = 54 * unit;
  const pageY = 34 * unit;
  const pageWidth = width - pageX - 76 * unit;
  const innerX = pageX + 40 * unit;
  const innerWidth = pageWidth - 80 * unit;
  const archiveSpineWidth = config.layout.archiveSpineWidth * unit;
  const numberColumnWidth = config.layout.numberColumnWidth * unit;
  const timelineInset = config.layout.timelineInset * unit;
  const headerY = pageY + 78 * unit;
  const archiveHeaderHeight = 340 * unit;
  const indexHeadingY = headerY + archiveHeaderHeight + 54 * unit;
  const timelineY = indexHeadingY + 54 * unit;
  const nodes = state.timelineItems.map((item, index) => {
    const textWidth = innerWidth - timelineInset - numberColumnWidth - 34 * unit;
    const titleLines = wrapText(
      timelineTitle(item),
      textWidth,
      31 * unit * fontScale,
      700,
      2,
      config.typography.titleFontFamily,
    );
    const metaLines = wrapText(
      sourceLine(item, config),
      textWidth,
      16 * unit * fontScale,
      500,
      1,
      config.typography.metaFontFamily || config.typography.fontFamily,
    );
    const quoteLines = wrapText(
      textOf(item, config),
      textWidth - 6 * unit,
      21 * unit * fontScale,
      400,
      3,
      config.typography.quoteFontFamily,
    );
    const contentHeight = 25 * unit
      + titleLines.length * 39 * unit * fontScale
      + metaLines.length * 25 * unit * fontScale
      + quoteLines.length * 30 * unit * fontScale
      + 30 * unit;
    return {
      item,
      index,
      titleLines,
      metaLines,
      quoteLines,
      height: Math.max(142 * unit, contentHeight),
    };
  });
  const timelineHeight = nodes.reduce((sum, node) => sum + node.height, 0);
  const footerHeight = 98 * unit;
  const height = Math.max(1080 * unit, Math.ceil(timelineY + timelineHeight + footerHeight + pageY));
  return {
    width,
    height,
    unit,
    pageX,
    pageY,
    pageWidth,
    innerX,
    innerWidth,
    archiveSpineWidth,
    numberColumnWidth,
    timelineInset,
    headerY,
    archiveHeaderHeight,
    indexHeadingY,
    timelineY,
    nodes,
    footerHeight,
  };
}

function drawArchiveTab(x, y, width, height, label, config, unit, alpha) {
  ctx.fillStyle = rgba(config.colors.accent, alpha);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + width - 12 * unit, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + 12 * unit);
  ctx.lineTo(x + width, y + height - 12 * unit);
  ctx.quadraticCurveTo(x + width, y + height, x + width - 12 * unit, y + height);
  ctx.lineTo(x, y + height);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.translate(x + width / 2 + 3 * unit, y + height / 2);
  ctx.rotate(Math.PI / 2);
  ctx.fillStyle = config.colors.mutedText;
  setFont(12 * unit, 650, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 0, 0);
  ctx.restore();
}

function drawArchiveSheet(x, y, width, height, radius, fill, edge, unit, shadowAlpha = 0.08) {
  ctx.save();
  ctx.shadowColor = `rgba(54, 47, 36, ${shadowAlpha})`;
  ctx.shadowBlur = 18 * unit;
  ctx.shadowOffsetY = 7 * unit;
  ctx.fillStyle = fill;
  fillRoundRect(x, y, width, height, radius);
  ctx.restore();
  ctx.strokeStyle = edge;
  ctx.lineWidth = 1 * unit;
  strokeRoundRect(x, y, width, height, radius);
}

function drawArchivePaper(config, layout) {
  const u = layout.unit;
  const pageHeight = layout.height - layout.pageY * 2;
  const radius = 10 * u;
  const backX = layout.pageX + 20 * u;
  const backY = layout.pageY + 15 * u;
  const middleX = layout.pageX + 10 * u;
  const middleY = layout.pageY + 8 * u;
  const backEdge = 'rgba(70, 62, 48, 0.15)';
  const middleEdge = 'rgba(70, 62, 48, 0.12)';

  drawArchiveSheet(
    backX,
    backY,
    layout.pageWidth,
    pageHeight - 6 * u,
    radius,
    '#e5dfd3',
    backEdge,
    u,
    0.09,
  );
  drawArchiveTab(
    backX + layout.pageWidth - 2 * u,
    layout.height - layout.pageY - 210 * u,
    50 * u,
    106 * u,
    'LOG',
    config,
    u,
    0.08,
  );

  drawArchiveSheet(
    middleX,
    middleY,
    layout.pageWidth,
    pageHeight - 4 * u,
    radius,
    '#f0eadf',
    middleEdge,
    u,
    0.075,
  );
  drawArchiveTab(
    middleX + layout.pageWidth - 2 * u,
    layout.indexHeadingY + 18 * u,
    50 * u,
    116 * u,
    'INDEX',
    config,
    u,
    0.19,
  );

  drawArchiveTab(
    layout.pageX + layout.pageWidth - 2 * u,
    layout.headerY + 18 * u,
    50 * u,
    126 * u,
    'FILE 01',
    config,
    u,
    0.12,
  );
  drawArchiveSheet(
    layout.pageX,
    layout.pageY,
    layout.pageWidth,
    pageHeight,
    radius,
    config.colors.surface,
    config.colors.paperEdge || config.colors.line,
    u,
    0.14,
  );

  ctx.save();
  roundRectPath(layout.pageX, layout.pageY, layout.pageWidth, pageHeight, 10 * u);
  ctx.clip();
  ctx.strokeStyle = 'rgba(74, 65, 49, 0.026)';
  ctx.lineWidth = 0.7 * u;
  for (let index = 0; index < 150; index += 1) {
    const x = layout.pageX + ((index * 83) % Math.max(1, Math.floor(layout.pageWidth / u))) * u;
    const y = layout.pageY + ((index * 137) % Math.max(1, Math.floor(pageHeight / u))) * u;
    const length = (12 + (index % 7) * 5) * u;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(Math.min(x + length, layout.pageX + layout.pageWidth), y + ((index % 3) - 1) * 0.5 * u);
    ctx.stroke();
  }
  ctx.restore();

  const metadata = `FROM DOG DIARY  /  ARCHIVE FOLDER  /  ${state.folder?.name || 'UNTITLED ARCHIVE'}`;
  ctx.fillStyle = config.colors.mutedText;
  setFont(11 * u, 550, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const line = wrapText(metadata, layout.innerWidth, 11 * u, 550, 1, config.typography.metaFontFamily || config.typography.fontFamily)[0];
  ctx.fillText(line, layout.innerX, layout.pageY + 34 * u);
  ctx.strokeStyle = config.colors.line;
  ctx.beginPath();
  ctx.moveTo(layout.innerX, layout.pageY + 56 * u);
  ctx.lineTo(layout.innerX + layout.innerWidth, layout.pageY + 56 * u);
  ctx.stroke();
}

function drawArchivePhoto(image, x, y, width, height, label, config, unit) {
  ctx.fillStyle = '#f4f1e9';
  ctx.fillRect(x - 4 * unit, y - 4 * unit, width + 8 * unit, height + 28 * unit);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();
  if (image) {
    const ratio = Math.max(width / image.width, height / image.height);
    const drawWidth = image.width * ratio;
    const drawHeight = image.height * ratio;
    ctx.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
  } else {
    ctx.fillStyle = config.colors.soft;
    ctx.fillRect(x, y, width, height);
    ctx.fillStyle = config.colors.mutedText;
    setFont(18 * unit, 700, config.typography.metaFontFamily || config.typography.fontFamily);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + width / 2, y + height / 2);
  }
  ctx.restore();
  ctx.strokeStyle = config.colors.line;
  ctx.lineWidth = 1 * unit;
  ctx.strokeRect(x, y, width, height);
  ctx.fillStyle = config.colors.mutedText;
  setFont(9 * unit, 600, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(label, x + width / 2, y + height + 18 * unit);
}

function drawArchiveHeader(config, layout) {
  const u = layout.unit;
  const x = layout.innerX;
  const y = layout.headerY;
  const spineWidth = layout.archiveSpineWidth;
  const rightX = x + spineWidth + 42 * u;
  const rightWidth = layout.innerWidth - spineWidth - 42 * u;

  ctx.fillStyle = rgba(config.colors.accent, 0.055);
  ctx.fillRect(x, y, spineWidth, layout.archiveHeaderHeight);
  ctx.strokeStyle = config.colors.line;
  ctx.beginPath();
  ctx.moveTo(x + spineWidth, y);
  ctx.lineTo(x + spineWidth, y + layout.archiveHeaderHeight);
  ctx.stroke();

  ctx.fillStyle = config.colors.mutedText;
  setFont(12 * u, 650, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('STORY ARCHIVE / FILE', x + 22 * u, y + 30 * u);
  ctx.fillStyle = config.colors.text;
  setFont(54 * u, 700, config.typography.titleFontFamily);
  ctx.fillText('001', x + 20 * u, y + 88 * u);
  ctx.fillStyle = rgba(config.colors.accent, 0.72);
  ctx.fillRect(x + 22 * u, y + 106 * u, 54 * u, 4 * u);

  const photoWidth = 84 * u;
  const photoHeight = 116 * u;
  const photoY = y + 148 * u;
  drawArchivePhoto(config.avatars.left, x + 22 * u, photoY, photoWidth, photoHeight, 'USER', config, u);
  drawArchivePhoto(config.avatars.right, x + 126 * u, photoY, photoWidth, photoHeight, 'CHAR', config, u);

  ctx.fillStyle = config.colors.mutedText;
  setFont(11 * u, 650, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.textAlign = 'left';
  ctx.fillText('ARCHIVE TITLE / STORY RECORD', rightX, y + 30 * u);

  const titleLines = wrapText(
    config.title,
    rightWidth,
    43 * u * config.typography.fontScale,
    700,
    2,
    config.typography.titleFontFamily,
  );
  ctx.fillStyle = config.colors.text;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  let titleY = y + 88 * u;
  for (const line of titleLines) {
    ctx.fillText(line, rightX, titleY);
    titleY += 52 * u * config.typography.fontScale;
  }

  const subtitle = config.subtitle || state.folder?.name || 'Timeline Archive';
  ctx.fillStyle = config.colors.mutedText;
  setFont(17 * u * config.typography.fontScale, 500, config.typography.fontFamily);
  const subtitleLines = wrapText(subtitle, rightWidth, 17 * u * config.typography.fontScale, 500, 2, config.typography.fontFamily);
  let subtitleY = Math.max(y + 154 * u, titleY + 4 * u);
  for (const line of subtitleLines) {
    ctx.fillText(line, rightX, subtitleY);
    subtitleY += 24 * u * config.typography.fontScale;
  }

  const summaryY = y + layout.archiveHeaderHeight - 72 * u;
  ctx.strokeStyle = config.colors.line;
  ctx.beginPath();
  ctx.moveTo(rightX, summaryY - 22 * u);
  ctx.lineTo(rightX + rightWidth, summaryY - 22 * u);
  ctx.stroke();
  const summary = [
    { label: 'ARCHIVED', value: new Date().toLocaleDateString() },
    { label: 'MOMENTS', value: String(state.timelineItems.length).padStart(2, '0') },
    { label: 'FLOOR RANGE', value: getFloorRange() },
  ];
  const cellWidth = rightWidth / summary.length;
  summary.forEach((item, index) => {
    const cellX = rightX + index * cellWidth;
    ctx.fillStyle = config.colors.mutedText;
    setFont(10 * u, 600, config.typography.metaFontFamily || config.typography.fontFamily);
    ctx.fillText(item.label, cellX, summaryY);
    ctx.fillStyle = config.colors.text;
    setFont(16 * u * config.typography.fontScale, 650, config.typography.fontFamily);
    ctx.fillText(item.value, cellX, summaryY + 28 * u);
  });
}

function drawArchiveIndexHeading(config, layout) {
  const u = layout.unit;
  const y = layout.indexHeadingY;
  ctx.fillStyle = config.colors.text;
  setFont(20 * u, 700, config.typography.titleFontFamily);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('INDEX', layout.innerX, y);
  ctx.fillStyle = config.colors.mutedText;
  setFont(11 * u, 600, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.fillText('STORY RECORDS / CHRONOLOGICAL ORDER', layout.innerX + 88 * u, y - 1 * u);
  ctx.textAlign = 'right';
  ctx.fillText(`${String(state.timelineItems.length).padStart(2, '0')} ENTRIES`, layout.innerX + layout.innerWidth, y - 1 * u);
  ctx.strokeStyle = config.colors.line;
  ctx.beginPath();
  ctx.moveTo(layout.innerX, y + 16 * u);
  ctx.lineTo(layout.innerX + layout.innerWidth, y + 16 * u);
  ctx.stroke();
}

function drawArchiveTimeline(config, layout) {
  const u = layout.unit;
  let y = layout.timelineY;
  const numberX = layout.innerX + layout.timelineInset;
  const contentX = numberX + layout.numberColumnWidth;
  const contentWidth = layout.innerX + layout.innerWidth - contentX;

  layout.nodes.forEach((node, index) => {
    const rawFloor = String(node.item.messageIndex ?? '?');
    const floorLabel = config.visibility.floor
      ? `L.${rawFloor.padStart(Math.min(3, rawFloor.length + 2), '0')}`
      : String(index + 1).padStart(2, '0');
    ctx.fillStyle = rgba(config.colors.accent, 0.78);
    const floorSize = floorLabel.length > 5 ? 34 : 42;
    setFont(floorSize * u * config.typography.fontScale, 700, config.typography.titleFontFamily);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(floorLabel, numberX, y + 48 * u);
    ctx.fillStyle = config.colors.mutedText;
    setFont(10 * u, 650, config.typography.metaFontFamily || config.typography.fontFamily);
    ctx.fillText(config.visibility.floor ? 'FLOOR' : 'ENTRY', numberX + 2 * u, y + 70 * u);
    ctx.strokeStyle = rgba(config.colors.accent, 0.22);
    ctx.beginPath();
    ctx.moveTo(numberX + 18 * u, y + 86 * u);
    ctx.lineTo(numberX + 18 * u, y + node.height - 20 * u);
    ctx.stroke();

    let textY = y + 38 * u;
    ctx.fillStyle = config.colors.text;
    setFont(31 * u * config.typography.fontScale, 700, config.typography.titleFontFamily);
    ctx.textAlign = 'left';
    for (const line of node.titleLines) {
      ctx.fillText(line, contentX, textY);
      textY += 39 * u * config.typography.fontScale;
    }

    ctx.fillStyle = config.colors.mutedText;
    setFont(16 * u * config.typography.fontScale, 500, config.typography.metaFontFamily || config.typography.fontFamily);
    for (const line of node.metaLines) {
      ctx.fillText(line, contentX, textY + 1 * u);
      textY += 25 * u * config.typography.fontScale;
    }

    if (node.quoteLines.length) {
      ctx.fillStyle = config.colors.quote;
      setFont(21 * u * config.typography.fontScale, 400, config.typography.quoteFontFamily);
      node.quoteLines.forEach((line, quoteIndex) => {
        ctx.fillText(quotedLine(node.quoteLines, quoteIndex), contentX, textY + 27 * u);
        textY += 30 * u * config.typography.fontScale;
      });
    }

    ctx.strokeStyle = config.colors.line;
    ctx.beginPath();
    ctx.moveTo(contentX, y + node.height - 1 * u);
    ctx.lineTo(contentX + contentWidth, y + node.height - 1 * u);
    ctx.stroke();
    y += node.height;
  });
}

function drawArchiveEmpty(config, layout) {
  const u = layout.unit;
  const y = layout.timelineY + 80 * u;
  ctx.fillStyle = config.colors.mutedText;
  setFont(25 * u * config.typography.fontScale, 650, config.typography.titleFontFamily);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('NO STORY RECORDS', layout.innerX + layout.innerWidth / 2, y);
  setFont(14 * u, 500, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.fillText('IMPORT A DOG DIARY FOLDER JSON TO OPEN THIS FILE', layout.innerX + layout.innerWidth / 2, y + 34 * u);
}

function drawArchiveFooter(config, layout) {
  const u = layout.unit;
  const y = layout.height - layout.pageY - 34 * u;
  ctx.fillStyle = config.colors.mutedText;
  setFont(10 * u, 550, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('DOG DIARY STUDIO / ARCHIVE FOLDER', layout.innerX, y);
  ctx.textAlign = 'right';
  ctx.fillText(`FILE CLOSED / ${String(state.timelineItems.length).padStart(2, '0')} RECORDS`, layout.innerX + layout.innerWidth, y);
}

function magazineSourceLine(item, config) {
  const parts = [];
  if (config.visibility.characterName && item.characterName) parts.push(item.characterName);
  if (config.visibility.chatName && item.chatName) parts.push(item.chatName);
  return parts.join(' / ');
}

function calculateStoryMagazineLayout(config) {
  const width = config.width;
  const unit = width / 1080;
  const fontScale = config.typography.fontScale;
  const pageX = 42 * unit;
  const pageY = 32 * unit;
  const pageWidth = width - pageX * 2;
  const innerX = pageX + 38 * unit;
  const innerWidth = pageWidth - 76 * unit;
  const mastheadY = pageY + 34 * unit;
  const mastheadHeight = 92 * unit;
  const heroY = mastheadY + mastheadHeight;
  const heroHeight = config.layout.heroHeight * unit;
  const summaryY = heroY + heroHeight + 22 * unit;
  const summaryHeight = 70 * unit;
  const contentsY = summaryY + summaryHeight + 56 * unit;
  const timelineY = contentsY + 38 * unit;
  const storyNumberWidth = config.layout.storyNumberWidth * unit;
  const featureNumberWidth = config.layout.featureNumberWidth * unit;
  const nodes = state.timelineItems.map((item, index) => {
    const feature = index === 0;
    const numberWidth = feature ? featureNumberWidth : storyNumberWidth;
    const textWidth = innerWidth - numberWidth - 34 * unit;
    const titleSize = feature ? 38 : 29;
    const titleLines = wrapText(
      timelineTitle(item),
      textWidth,
      titleSize * unit * fontScale,
      700,
      2,
      config.typography.titleFontFamily,
    );
    const metaLines = wrapText(
      magazineSourceLine(item, config),
      textWidth,
      15 * unit * fontScale,
      500,
      1,
      config.typography.metaFontFamily || config.typography.fontFamily,
    );
    const quoteLines = wrapText(
      textOf(item, config),
      textWidth - 8 * unit,
      21 * unit * fontScale,
      400,
      3,
      config.typography.quoteFontFamily,
    );
    const contentHeight = 34 * unit
      + titleLines.length * (feature ? 46 : 36) * unit * fontScale
      + metaLines.length * 24 * unit * fontScale
      + quoteLines.length * 30 * unit * fontScale
      + 28 * unit;
    return {
      item,
      index,
      feature,
      numberWidth,
      titleLines,
      metaLines,
      quoteLines,
      height: Math.max((feature ? 214 : 154) * unit, contentHeight),
    };
  });
  const timelineHeight = nodes.reduce((sum, node) => sum + node.height, 0);
  const footerHeight = 92 * unit;
  const height = Math.max(1120 * unit, Math.ceil(timelineY + timelineHeight + footerHeight + pageY));
  return {
    width,
    height,
    unit,
    pageX,
    pageY,
    pageWidth,
    innerX,
    innerWidth,
    mastheadY,
    mastheadHeight,
    heroY,
    heroHeight,
    summaryY,
    summaryHeight,
    contentsY,
    timelineY,
    storyNumberWidth,
    featureNumberWidth,
    nodes,
  };
}

function drawMagazinePhoto(image, x, y, width, height, fallbackText, config, unit) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();
  if (image) {
    const ratio = Math.max(width / image.width, height / image.height);
    const drawWidth = image.width * ratio;
    const drawHeight = image.height * ratio;
    ctx.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
  } else {
    ctx.fillStyle = '#d4d4d1';
    ctx.fillRect(x, y, width, height);
    ctx.fillStyle = config.colors.mutedText;
    setFont(22 * unit, 700, config.typography.metaFontFamily || config.typography.fontFamily);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(fallbackText, x + width / 2, y + height / 2);
  }
  ctx.restore();
  ctx.strokeStyle = config.colors.ink;
  ctx.lineWidth = 1.4 * unit;
  ctx.strokeRect(x, y, width, height);
}

function drawStoryMagazinePage(config, layout) {
  const u = layout.unit;
  const pageHeight = layout.height - layout.pageY * 2;
  ctx.save();
  ctx.shadowColor = 'rgba(20, 20, 20, 0.16)';
  ctx.shadowBlur = 26 * u;
  ctx.shadowOffsetY = 9 * u;
  ctx.fillStyle = config.colors.surface;
  ctx.fillRect(layout.pageX, layout.pageY, layout.pageWidth, pageHeight);
  ctx.restore();
  ctx.strokeStyle = 'rgba(24, 24, 24, 0.28)';
  ctx.lineWidth = 1.5 * u;
  ctx.strokeRect(layout.pageX, layout.pageY, layout.pageWidth, pageHeight);
}

function drawStoryMagazineMasthead(config, layout) {
  const u = layout.unit;
  const y = layout.mastheadY;
  ctx.fillStyle = config.colors.mutedText;
  setFont(11 * u, 650, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('DOG DIARY / STORY ARCHIVE', layout.innerX, y + 10 * u);
  ctx.textAlign = 'right';
  ctx.fillText(`ISSUE 001 / ${new Date().toLocaleDateString()}`, layout.innerX + layout.innerWidth, y + 10 * u);

  ctx.strokeStyle = config.colors.ink;
  ctx.lineWidth = 2.4 * u;
  ctx.beginPath();
  ctx.moveTo(layout.innerX, y + 25 * u);
  ctx.lineTo(layout.innerX + layout.innerWidth, y + 25 * u);
  ctx.stroke();

  ctx.fillStyle = config.colors.ink;
  setFont(42 * u, 700, config.typography.titleFontFamily);
  ctx.textAlign = 'left';
  ctx.fillText('DOG DIARY MAGAZINE', layout.innerX, y + 72 * u);
  ctx.fillStyle = rgba(config.colors.accent, 0.88);
  ctx.fillRect(layout.innerX + layout.innerWidth - 128 * u, y + 48 * u, 128 * u, 25 * u);
  ctx.fillStyle = config.colors.surface;
  setFont(10 * u, 700, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.textAlign = 'center';
  ctx.fillText('SPECIAL EDITION', layout.innerX + layout.innerWidth - 64 * u, y + 65 * u);

  ctx.strokeStyle = config.colors.line;
  ctx.lineWidth = 1 * u;
  ctx.beginPath();
  ctx.moveTo(layout.innerX, y + 88 * u);
  ctx.lineTo(layout.innerX + layout.innerWidth, y + 88 * u);
  ctx.stroke();
}

function drawStoryMagazineHero(config, layout) {
  const u = layout.unit;
  const x = layout.innerX;
  const y = layout.heroY;
  const leftWidth = 344 * u;
  const rightX = x + leftWidth;
  const rightWidth = layout.innerWidth - leftWidth;
  ctx.fillStyle = config.colors.grayPanel;
  ctx.fillRect(x, y, leftWidth, layout.heroHeight);

  const charPhotoX = x + 30 * u;
  const charPhotoY = y + 26 * u;
  const charPhotoWidth = 238 * u;
  const charPhotoHeight = 226 * u;
  drawMagazinePhoto(config.avatars.right, charPhotoX, charPhotoY, charPhotoWidth, charPhotoHeight, 'CHAR', config, u);
  ctx.fillStyle = config.colors.ink;
  setFont(18 * u, 750, config.typography.fontFamily);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const characterName = state.timelineItems.find(item => item.characterName)?.characterName || 'CHARACTER';
  ctx.fillText(characterName, charPhotoX, charPhotoY + charPhotoHeight + 30 * u);
  ctx.fillStyle = config.colors.mutedText;
  setFont(10 * u, 600, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.fillText('FEATURED SUBJECT / 01', charPhotoX, charPhotoY + charPhotoHeight + 50 * u);

  const titleX = rightX + 40 * u;
  const userPhotoWidth = 148 * u;
  const userPhotoHeight = 176 * u;
  const userPhotoX = x + layout.innerWidth - userPhotoWidth;
  const userPhotoY = y + layout.heroHeight - userPhotoHeight;
  const titleWidth = rightWidth - 74 * u;
  ctx.fillStyle = config.colors.mutedText;
  setFont(11 * u, 650, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.fillText('COVER STORY / TIMELINE ARCHIVE', titleX, y + 38 * u);
  const titleLines = wrapText(
    config.title,
    titleWidth,
    48 * u * config.typography.fontScale,
    700,
    2,
    config.typography.titleFontFamily,
  );
  ctx.fillStyle = config.colors.ink;
  let titleY = y + 96 * u;
  for (const line of titleLines) {
    ctx.fillText(line, titleX, titleY);
    titleY += 58 * u * config.typography.fontScale;
  }
  const subtitle = config.subtitle || state.folder?.name || 'Timeline Archive';
  ctx.fillStyle = config.colors.mutedText;
  setFont(18 * u * config.typography.fontScale, 500, config.typography.fontFamily);
  const subtitleLines = wrapText(subtitle, titleWidth - 20 * u, 18 * u * config.typography.fontScale, 500, 2, config.typography.fontFamily);
  let subtitleY = Math.max(y + 174 * u, titleY + 4 * u);
  for (const line of subtitleLines) {
    ctx.fillText(line, titleX, subtitleY);
    subtitleY += 25 * u * config.typography.fontScale;
  }

  ctx.strokeStyle = rgba(config.colors.accent, 0.82);
  ctx.lineWidth = 5 * u;
  ctx.beginPath();
  ctx.moveTo(titleX, y + layout.heroHeight - 66 * u);
  ctx.lineTo(userPhotoX - 24 * u, y + layout.heroHeight - 66 * u);
  ctx.stroke();
  drawMagazinePhoto(config.avatars.left, userPhotoX, userPhotoY, userPhotoWidth, userPhotoHeight, 'USER', config, u);
  ctx.fillStyle = config.colors.surface;
  ctx.fillRect(userPhotoX, userPhotoY + userPhotoHeight - 28 * u, userPhotoWidth, 28 * u);
  ctx.fillStyle = config.colors.ink;
  setFont(10 * u, 650, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.textAlign = 'center';
  ctx.fillText('SECOND SUBJECT / USER', userPhotoX + userPhotoWidth / 2, userPhotoY + userPhotoHeight - 10 * u);
}

function drawStoryMagazineSummary(config, layout) {
  const u = layout.unit;
  const y = layout.summaryY;
  const collectionLabel = state.templateSettings['story-magazine'].collectionLabel
    || state.folder?.name
    || 'UNTITLED';
  const cells = [
    { label: 'STORIES', value: String(state.timelineItems.length).padStart(2, '0') },
    { label: 'FLOOR RANGE', value: getFloorRange() },
    { label: 'ARCHIVED', value: new Date().toLocaleDateString() },
    { label: 'COLLECTION', value: collectionLabel },
  ];
  const cellWidth = layout.innerWidth / cells.length;
  ctx.fillStyle = config.colors.ink;
  ctx.fillRect(layout.innerX, y, layout.innerWidth, layout.summaryHeight);
  cells.forEach((cell, index) => {
    const x = layout.innerX + index * cellWidth;
    if (index) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.beginPath();
      ctx.moveTo(x, y + 14 * u);
      ctx.lineTo(x, y + layout.summaryHeight - 14 * u);
      ctx.stroke();
    }
    ctx.fillStyle = '#f5f5f2';
    setFont(16 * u * config.typography.fontScale, 700, config.typography.fontFamily);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    const value = wrapText(cell.value, cellWidth - 24 * u, 16 * u * config.typography.fontScale, 700, 1, config.typography.fontFamily)[0];
    ctx.fillText(value, x + cellWidth / 2, y + 32 * u);
    ctx.fillStyle = '#a9a9a5';
    setFont(9 * u, 650, config.typography.metaFontFamily || config.typography.fontFamily);
    ctx.fillText(cell.label, x + cellWidth / 2, y + 52 * u);
  });
}

function drawStoryMagazineContents(config, layout) {
  const u = layout.unit;
  const y = layout.contentsY;
  ctx.fillStyle = config.colors.ink;
  setFont(24 * u, 700, config.typography.titleFontFamily);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('CONTENTS', layout.innerX, y);
  ctx.fillStyle = config.colors.mutedText;
  setFont(10 * u, 650, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.fillText('TIMELINE / SELECTED STORY RECORDS', layout.innerX + 132 * u, y - 2 * u);
  ctx.textAlign = 'right';
  ctx.fillText(`${String(state.timelineItems.length).padStart(2, '0')} STORIES`, layout.innerX + layout.innerWidth, y - 2 * u);
  ctx.strokeStyle = config.colors.ink;
  ctx.lineWidth = 1.4 * u;
  ctx.beginPath();
  ctx.moveTo(layout.innerX, y + 14 * u);
  ctx.lineTo(layout.innerX + layout.innerWidth, y + 14 * u);
  ctx.stroke();
}

function drawStoryMagazineTimeline(config, layout) {
  const u = layout.unit;
  let y = layout.timelineY;
  layout.nodes.forEach((node, index) => {
    const numberX = layout.innerX;
    const contentX = layout.innerX + node.numberWidth + 28 * u;
    const contentWidth = layout.innerWidth - node.numberWidth - 28 * u;
    ctx.strokeStyle = config.colors.line;
    ctx.lineWidth = 1 * u;
    ctx.beginPath();
    ctx.moveTo(layout.innerX, y);
    ctx.lineTo(layout.innerX + layout.innerWidth, y);
    ctx.stroke();

    if (node.feature) {
      ctx.fillStyle = rgba(config.colors.accent, 0.08);
      ctx.fillRect(numberX, y, node.numberWidth, node.height);
      ctx.fillStyle = rgba(config.colors.accent, 0.9);
      ctx.fillRect(numberX, y, 8 * u, node.height);
    }

    ctx.fillStyle = config.colors.mutedText;
    setFont(10 * u, 700, config.typography.metaFontFamily || config.typography.fontFamily);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(node.feature ? 'FEATURE STORY' : `STORY ${String(index + 1).padStart(2, '0')}`, numberX + (node.feature ? 24 : 0) * u, y + 28 * u);
    ctx.fillStyle = node.feature ? rgba(config.colors.accent, 0.9) : config.colors.ink;
    setFont((node.feature ? 40 : 38) * u, 700, config.typography.titleFontFamily);
    const floorText = config.visibility.floor ? `L.${node.item.messageIndex ?? '?'}` : String(index + 1).padStart(2, '0');
    ctx.fillText(floorText, numberX + (node.feature ? 24 : 0) * u, y + 78 * u);
    ctx.fillStyle = config.colors.mutedText;
    setFont(9 * u, 650, config.typography.metaFontFamily || config.typography.fontFamily);
    ctx.fillText(config.visibility.floor ? 'FLOOR / ARCHIVE' : 'ENTRY / ARCHIVE', numberX + (node.feature ? 24 : 0) * u, y + 98 * u);

    let textY = y + 46 * u;
    ctx.fillStyle = config.colors.ink;
    setFont((node.feature ? 38 : 29) * u * config.typography.fontScale, 700, config.typography.titleFontFamily);
    for (const line of node.titleLines) {
      ctx.fillText(line, contentX, textY);
      textY += (node.feature ? 46 : 36) * u * config.typography.fontScale;
    }
    ctx.fillStyle = config.colors.mutedText;
    setFont(15 * u * config.typography.fontScale, 500, config.typography.metaFontFamily || config.typography.fontFamily);
    for (const line of node.metaLines) {
      ctx.fillText(line, contentX, textY + 1 * u);
      textY += 24 * u * config.typography.fontScale;
    }
    if (node.quoteLines.length) {
      ctx.fillStyle = config.colors.quote;
      setFont(21 * u * config.typography.fontScale, 400, config.typography.quoteFontFamily);
      node.quoteLines.forEach((line, quoteIndex) => {
        ctx.fillText(quotedLine(node.quoteLines, quoteIndex), contentX, textY + 27 * u);
        textY += 30 * u * config.typography.fontScale;
      });
    }
    if (!node.feature && index % 2 === 0) {
      ctx.fillStyle = rgba(config.colors.accent, 0.75);
      ctx.fillRect(layout.innerX + layout.innerWidth - 46 * u, y + 18 * u, 46 * u, 4 * u);
    }
    ctx.strokeStyle = config.colors.line;
    ctx.beginPath();
    ctx.moveTo(contentX, y + node.height - 1 * u);
    ctx.lineTo(contentX + contentWidth, y + node.height - 1 * u);
    ctx.stroke();
    y += node.height;
  });
}

function drawStoryMagazineEmpty(config, layout) {
  const u = layout.unit;
  const y = layout.timelineY + 84 * u;
  ctx.fillStyle = config.colors.mutedText;
  setFont(28 * u, 700, config.typography.titleFontFamily);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('NO STORIES IN THIS ISSUE', layout.innerX + layout.innerWidth / 2, y);
  setFont(11 * u, 600, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.fillText('IMPORT A DOG DIARY FOLDER JSON TO BEGIN THE EDITION', layout.innerX + layout.innerWidth / 2, y + 34 * u);
}

function drawStoryMagazineFooter(config, layout) {
  const u = layout.unit;
  const y = layout.height - layout.pageY - 32 * u;
  ctx.strokeStyle = config.colors.ink;
  ctx.lineWidth = 1.2 * u;
  ctx.beginPath();
  ctx.moveTo(layout.innerX, y - 22 * u);
  ctx.lineTo(layout.innerX + layout.innerWidth, y - 22 * u);
  ctx.stroke();
  ctx.fillStyle = config.colors.mutedText;
  setFont(10 * u, 600, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.textAlign = 'left';
  ctx.fillText('DOG DIARY STUDIO / STORY MAGAZINE', layout.innerX, y);
  ctx.textAlign = 'right';
  ctx.fillText('END OF ISSUE / 001', layout.innerX + layout.innerWidth, y);
}

function calculateProfileBlogLayout(config) {
  const width = config.width;
  const unit = width / 1080;
  const fontScale = config.typography.fontScale;
  const frameMargin = 44 * unit;
  const contentX = frameMargin + 30 * unit;
  const contentWidth = width - contentX * 2;
  const topBarHeight = 68 * unit;
  const bannerY = frameMargin + topBarHeight + 24 * unit;
  const bannerHeight = config.layout.bannerHeight * unit;
  const profileY = bannerY + bannerHeight - 58 * unit;
  const summaryY = bannerY + bannerHeight + 108 * unit;
  const summaryHeight = 82 * unit;
  const headerHeight = summaryY + summaryHeight + 36 * unit;
  const nodeGap = config.layout.nodeGap * unit;
  const numberColumnWidth = config.layout.numberColumnWidth * unit;
  const nodes = state.timelineItems.map(item => {
    const textWidth = contentWidth - numberColumnWidth - 58 * unit;
    const titleLines = wrapText(
      timelineTitle(item),
      textWidth,
      30 * unit * fontScale,
      800,
      2,
      config.typography.titleFontFamily,
    );
    const metaLines = wrapText(
      sourceLine(item, config),
      textWidth,
      18 * unit * fontScale,
      500,
      1,
      config.typography.metaFontFamily || config.typography.fontFamily,
    );
    const quoteLines = wrapText(
      textOf(item, config),
      textWidth - 12 * unit,
      22 * unit * fontScale,
      400,
      2,
      config.typography.quoteFontFamily,
    );
    const contentHeight = 38 * unit
      + titleLines.length * 36 * unit * fontScale
      + metaLines.length * 25 * unit * fontScale
      + quoteLines.length * 30 * unit * fontScale
      + 26 * unit;
    return {
      item,
      titleLines,
      metaLines,
      quoteLines,
      height: Math.max(142 * unit, contentHeight),
    };
  });
  const timelineHeight = nodes.reduce((sum, node) => sum + node.height + nodeGap, 0);
  const footerHeight = 82 * unit;
  return {
    width,
    unit,
    frameMargin,
    contentX,
    contentWidth,
    topBarHeight,
    bannerY,
    bannerHeight,
    profileY,
    summaryY,
    summaryHeight,
    headerHeight,
    numberColumnWidth,
    nodeGap,
    nodes,
    footerHeight,
    height: Math.max(1100 * unit, Math.ceil(headerHeight + timelineHeight + footerHeight + frameMargin)),
  };
}

function drawRoundedCoverImage(image, x, y, width, height, radius) {
  ctx.save();
  roundRectPath(x, y, width, height, radius);
  ctx.clip();
  const ratio = Math.max(width / image.width, height / image.height);
  const drawWidth = image.width * ratio;
  const drawHeight = image.height * ratio;
  ctx.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
  ctx.restore();
}

function drawProfileBlogFrame(config, layout) {
  const u = layout.unit;
  const frameX = layout.frameMargin;
  const frameY = layout.frameMargin;
  const frameWidth = layout.width - frameX * 2;
  const frameHeight = layout.height - frameY * 2;

  ctx.fillStyle = config.colors.surface;
  fillRoundRect(frameX, frameY, frameWidth, frameHeight, 28 * u);
  ctx.strokeStyle = config.colors.line;
  ctx.lineWidth = 2 * u;
  strokeRoundRect(frameX, frameY, frameWidth, frameHeight, 28 * u);

  ctx.fillStyle = config.colors.browserBar;
  ctx.save();
  roundRectPath(frameX, frameY, frameWidth, layout.topBarHeight, 28 * u);
  ctx.clip();
  ctx.fillRect(frameX, frameY, frameWidth, layout.topBarHeight + 28 * u);
  ctx.restore();

  const dotY = frameY + layout.topBarHeight / 2;
  ['#c8c8c4', '#b8b8b4', config.colors.accent].forEach((color, index) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(frameX + (28 + index * 24) * u, dotY, 6 * u, 0, Math.PI * 2);
    ctx.fill();
  });

  const addressX = frameX + 112 * u;
  const addressWidth = frameX + frameWidth - addressX - 18 * u;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  fillRoundRect(addressX, frameY + 16 * u, addressWidth, 36 * u, 18 * u);
  ctx.fillStyle = config.colors.mutedText;
  const addressText = wrapText(
    `dog-diary.local / ${state.folder?.name || 'timeline'}`,
    addressWidth - 74 * u,
    15 * u,
    500,
    1,
    config.typography.metaFontFamily || config.typography.fontFamily,
  )[0] || 'dog-diary.local / timeline';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(addressText, addressX + 18 * u, dotY);

  ctx.fillStyle = config.colors.mutedText;
  setFont(18 * u, 500, config.typography.fontFamily);
  ctx.textAlign = 'center';
  ctx.fillText('☆', addressX + addressWidth - 22 * u, dotY + 1 * u);
}

function drawProfileBlogBanner(config, layout) {
  const u = layout.unit;
  const x = layout.contentX;
  const y = layout.bannerY;
  const width = layout.contentWidth;
  const height = layout.bannerHeight;
  const radius = 22 * u;
  const banner = config.assets.banner;

  if (banner) {
    drawRoundedCoverImage(banner, x, y, width, height, radius);
    const overlay = ctx.createLinearGradient(x, y, x, y + height);
    overlay.addColorStop(0, 'rgba(0, 0, 0, 0.02)');
    overlay.addColorStop(1, 'rgba(0, 0, 0, 0.16)');
    ctx.fillStyle = overlay;
    fillRoundRect(x, y, width, height, radius);
  } else {
    const gradient = ctx.createLinearGradient(x, y, x + width, y + height);
    gradient.addColorStop(0, rgba(config.colors.accent, 0.22));
    gradient.addColorStop(0.58, rgba(config.colors.accent, 0.08));
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0.76)');
    ctx.fillStyle = gradient;
    fillRoundRect(x, y, width, height, radius);
    ctx.strokeStyle = rgba(config.colors.accent, 0.16);
    ctx.lineWidth = 1.5 * u;
    strokeRoundRect(x, y, width, height, radius);

    ctx.fillStyle = rgba(config.colors.accent, 0.14);
    for (let index = 0; index < 5; index += 1) {
      const barWidth = (190 - index * 18) * u;
      fillRoundRect(x + width - barWidth - 32 * u, y + (34 + index * 32) * u, barWidth, 8 * u, 4 * u);
    }
  }
}

function drawProfileBlogHeader(config, layout) {
  const u = layout.unit;
  drawProfileBlogBanner(config, layout);

  const avatarSize = 126 * u;
  const firstX = layout.contentX + 42 * u;
  const secondX = firstX + 102 * u;
  drawCircleImage(config.avatars.left, firstX, layout.profileY, avatarSize, 'USER', config);
  drawCircleImage(config.avatars.right, secondX, layout.profileY, avatarSize, 'CHAR', config);

  const profileTextX = secondX + avatarSize + 30 * u;
  const titleY = layout.profileY + 54 * u;
  ctx.fillStyle = config.colors.text;
  const profileTitle = wrapText(
    config.title,
    layout.contentX + layout.contentWidth - profileTextX,
    38 * u * config.typography.fontScale,
    800,
    1,
    config.typography.titleFontFamily,
  )[0] || BASE_DEFAULTS.title;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(profileTitle, profileTextX, titleY);

  ctx.fillStyle = config.colors.mutedText;
  setFont(18 * u * config.typography.fontScale, 500, config.typography.fontFamily);
  const subtitle = config.subtitle || state.folder?.name || 'Timeline Archive';
  const subtitleLines = wrapText(
    subtitle,
    layout.contentX + layout.contentWidth - profileTextX,
    18 * u * config.typography.fontScale,
    500,
    2,
    config.typography.fontFamily,
  );
  subtitleLines.forEach((line, index) => {
    ctx.fillText(line, profileTextX, titleY + (30 + index * 25) * u);
  });

  drawProfileBlogSummary(config, layout);
}

function drawProfileBlogSummary(config, layout) {
  const u = layout.unit;
  const x = layout.contentX;
  const y = layout.summaryY;
  const width = layout.contentWidth;
  const cellWidth = width / 3;
  const floorValues = state.timelineItems
    .map(item => Number(item.messageIndex))
    .filter(Number.isFinite);
  const floorRange = floorValues.length
    ? `L${Math.min(...floorValues)} – L${Math.max(...floorValues)}`
    : 'NO FLOOR';
  const cells = [
    { value: String(state.timelineItems.length).padStart(2, '0'), label: 'MOMENTS' },
    { value: floorRange, label: 'FLOOR RANGE' },
    { value: new Date().toLocaleDateString(), label: 'ARCHIVED' },
  ];

  ctx.fillStyle = config.colors.soft;
  fillRoundRect(x, y, width, layout.summaryHeight, 14 * u);
  ctx.strokeStyle = config.colors.line;
  ctx.lineWidth = 1.2 * u;
  strokeRoundRect(x, y, width, layout.summaryHeight, 14 * u);

  cells.forEach((cell, index) => {
    const cellX = x + index * cellWidth;
    if (index) {
      ctx.beginPath();
      ctx.moveTo(cellX, y + 16 * u);
      ctx.lineTo(cellX, y + layout.summaryHeight - 16 * u);
      ctx.stroke();
    }
    ctx.fillStyle = config.colors.text;
    setFont(22 * u * config.typography.fontScale, 750, config.typography.fontFamily);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(cell.value, cellX + cellWidth / 2, y + 38 * u);
    ctx.fillStyle = config.colors.mutedText;
    setFont(12 * u, 600, config.typography.metaFontFamily || config.typography.fontFamily);
    ctx.fillText(cell.label, cellX + cellWidth / 2, y + 61 * u);
  });
}

function drawProfileBlogTimeline(config, layout) {
  const u = layout.unit;
  let y = layout.headerHeight;
  for (const node of layout.nodes) {
    const cardX = layout.contentX;
    const cardWidth = layout.contentWidth;
    const numberWidth = layout.numberColumnWidth;

    ctx.fillStyle = config.colors.card;
    fillRoundRect(cardX, y, cardWidth, node.height, config.layout.cardRadius * u);
    ctx.strokeStyle = config.colors.line;
    ctx.lineWidth = 1.2 * u;
    strokeRoundRect(cardX, y, cardWidth, node.height, config.layout.cardRadius * u);

    ctx.strokeStyle = rgba(config.colors.accent, 0.2);
    ctx.beginPath();
    ctx.moveTo(cardX + numberWidth, y + 26 * u);
    ctx.lineTo(cardX + numberWidth, y + node.height - 18 * u);
    ctx.stroke();

    const floor = String(node.item.messageIndex ?? '?');
    const floorCenterY = y + node.height / 2;
    ctx.fillStyle = rgba(config.colors.accent, 0.72);
    const floorFontSize = floor.length > 3 ? 34 : 39;
    setFont(floorFontSize * u * config.typography.fontScale, 800, config.typography.titleFontFamily);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`L.${floor}`, cardX + numberWidth / 2, floorCenterY - 10 * u);
    ctx.fillStyle = config.colors.mutedText;
    setFont(11 * u, 650, config.typography.metaFontFamily || config.typography.fontFamily);
    ctx.fillText('FLOOR', cardX + numberWidth / 2, floorCenterY + 22 * u);

    const textX = cardX + numberWidth + 28 * u;
    let textY = y + 40 * u;
    ctx.fillStyle = config.colors.text;
    setFont(30 * u * config.typography.fontScale, 800, config.typography.titleFontFamily);
    ctx.textAlign = 'left';
    for (const line of node.titleLines) {
      ctx.fillText(line, textX, textY);
      textY += 36 * u * config.typography.fontScale;
    }

    ctx.fillStyle = config.colors.mutedText;
    setFont(
      18 * u * config.typography.fontScale,
      500,
      config.typography.metaFontFamily || config.typography.fontFamily,
    );
    for (const line of node.metaLines) {
      ctx.fillText(line, textX, textY + 2 * u);
      textY += 25 * u * config.typography.fontScale;
    }

    if (node.quoteLines.length) {
      ctx.fillStyle = config.colors.quote;
      setFont(22 * u * config.typography.fontScale, 400, config.typography.quoteFontFamily);
      node.quoteLines.forEach((line, index) => {
        ctx.fillText(quotedLine(node.quoteLines, index), textX, textY + 27 * u);
        textY += 30 * u * config.typography.fontScale;
      });
    }
    y += node.height + layout.nodeGap;
  }
}

function drawProfileBlogEmpty(config, layout) {
  const u = layout.unit;
  const y = layout.headerHeight + 90 * u;
  ctx.fillStyle = config.colors.mutedText;
  setFont(26 * u * config.typography.fontScale, 700, config.typography.fontFamily);
  ctx.textAlign = 'center';
  ctx.fillText('还没有读取到时间线节点', layout.width / 2, y);
  setFont(16 * u * config.typography.fontScale, 400, config.typography.fontFamily);
  ctx.fillText('导入狗狗日记的单个收藏夹 JSON 后，这里会变成剧情列表。', layout.width / 2, y + 34 * u);
}

function drawProfileBlogFooter(config, layout) {
  const u = layout.unit;
  const y = layout.height - layout.frameMargin - 36 * u;
  ctx.fillStyle = config.colors.mutedText;
  setFont(13 * u, 550, config.typography.metaFontFamily || config.typography.fontFamily);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('DOG DIARY STUDIO  /  PROFILE BLOG', layout.width / 2, y);
}

function drawEmpty(config, layout) {
  ctx.fillStyle = config.colors.mutedText;
  setFont(30 * config.typography.fontScale, 700, config.typography.fontFamily);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('还没有读取到时间线节点', layout.width / 2, layout.height / 2 - 20);
  setFont(22 * config.typography.fontScale, 400, config.typography.fontFamily);
  ctx.fillText('请导入狗狗日记导出的单个收藏夹 JSON。', layout.width / 2, layout.height / 2 + 26);
}

function drawPoster() {
  const config = getRenderConfig();
  const isProfileBlog = config.renderer === 'profile-blog';
  const isArchiveFolder = config.renderer === 'archive-folder';
  const isStoryMagazine = config.renderer === 'story-magazine';
  const layout = isProfileBlog
    ? calculateProfileBlogLayout(config)
    : isArchiveFolder
      ? calculateArchiveFolderLayout(config)
      : isStoryMagazine
        ? calculateStoryMagazineLayout(config)
        : calculateLayout(config);

  els.canvas.width = layout.width;
  els.canvas.height = layout.height;
  ctx.fillStyle = config.colors.background;
  ctx.fillRect(0, 0, layout.width, layout.height);

  if (isProfileBlog) {
    drawProfileBlogFrame(config, layout);
    drawProfileBlogHeader(config, layout);
    if (layout.nodes.length) drawProfileBlogTimeline(config, layout);
    else drawProfileBlogEmpty(config, layout);
    drawProfileBlogFooter(config, layout);
  } else if (isArchiveFolder) {
    drawArchivePaper(config, layout);
    drawArchiveHeader(config, layout);
    drawArchiveIndexHeading(config, layout);
    if (layout.nodes.length) drawArchiveTimeline(config, layout);
    else drawArchiveEmpty(config, layout);
    drawArchiveFooter(config, layout);
  } else if (isStoryMagazine) {
    drawStoryMagazinePage(config, layout);
    drawStoryMagazineMasthead(config, layout);
    drawStoryMagazineHero(config, layout);
    drawStoryMagazineSummary(config, layout);
    drawStoryMagazineContents(config, layout);
    if (layout.nodes.length) drawStoryMagazineTimeline(config, layout);
    else drawStoryMagazineEmpty(config, layout);
    drawStoryMagazineFooter(config, layout);
  } else {
    drawHeader(config, layout);
    if (layout.nodes.length) drawTimeline(config, layout);
    else drawEmpty(config, layout);

    ctx.fillStyle = config.colors.mutedText;
    setFont(18 * config.typography.fontScale, 500, config.typography.fontFamily);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('Generated by Dog Diary Studio', layout.width / 2, layout.height - 34);
  }

  els.previewTitle.textContent = state.folder?.name || '等待导入时间线';
  els.nodeCount.textContent = `${state.timelineItems.length} 个节点`;
  els.downloadButton.disabled = !state.timelineItems.length;
}

let renderGeneration = 0;

function posterFontSample() {
  const textParts = [
    '狗狗日记时间线档案杂志故事收藏角色聊天楼层备注年月日',
    'DOG DIARY STUDIO ARCHIVE FOLDER STORY MAGAZINE PROFILE BLOG',
    els.posterTitle.value,
    els.posterSubtitle.value,
    els.magazineCollectionLabel.value,
    state.folder?.name,
  ];

  for (const item of state.timelineItems) {
    textParts.push(
      item?.timeline?.title,
      item?.note,
      item?.contentPreview,
      item?.content,
      item?.characterName,
      item?.chatName,
    );
  }

  return [...new Set(textParts.filter(Boolean).join(''))].join('');
}

async function preparePosterFonts() {
  if (!document.fonts?.load) return;
  const sample = posterFontSample();
  const template = TEMPLATE_REGISTRY[els.templateSelect.value] || TEMPLATE_REGISTRY.default;
  const fontKeys = new Set(Object.values(template.typography));
  const fontLoads = [];

  if (fontKeys.has('system-ui')) {
    fontLoads.push(
      document.fonts.load('400 16px "Noto Sans SC Variable"', sample),
      document.fonts.load('700 16px "Noto Sans SC Variable"', sample),
    );
  }
  if (fontKeys.has('serif')) {
    fontLoads.push(
      document.fonts.load('400 16px "Noto Serif SC Variable"', sample),
      document.fonts.load('700 16px "Noto Serif SC Variable"', sample),
    );
  }

  await Promise.allSettled(fontLoads);
}

async function renderPoster() {
  const generation = ++renderGeneration;
  await preparePosterFonts();
  if (generation !== renderGeneration) return;
  window.requestAnimationFrame(drawPoster);
}

function updateTemplateControls() {
  const isProfileBlog = els.templateSelect.value === 'profile-blog';
  const isStoryMagazine = els.templateSelect.value === 'story-magazine';
  els.profileBlogOptions.hidden = !isProfileBlog;
  els.storyMagazineOptions.hidden = !isStoryMagazine;
}

async function downloadPoster() {
  if (!state.timelineItems.length) {
    setStatus('还没有可导出的时间线节点。', 'error');
    return;
  }
  await preparePosterFonts();
  drawPoster();
  const link = document.createElement('a');
  link.download = `${escapeFileName(state.folder?.name || 'dog-diary-timeline')}.png`;
  link.href = els.canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function bindEvents() {
  els.fileInput.addEventListener('change', event => {
    const file = event.target.files?.[0];
    if (file) handleJsonFile(file);
  });

  for (const eventName of ['dragenter', 'dragover']) {
    els.dropZone.addEventListener(eventName, event => {
      event.preventDefault();
      els.dropZone.classList.add('is-over');
    });
  }
  for (const eventName of ['dragleave', 'drop']) {
    els.dropZone.addEventListener(eventName, event => {
      event.preventDefault();
      els.dropZone.classList.remove('is-over');
    });
  }
  els.dropZone.addEventListener('drop', event => {
    const file = event.dataTransfer?.files?.[0];
    if (file) handleJsonFile(file);
  });

  const controls = [
    els.posterTitle,
    els.posterSubtitle,
    els.templateSelect,
    els.posterWidth,
    els.accentColor,
    els.fontScale,
    els.showFloor,
    els.showChat,
    els.showCharacter,
    els.showNote,
    els.magazineCollectionLabel,
  ];

  for (const input of controls) {
    input.addEventListener('input', () => {
      if (input === els.posterTitle) state.touched.title = true;
      if (input === els.posterSubtitle) state.touched.subtitle = true;
      if (input === els.templateSelect) updateTemplateControls();
      renderPoster();
    });
    input.addEventListener('change', () => {
      if (input === els.templateSelect) updateTemplateControls();
      renderPoster();
    });
  }

  els.leftAvatar.addEventListener('change', async event => {
    state.baseConfig.avatars.left = await readFileAsImage(event.target.files?.[0]);
    renderPoster();
  });
  els.rightAvatar.addEventListener('change', async event => {
    state.baseConfig.avatars.right = await readFileAsImage(event.target.files?.[0]);
    renderPoster();
  });

  els.bannerImage.addEventListener('change', async event => {
    state.templateAssets['profile-blog'].banner = await readFileAsImage(event.target.files?.[0]);
    renderPoster();
  });

  els.clearBanner.addEventListener('click', () => {
    state.templateAssets['profile-blog'].banner = null;
    els.bannerImage.value = '';
    renderPoster();
  });

  els.renderButton.addEventListener('click', renderPoster);
  els.downloadButton.addEventListener('click', downloadPoster);
}

bindEvents();
updateTemplateControls();
renderPoster();
