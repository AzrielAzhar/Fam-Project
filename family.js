document.addEventListener("DOMContentLoaded", () => {
  const familyData = {
    type: "couple",
    husband: "Dasim Adi Somantri",
    wife: "Siti Rokayah",
    info: "Generasi 1",
    children: [
      {
        type: "couple",
        husband: "Eka Widyabakti",
        wife: "Cucu Umi Kulsum",
        info: "Generasi 2",
        children: [
          { type: "person", name: "Muhammad Azri Nurfadhilah", info: "Generasi 3" },
          { type: "person", name: "Filya Fathiyyah Rahman", info: "Generasi 3" },
          { type: "person", name: "Rafa Syauqi Amzari", info: "Generasi 3" }
        ]
      },
      {
        type: "couple",
        husband: "Ida Widiawati",
        wife: "Dadan Sumardani",
        info: "Generasi 2",
        children: [
          {
            type: "couple",
            husband: "Ayu Ramadanti",
            wife: "Ginanjar Jaya Raharjo",
            info: "Generasi 3",
            children: [
              { type: "person", name: "Mounira Agina Raharjo", info: "Generasi 4" }
            ]
          },
          { type: "person", name: "Namira Ramadina", info: "Generasi 3" },
          { type: "person", name: "Muhammad Azriel Azhar Tsary", info: "Generasi 3" },
          { type: "person", name: "Azra Rahmanita", info: "Generasi 3" }
        ]
      },
      {
        type: "couple",
        husband: "Titi Kurniati",
        wife: "Teddy Sukmajayadi",
        info: "Generasi 2",
        children: [
          { type: "person", name: "Muhammad Bisma Laudza Daidaban", info: "Generasi 3" },
          { type: "person", name: "Queenytha Laudza Azkania", info: "Generasi 3" }
        ]
      },
      {
        type: "person",
        name: "Dewi Fatmawati",
        info: "Generasi 2",
        children: [
          { type: "person", name: "Fillio Farzana Athariz Calief", info: "Generasi 3" },
          { type: "person", name: "Alesha Farzania Sheza", info: "Generasi 3" }
        ]
      },
      {
        type: "person",
        name: "Robby Sudrajat",
        info: "Generasi 2",
        children: []
      }
    ]
  };

  const svg = document.getElementById("family-tree");
  const viewport = document.getElementById("tree-viewport");
  const zoomInBtn = document.getElementById("zoom-in");
  const zoomOutBtn = document.getElementById("zoom-out");
  const zoomResetBtn = document.getElementById("zoom-reset");
  const zoomLabel = document.getElementById("zoom-label");

  const NODE_WIDTH = 190;
  const NODE_HEIGHT = 84;
  const PARTNER_GAP = 26;
  const H_GAP = 42;
  const V_GAP = 130;
  const PADDING = 44;
  const MIN_ZOOM = 0.7;
  const MAX_ZOOM = 1.6;
  const ZOOM_STEP = 0.1;

  let zoom = 1;
  let baseWidth = 0;
  let baseHeight = 0;

  function wrapText(text, maxChars = 16) {
    const words = String(text || "").split(" ");
    const lines = [];
    let current = "";

    words.forEach((word) => {
      const testLine = current ? `${current} ${word}` : word;
      if (testLine.length <= maxChars) {
        current = testLine;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    });

    if (current) lines.push(current);
    return lines.slice(0, 2);
  }

  function getOwnWidth(node) {
    return node.type === "couple"
      ? NODE_WIDTH * 2 + PARTNER_GAP
      : NODE_WIDTH;
  }

  function measureSubtree(node) {
    const children = node.children || [];
    const ownWidth = getOwnWidth(node);

    if (children.length === 0) {
      node.subtreeWidth = ownWidth;
      return node.subtreeWidth;
    }

    let childrenTotalWidth = 0;
    children.forEach((child, index) => {
      childrenTotalWidth += measureSubtree(child);
      if (index < children.length - 1) {
        childrenTotalWidth += H_GAP;
      }
    });

    node.subtreeWidth = Math.max(ownWidth, childrenTotalWidth);
    return node.subtreeWidth;
  }

  function assignPositions(node, startX, depth = 0) {
    const subtreeWidth = node.subtreeWidth;
    const ownWidth = getOwnWidth(node);
    const children = node.children || [];

    node.y = depth * V_GAP;
    node.centerX = startX + subtreeWidth / 2;

    if (node.type === "couple") {
      node.groupX = node.centerX - ownWidth / 2;
      node.husbandX = node.groupX;
      node.wifeX = node.groupX + NODE_WIDTH + PARTNER_GAP;
    } else {
      node.x = node.centerX - NODE_WIDTH / 2;
    }

    if (!children.length) return;

    const childrenTotalWidth = children.reduce((total, child, index) => {
      total += child.subtreeWidth;
      if (index < children.length - 1) total += H_GAP;
      return total;
    }, 0);

    let cursor = startX + (subtreeWidth - childrenTotalWidth) / 2;

    children.forEach((child, index) => {
      assignPositions(child, cursor, depth + 1);
      cursor += child.subtreeWidth;
      if (index < children.length - 1) {
        cursor += H_GAP;
      }
    });
  }

  function flattenTree(node, items = []) {
    items.push(node);
    (node.children || []).forEach((child) => flattenTree(child, items));
    return items;
  }

  function createSvgElement(tag, attributes = {}) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    return element;
  }

  function drawPersonCard(x, y, name, info) {
    const group = createSvgElement("g", {
      transform: `translate(${x}, ${y})`
    });

    const shadow = createSvgElement("rect", {
      x: 6,
      y: 6,
      width: NODE_WIDTH,
      height: NODE_HEIGHT,
      rx: 8,
      fill: "rgba(0, 0, 0, 0.28)"
    });

    const rect = createSvgElement("rect", {
      width: NODE_WIDTH,
      height: NODE_HEIGHT,
      rx: 8,
      fill: "rgba(7, 28, 22, 0.96)",
      stroke: "#4df58d",
      "stroke-width": "3"
    });

    const topStrip = createSvgElement("rect", {
      x: 0,
      y: 0,
      width: NODE_WIDTH,
      height: 16,
      rx: 8,
      fill: "rgba(77, 245, 141, 0.18)"
    });

    const nameLines = wrapText(name, 17);
    const infoLines = wrapText(info || "", 22);

    group.appendChild(shadow);
    group.appendChild(rect);
    group.appendChild(topStrip);

    nameLines.forEach((line, index) => {
      const text = createSvgElement("text", {
        x: NODE_WIDTH / 2,
        y: 32 + index * 15,
        "text-anchor": "middle",
        fill: "#c9ffd9",
        "font-size": "11",
        "font-family": "'Press Start 2P', cursive"
      });
      text.textContent = line;
      group.appendChild(text);
    });

    infoLines.forEach((line, index) => {
      const text = createSvgElement("text", {
        x: NODE_WIDTH / 2,
        y: 62 + index * 12,
        "text-anchor": "middle",
        fill: "#79d79d",
        "font-size": "9",
        "font-family": "'Press Start 2P', cursive"
      });
      text.textContent = line;
      group.appendChild(text);
    });

    svg.appendChild(group);
  }

  function drawNode(node) {
    if (node.type === "couple") {
      drawPersonCard(node.husbandX, node.y, node.husband, node.info);
      drawPersonCard(node.wifeX, node.y, node.wife, node.info);

      const partnerLine = createSvgElement("line", {
        x1: node.husbandX + NODE_WIDTH,
        y1: node.y + NODE_HEIGHT / 2,
        x2: node.wifeX,
        y2: node.y + NODE_HEIGHT / 2,
        stroke: "#ffd36a",
        "stroke-width": "4",
        "stroke-linecap": "round",
        opacity: "0.95"
      });

      svg.appendChild(partnerLine);
    } else {
      drawPersonCard(node.x, node.y, node.name, node.info);
    }
  }

  function drawConnection(parent, child) {
    const startX = parent.centerX;
    const startY = parent.y + NODE_HEIGHT;
    const endX = child.centerX;
    const endY = child.y;
    const midY = startY + (endY - startY) / 2;

    const path = createSvgElement("path", {
      d: `M ${startX} ${startY} V ${midY} H ${endX} V ${endY}`,
      fill: "none",
      stroke: "#4df58d",
      "stroke-width": "3",
      "stroke-linejoin": "round",
      "stroke-linecap": "round",
      opacity: "0.88"
    });

    svg.appendChild(path);
  }

  function renderTree(rootNode) {
    svg.innerHTML = "";

    measureSubtree(rootNode);
    assignPositions(rootNode, 0);

    const nodes = flattenTree(rootNode);
    const maxDepth = Math.max(...nodes.map((node) => Math.round(node.y / V_GAP)));
    const totalWidth = rootNode.subtreeWidth + PADDING * 2;
    const totalHeight =
      (maxDepth + 1) * NODE_HEIGHT +
      maxDepth * (V_GAP - NODE_HEIGHT) +
      PADDING * 2;

    baseWidth = totalWidth;
    baseHeight = totalHeight;

    nodes.forEach((node) => {
      if (node.type === "couple") {
        node.groupX += PADDING;
        node.husbandX += PADDING;
        node.wifeX += PADDING;
        node.centerX += PADDING;
        node.y += PADDING;
      } else {
        node.x += PADDING;
        node.centerX += PADDING;
        node.y += PADDING;
      }
    });

    svg.setAttribute("width", totalWidth);
    svg.setAttribute("height", totalHeight);
    svg.setAttribute("viewBox", `0 0 ${totalWidth} ${totalHeight}`);

    nodes.forEach((node) => {
      (node.children || []).forEach((child) => drawConnection(node, child));
    });

    nodes.forEach((node) => drawNode(node));

    updateZoom(1, true);
    centerOnRoot(rootNode);
  }

  function centerOnRoot(rootNode) {
    const rootCenter = rootNode.centerX * zoom;
    const targetLeft = Math.max(0, rootCenter - viewport.clientWidth / 2);
    viewport.scrollLeft = targetLeft;
    viewport.scrollTop = 0;
  }

  function updateZoom(value, force = false) {
    const nextZoom = force
      ? value
      : Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));

    zoom = nextZoom;
    svg.style.width = `${baseWidth * zoom}px`;
    svg.style.height = `${baseHeight * zoom}px`;

    const label = `${Math.round(zoom * 100)}%`;
    zoomResetBtn.textContent = label;
    zoomLabel.textContent = `ZOOM ${label}`;
  }

  zoomInBtn.addEventListener("click", () => updateZoom(zoom + ZOOM_STEP));
  zoomOutBtn.addEventListener("click", () => updateZoom(zoom - ZOOM_STEP));
  zoomResetBtn.addEventListener("click", () => updateZoom(1, true));

  let isPointerDown = false;
  let startX = 0;
  let startY = 0;
  let scrollLeft = 0;
  let scrollTop = 0;

  viewport.addEventListener("pointerdown", (event) => {
    isPointerDown = true;
    viewport.setPointerCapture(event.pointerId);
    startX = event.clientX;
    startY = event.clientY;
    scrollLeft = viewport.scrollLeft;
    scrollTop = viewport.scrollTop;
  });

  viewport.addEventListener("pointermove", (event) => {
    if (!isPointerDown) return;
    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;
    viewport.scrollLeft = scrollLeft - deltaX;
    viewport.scrollTop = scrollTop - deltaY;
  });

  const releasePointer = (event) => {
    if (!isPointerDown) return;
    isPointerDown = false;

    if (event.pointerId !== undefined) {
      try {
        viewport.releasePointerCapture(event.pointerId);
      } catch (error) {
        /* ignore */
      }
    }
  };

  viewport.addEventListener("pointerup", releasePointer);
  viewport.addEventListener("pointercancel", releasePointer);
  viewport.addEventListener("pointerleave", releasePointer);

  document.addEventListener("keydown", (event) => {
    if (event.key === "+" || event.key === "=") updateZoom(zoom + ZOOM_STEP);
    if (event.key === "-") updateZoom(zoom - ZOOM_STEP);
    if (event.key === "0") updateZoom(1, true);
  });

  renderTree(familyData);
});