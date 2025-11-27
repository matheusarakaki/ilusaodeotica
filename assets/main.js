const types = {
    literal: {
        title: 'Ilusões Literais',
        text: `<p>Ilusões literais criam uma figura adicional ou descrevem algo diferente do que está desenhado. O efeito vem da composição dos elementos — contornos, sombras e espaços vazios que formam formas reconhecíveis.</p>
      <p><strong>Exemplo:</strong> desenhos que formam animais ocultos ou figuras que parecem 3D apesar de planas.</p>
      <div class="demo" id="demo-literal">
        <div class="title">Exemplo interativo: figura ambígua</div>
            <img src="img/ilusaoliteral.jpg" alt="">
      </div>`
    },
    cognitiva: {
        title: 'Ilusões Cognitivas (Ambíguas)',
        text: `<p>Imagens cognitivas permitem múltiplas leituras. O cérebro alterna entre interpretações possíveis — não existe um erro, apenas ambiguidade intencional.</p>
      <p><strong>Exemplos:</strong> Vaso de Rubin (cálice vs. duas faces), Cubo de Necker, imagem jovem/velha.</p>
      <div class="demo" id="demo-cognitiva">
        <div class="title">Vaso de Rubin — alterne o foco</div>
            <img src="img/ilusaocognitiva.jpg" alt="">
      </div>`
    },
    fisiologica: {
        title: 'Ilusões Fisiológicas',
        text: `<p>Decorrentes da fisiologia dos olhos e do cérebro — estímulos fortes, repetição e contraste causam respostas neurais que criam sensação de movimento, brilho ou manchas temporárias.</p>
      <p><strong>Exemplos:</strong> padrões que parecem pulsar, ilusão de movimento em imagens estáticas, pós-imagem ao olhar para algo brilhante.</p>
      <div class="demo" id="demo-fisiologica">
        <div class="title">Padrão que parece pulsar</div>
            <img src="img/ilusaofisiologica.jpg" alt="">
      </div>`
    }
}

const contentArea = document.getElementById('content-area')
function render(typeKey) {
    const data = types[typeKey]
    contentArea.innerHTML = `<h3>${data.title}</h3>` + data.text
}


render('literal')


document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'))
        btn.classList.add('active')
        render(btn.dataset.type)
    })
})


document.getElementById('btn-contrast').addEventListener('click', () => {
    document.documentElement.style.setProperty('--card', '#061427')
    document.documentElement.style.setProperty('--accent', '#7fe3ff')
    alert('Contraste aumentado — observe os exemplos à direita!')
})
document.getElementById('btn-reset').addEventListener('click', () => {
    document.documentElement.style.setProperty('--card', '#0b1220')
    document.documentElement.style.setProperty('--accent', '#7dd3fc')
    alert('Reset feito.')
})

document.getElementById('btn-print').addEventListener('click', () => window.print())
document.getElementById('btn-slides').addEventListener('click', () => {
    alert('Ação simulada: você pode copiar o conteúdo do site para um editor de slides.');
})


window.addEventListener('keydown', (e) => {
    if (e.key === '1') document.querySelector('[data-type="literal"]').click()
    if (e.key === '2') document.querySelector('[data-type="cognitiva"]').click()
    if (e.key === '3') document.querySelector('[data-type="fisiologica"]').click()
})