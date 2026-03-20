let nodes = [];
let damping = 0.96; // 模擬空氣阻力，數值越小，滑鼠離開後節點減速越快 (0~1 之間)
let interactionRadius = 150; // 滑鼠影響範圍半徑
let liftStrength = 1.2; // 滑鼠向上的提力強度

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  // 產生 50 個科技節點
  for (let i = 0; i < 50; i++) {
    nodes.push(new Node());
  }
  
  textAlign(CENTER, CENTER);
}

function draw() {
  // 背景設定為深咖啡色
  background(44, 30, 22);

  // 更新與繪製節點
  for (let i = 0; i < nodes.length; i++) {
    // 1. 執行滑鼠互動邏輯 (往上提)
    nodes[i].interactWithMouse();
    // 2. 更新位置與處理物理
    nodes[i].update();
    // 3. 繪製節點本身
    nodes[i].display();
    
    // 4. 計算節點之間的距離並畫線 (象徵教育科技的連結)
    for (let j = i + 1; j < nodes.length; j++) {
      let d = dist(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
      if (d < 150) {
        // 距離越近，線條越明顯，使用拿鐵色調
        stroke(210, 180, 140, map(d, 0, 150, 200, 0)); // 略微調低透明度，使互動更突出
        strokeWeight(1);
        line(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
      }
    }
  }

  // 繪製網站標題文字 (保持在最上層)
  noStroke();
  fill(255);
  textSize(48);
  text("教育科技學系咖啡館", width / 2, height / 2 - 20);
  
  // 繪製副標題
  textSize(20);
  fill(210, 180, 140); 
  text("EdTech Cafe ｜ 探索科技，品味咖啡", width / 2, height / 2 + 40);
  
  // (選填) 繪製滑鼠影響範圍示意 (除錯用，可註解掉)
  // noFill();
  // stroke(210, 180, 140, 50);
  // ellipse(mouseX, mouseY, interactionRadius*2, interactionRadius*2);
}

// 確保畫布隨視窗大小自動調整
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// 節點類別
class Node {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    
    // 初始化隨機的基礎飄移速度
    this.baseVx = random(-0.5, 0.5);
    this.baseVy = random(-0.5, 0.5);
    
    // 當前的速度 (包含基礎飄移 + 滑鼠互動產生的速度)
    this.vx = this.baseVx;
    this.vy = this.baseVy;
    
    this.size = 6;
  }
  
  // 核心：與滑鼠互動的邏輯
  interactWithMouse() {
    // 計算滑鼠與節點的距離
    let d = dist(mouseX, mouseY, this.x, this.y);
    
    // 如果滑鼠在影響範圍內
    if (d < interactionRadius) {
      // 計算力量強度，距離越近力道越強 (0~1 之間)
      let proximityFactor = map(d, 0, interactionRadius, 1, 0);
      
      // 計算一個向上的加速度
      // 力道大小取決於 proximityFactor 與自定義的 liftStrength
      let ay = -liftStrength * proximityFactor;
      
      // 將加速度加入當前 Y 軸速度
      this.vy += ay;
    }
  }
  
  update() {
    // 1. 模擬物理：加入阻尼 (讓滑鼠產生的臨時速度能平滑慢下來)
    this.vx *= damping;
    this.vy *= damping;
    
    // 2. 模擬物理：確保節點始終保有基礎的緩慢飄移
    // 如果速度過慢，就隨機加入一點微小的力
    if (abs(this.vx) < 0.2) this.vx += random(-0.1, 0.1);
    if (abs(this.vy) < 0.2) this.vy += random(-0.1, 0.1);
    
    // 3. 更新位置
    this.x += this.vx;
    this.y += this.vy;
    
    // 邊界碰撞反彈 (處理 Y 軸時要小心，防止被推向螢幕外)
    if (this.x < 0) { this.x = 0; this.vx *= -1; }
    if (this.x > width) { this.x = width; this.vx *= -1; }
    if (this.y < 0) { this.y = 0; this.vy *= -1; }
    if (this.y > height) { this.y = height; this.vy *= -1; }
  }
  
  display() {
    noStroke();
    // 拿鐵色，略微增加透明度
    fill(210, 180, 140, 180);
    circle(this.x, this.y, this.size);
  }
}