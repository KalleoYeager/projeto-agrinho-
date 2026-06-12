let pontos = [];
const numeroPontos = 60;

function setup() {
    // Cria o canvas de programação dentro da div correta do HTML
    let canvasContainer = select('#canvas-container');
    let canvas = createCanvas(windowWidth, canvasContainer.height);
    canvas.parent('canvas-container');

    // Inicializa pontos aleatórios na tela (representando dados/plantas)
    for (let i = 0; i < numeroPontos; i++) {
        pontos.push({
            x: random(width),
            y: random(height),
            velocidadeX: random(-0.5, 0.5),
            velocidadeY: random(-0.5, 0.5),
            tamanho: random(4, 12)
        });
    }
}

function draw() {
    // Fundo verde escuro tecnológico
    background(17, 42, 18);

    // Desenha as conexões de rede (Linhas) se os pontos estiverem próximos
    stroke(139, 195, 74, 50); // Verde folha com transparência
    strokeWeight(1);
    for (let i = 0; i < pontos.length; i++) {
        for (let j = i + 1; j < pontos.length; j++) {
            let d = dist(pontos[i].x, pontos[i].y, pontos[j].x, pontos[j].y);
            if (d < 120) {
                line(pontos[i].x, pontos[i].y, pontos[j].x, pontos[j].y);
            }
        }
    }

    // Desenha e move as partículas
    noStroke();
    for (let i = 0; i < pontos.length; i++) {
        let p = pontos[i];

        // Se o mouse estiver perto, as partículas aumentam (interatividade)
        let dMouse = dist(mouseX, mouseY, p.x, p.y);
        if (dMouse < 150) {
            fill(139, 195, 74); // Verde vivo quando ativo
            ellipse(p.x, p.y, p.tamanho * 1.5);
        } else {
            fill(46, 125, 50, 200); // Verde mata padrão
            ellipse(p.x, p.y, p.tamanho);
        }

        // Movimentação contínua
        p.x += p.velocidadeX;
        p.y += p.velocidadeY;

        // Rebate nas bordas do banner
        if (p.x < 0 || p.x > width) p.velocidadeX *= -1;
        if (p.y < 0 || p.y > height) p.velocidadeY *= -1;
    }
}

// Garante que o canvas se ajuste se o usuário redimensionar o navegador
function windowResized() {
    let canvasContainer = select('#canvas-container');
    resizeCanvas(windowWidth, canvasContainer.height);
}