/* =========================================================
   PERCY JACKSON E OS OLIMPIANOS — script.js
   ---------------------------------------------------------
   1. Dados dos personagens (flashcards)  ← EDITE AQUI
   2. Temas de cores
   3. Utilidades
   4. Título interativo
   5. Menu lateral
   6. Revelar ao rolar + barra de progresso
   7. Partículas douradas
   8. Imagens (marcadores, modo edição)
   9. Flashcards
   10. Galeria (lightbox e inclinação 3D)
   11. Painel de personalização
   12. Início
========================================================= */
'use strict';


/* =========================================================
   1. DADOS DOS PERSONAGENS
   Cada personagem tem uma lista de "cartas".
   Use "texto" para parágrafos ou "lista" para tópicos.
   O nome (percy, annabeth...) precisa ser igual ao
   data-personagem do HTML.
========================================================= */

const PERSONAGENS = {

    percy: {
        nome: 'Percy Jackson',
        filiacao: 'Filho de Poseidon',
        simbolo: 'P',
        cartas: [
            {
                titulo: 'História',
                texto: [
                    'Perseu "Percy" Jackson tinha doze anos, dislexia, TDAH e uma coleção de expulsões escolares quando descobriu que não era um garoto comum: em uma excursão ao museu, sua professora de matemática virou uma Fúria e o atacou.',
                    'Levado ao Acampamento Meio-Sangue, foi reconhecido como filho de Poseidon, um dos Três Grandes, que haviam jurado não ter mais filhos mortais. Acusado de roubar o raio-mestre de Zeus, atravessou o país até o Mundo Inferior para provar sua inocência e evitar uma guerra entre os deuses.'
                ]
            },
            {
                titulo: 'Poderes e armas',
                lista: [
                    'Controla a água e se cura ao entrar em contato com ela.',
                    'Respira debaixo d’água e conversa com cavalos, pégasos e criaturas marinhas.',
                    'Em momentos extremos, consegue provocar tremores e tempestades.',
                    'Empunha Contracorrente, uma espada de bronze celestial que se disfarça de caneta e sempre volta ao seu bolso.'
                ]
            },
            {
                titulo: 'Curiosidades',
                lista: [
                    'Adora comida azul, mania que começou quando sua mãe, Sally, quis provar ao padrasto que comida azul existia.',
                    'Annabeth o chama carinhosamente de "Cabeça de Alga".',
                    'Rick Riordan criou Percy em histórias de ninar para o filho, que também tem TDAH e dislexia.',
                    'Na saga, a dislexia é explicada como um cérebro "programado" para o grego antigo, e o TDAH como reflexos de batalha.'
                ]
            }
        ]
    },

    annabeth: {
        nome: 'Annabeth Chase',
        filiacao: 'Filha de Atena',
        simbolo: 'A',
        cartas: [
            {
                titulo: 'História',
                texto: [
                    'Filha da deusa Atena e de um professor de história militar, Annabeth fugiu de casa aos sete anos por se sentir deslocada na nova família do pai. No caminho encontrou Luke e Thalia, e os três sobreviveram juntos até chegar ao acampamento.',
                    'Viveu anos esperando uma missão. Quando Percy chegou, tornou-se sua parceira de jornada, sua maior rival em estratégia e, com o tempo, muito mais do que isso. Depois da guerra contra Cronos, é escolhida para redesenhar o Olimpo.'
                ]
            },
            {
                titulo: 'Habilidades',
                lista: [
                    'Estrategista brilhante, capaz de planejar batalhas inteiras em minutos.',
                    'Luta com uma faca de bronze celestial, ágil e precisa.',
                    'Usa um boné dos Yankees que a deixa invisível, presente da mãe.',
                    'Domina arquitetura, idiomas e mitologia como poucos.'
                ]
            },
            {
                titulo: 'Curiosidades',
                lista: [
                    'Tem pavor de aranhas, herança da antiga rivalidade entre Atena e Aracne.',
                    'Percy a chama de "Sabidinha".',
                    'Sonha ser arquiteta e fica encantada com monumentos famosos.',
                    'Os olhos cinzentos são a marca dos filhos de Atena.'
                ]
            }
        ]
    },

    grover: {
        nome: 'Grover Underwood',
        filiacao: 'Sátiro protetor',
        simbolo: 'G',
        cartas: [
            {
                titulo: 'História',
                texto: [
                    'Grover é um sátiro, metade garoto e metade bode, encarregado de encontrar semideuses e levá-los em segurança ao acampamento. Anos antes, falhou ao proteger Thalia, e carregou essa culpa até ser designado para vigiar Percy na Academia Yancy.',
                    'Depois da primeira missão, recebe a licença de buscador e parte atrás do deus Pã, desaparecido há milênios. A jornada transforma o sátiro atrapalhado em um dos maiores defensores da natureza do mundo mitológico.'
                ]
            },
            {
                titulo: 'Habilidades',
                lista: [
                    'Toca uma flauta de bambu capaz de fazer plantas crescerem, quando acerta a música.',
                    'Tem um laço empático com Percy, que permite compartilhar emoções e sonhos.',
                    'Fareja monstros e semideuses a distância.'
                ]
            },
            {
                titulo: 'Curiosidades',
                lista: [
                    'Adora enchiladas e mastiga latas de alumínio como petisco.',
                    'Usa muletas, pés falsos e calças largas para esconder as pernas de bode.',
                    'É vegetariano convicto e ativista ambiental.',
                    'Morre de medo de ser rebaixado pelos sátiros anciãos.'
                ]
            }
        ]
    },

    luke: {
        nome: 'Luke Castellan',
        filiacao: 'Filho de Hermes',
        simbolo: 'L',
        cartas: [
            {
                titulo: 'História',
                texto: [
                    'Filho de Hermes, Luke cresceu com uma mãe atormentada por visões e um pai ausente. Fugiu de casa, protegeu Thalia e Annabeth nas ruas e, no acampamento, tornou-se conselheiro do Chalé 11.',
                    'Uma missão fracassada ao Jardim das Hespérides deixou nele uma cicatriz no rosto e uma mágoa ainda maior contra os deuses. Seduzido pelas promessas de Cronos, torna-se o principal aliado do titã, e seu destino se entrelaça ao de Percy até o último livro.'
                ]
            },
            {
                titulo: 'Armas e habilidades',
                lista: [
                    'Considerado um dos melhores espadachins que o acampamento já teve.',
                    'Usa uma espada de dois metais, bronze celestial e aço, capaz de ferir deuses e mortais.',
                    'Ágil e carismático, convence muitos semideuses a seguirem sua causa.'
                ]
            },
            {
                titulo: 'Curiosidades',
                lista: [
                    'A cicatriz no rosto veio do dragão Ládon, guardião das maçãs douradas.',
                    'Foi ele quem deu a Annabeth sua faca de bronze.',
                    'Presenteia Percy com tênis alados, um presente com segundas intenções.',
                    'Sua história é uma das mais trágicas e discutidas pelos fãs da saga.'
                ]
            }
        ]
    },

    thalia: {
        nome: 'Thalia Grace',
        filiacao: 'Filha de Zeus',
        simbolo: 'T',
        cartas: [
            {
                titulo: 'História',
                texto: [
                    'Thalia fugiu de casa ainda criança e viveu nas ruas ao lado de Luke e, depois, de Annabeth. Perseguidos por monstros a caminho do acampamento, os três foram cercados na colina, e Thalia ficou para trás para que os amigos escapassem.',
                    'No último instante, Zeus a transformou em um pinheiro, cuja magia passou a proteger as fronteiras do acampamento. Anos depois, o Velocino de Ouro a traz de volta, e ela acaba se unindo às Caçadoras de Ártemis como tenente da deusa.'
                ]
            },
            {
                titulo: 'Poderes e armas',
                lista: [
                    'Invoca raios e tempestades, como o pai.',
                    'Luta com uma lança que se estende e com o escudo Égide, decorado com o rosto da Medusa.',
                    'O escudo é tão assustador que faz inimigos recuarem só de olhar.'
                ]
            },
            {
                titulo: 'Curiosidades',
                lista: [
                    'Tem medo de altura, uma ironia para a filha do deus do céu.',
                    'Estilo punk: delineador escuro, jaqueta de couro e botas.',
                    'Como Caçadora de Ártemis, deixou de envelhecer.',
                    'É irmã de Jason Grace, protagonista de Os Heróis do Olimpo.'
                ]
            }
        ]
    },

    nico: {
        nome: 'Nico di Angelo',
        filiacao: 'Filho de Hades',
        simbolo: 'N',
        cartas: [
            {
                titulo: 'História',
                texto: [
                    'Nico nasceu na Itália, nos anos 1930, filho de Hades. Para protegê-lo e à irmã Bianca, o pai os escondeu no Cassino Lótus, em Las Vegas, onde o tempo quase não passa. Quando saíram, décadas depois, pareciam crianças comuns.',
                    'Após perder Bianca, Nico se afasta de todos e passa a vagar entre o mundo dos vivos e o dos mortos. Solitário e desconfiado, acaba sendo decisivo na Batalha de Manhattan, quando traz reforços do Mundo Inferior.'
                ]
            },
            {
                titulo: 'Poderes',
                lista: [
                    'Viaja pelas sombras, aparecendo em qualquer lugar escuro.',
                    'Convoca e comanda os mortos.',
                    'Abre fendas na terra.',
                    'Usa uma espada de ferro estígio, forjada no Mundo Inferior.'
                ]
            },
            {
                titulo: 'Curiosidades',
                lista: [
                    'Quando criança, era fã de um jogo de cartas mitológico.',
                    'Pela data de nascimento, teria mais de setenta anos.',
                    'Costuma surgir e sumir sem aviso, o que assusta os outros campistas.',
                    'Ganha ainda mais destaque nas sagas seguintes de Rick Riordan.'
                ]
            }
        ]
    },

    quiron: {
        nome: 'Quíron',
        filiacao: 'Centauro e mentor',
        simbolo: 'Q',
        cartas: [
            {
                titulo: 'História',
                texto: [
                    'Quíron é um centauro imortal e o maior treinador de heróis da mitologia grega: Hércules, Aquiles e Jasão foram seus alunos. No acampamento, é o diretor de atividades.',
                    'Antes de Percy saber a verdade, Quíron era o Sr. Brunner, seu professor de latim na Academia Yancy, que vivia em uma cadeira de rodas. Foi o primeiro a enxergar o potencial do garoto e a cobrar dele mais do que de qualquer outro aluno.'
                ]
            },
            {
                titulo: 'Habilidades',
                lista: [
                    'Arqueiro excepcional.',
                    'Conhece mitos, profecias e estratégias como ninguém.',
                    'Sua cadeira de rodas mágica esconde a metade cavalo.'
                ]
            },
            {
                titulo: 'Curiosidades',
                lista: [
                    'É filho do titã Cronos, o grande vilão da saga.',
                    'Divide a direção do acampamento com Dionísio, o Sr. D, que está ali de castigo.',
                    'Seus parentes centauros, bem mais bagunceiros, aparecem para ajudar em batalhas.'
                ]
            }
        ]
    },

    tyson: {
        nome: 'Tyson',
        filiacao: 'Ciclope, filho de Poseidon',
        simbolo: 'T',
        cartas: [
            {
                titulo: 'História',
                texto: [
                    'Tyson era um garoto enorme e gentil que vivia nas ruas de Nova York e estudava com Percy. Em O Mar de Monstros, a verdade aparece: ele é um ciclope e meio-irmão de Percy, também filho de Poseidon.',
                    'Apesar da desconfiança inicial dos campistas, Tyson prova seu valor e vai trabalhar nas forjas submarinas do pai. Na guerra contra Cronos, lidera um exército de ciclopes em defesa do Olimpo.'
                ]
            },
            {
                titulo: 'Habilidades',
                lista: [
                    'Força descomunal.',
                    'Resistência ao fogo.',
                    'Ferreiro talentoso, capaz de forjar armas e escudos mágicos.'
                ]
            },
            {
                titulo: 'Curiosidades',
                lista: [
                    'Ama manteiga de amendoim.',
                    'Tem um carinho especial pelos hipocampos, que chama de "pôneis-peixe".',
                    'Chama Percy de "irmão" com orgulho.',
                    'Ciclopes jovens são como crianças, por isso Tyson é tão inocente.'
                ]
            }
        ]
    }
};

/* Velocidade de leitura dos flashcards */
const LEITURA = {
    palavrasPorSegundo: 2.5,   // menor = mais tempo para ler
    tempoMinimo: 12,           // segundos
    tempoExtra: 4              // segundos somados a cada card
};


/* =========================================================
   2. TEMAS DE CORES
========================================================= */

const TEMAS = {
    poseidon: { nome: 'Poseidon', '--ouro': '#d4af5a', '--fundo-escuro': '#071a2c', '--fundo-medio': '#123a5e', '--destaque': '#3fb8c9', '--texto': '#f2ead8' },
    zeus: { nome: 'Zeus · Olimpo', '--ouro': '#e8c879', '--fundo-escuro': '#161226', '--fundo-medio': '#3a2f5a', '--destaque': '#9fb4ff', '--texto': '#f3eee2' },
    hades: { nome: 'Hades', '--ouro': '#b8965a', '--fundo-escuro': '#0a0a0e', '--fundo-medio': '#2b1a2f', '--destaque': '#c0485a', '--texto': '#ece3d6' },
    atena: { nome: 'Atena', '--ouro': '#c9b27a', '--fundo-escuro': '#15181d', '--fundo-medio': '#39424f', '--destaque': '#a9bccb', '--texto': '#eef0ee' },
    acampamento: { nome: 'Acampamento', '--ouro': '#e2b25a', '--fundo-escuro': '#1c1207', '--fundo-medio': '#4d3014', '--destaque': '#ff8c2a', '--texto': '#f6ecd8' },
    escola: { nome: 'Barroco clássico', '--ouro': '#e8c879', '--fundo-escuro': '#24152f', '--fundo-medio': '#453262', '--destaque': '#b99ae0', '--texto': '#e0d4e8' }
};

const VARIAVEIS_COR = ['--ouro', '--fundo-escuro', '--fundo-medio', '--destaque', '--texto'];
const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];


/* =========================================================
   3. UTILIDADES
========================================================= */

const $ = (seletor, base = document) => base.querySelector(seletor);
const $$ = (seletor, base = document) => [...base.querySelectorAll(seletor)];
const raiz = document.documentElement;

const semAnimacoes = () => document.body.classList.contains('sem-animacoes');

/* localStorage protegido (alguns navegadores bloqueiam) */
const memoria = {
    ler(chave, padrao = null) {
        try {
            const valor = localStorage.getItem('pj:' + chave);
            return valor === null ? padrao : JSON.parse(valor);
        } catch (e) { return padrao; }
    },
    salvar(chave, valor) {
        try { localStorage.setItem('pj:' + chave, JSON.stringify(valor)); return true; }
        catch (e) { return false; }
    },
    limparTudo() {
        try {
            Object.keys(localStorage)
                .filter(k => k.startsWith('pj:'))
                .forEach(k => localStorage.removeItem(k));
        } catch (e) { /* nada a fazer */ }
    }
};

let temporizadorAviso;
function mostrarAviso(texto) {
    const aviso = $('#aviso');
    aviso.textContent = texto;
    aviso.classList.add('visivel');
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => aviso.classList.remove('visivel'), 2800);
}

/* Lê um arquivo de imagem e reduz o tamanho para caber no navegador */
function lerImagem(arquivo, ladoMaximo = 1600, qualidade = 0.85) {
    return new Promise((resolver, rejeitar) => {
        const leitor = new FileReader();
        leitor.onerror = rejeitar;
        leitor.onload = () => {
            const img = new Image();
            img.onerror = rejeitar;
            img.onload = () => {
                const escala = Math.min(1, ladoMaximo / Math.max(img.width, img.height));
                const tela = document.createElement('canvas');
                tela.width = Math.round(img.width * escala);
                tela.height = Math.round(img.height * escala);
                tela.getContext('2d').drawImage(img, 0, 0, tela.width, tela.height);
                resolver(tela.toDataURL('image/jpeg', qualidade));
            };
            img.src = leitor.result;
        };
        leitor.readAsDataURL(arquivo);
    });
}


/* =========================================================
   4. TÍTULO INTERATIVO
========================================================= */

function iniciarTitulo() {
    const titulo = $('#titulo');
    const area = $('#titulo-area');
    const topo = $('#inicio');
    const texto = titulo.textContent.trim();

    titulo.setAttribute('aria-label', texto);
    titulo.textContent = '';

    // Separa em palavras e letras
    let indice = 0;
    const palavras = texto.split(/\s+/);
    palavras.forEach((palavra, p) => {
        const caixa = document.createElement('span');
        caixa.className = 'palavra';
        caixa.setAttribute('aria-hidden', 'true');

        [...palavra].forEach(caractere => {
            const letra = document.createElement('span');
            letra.className = 'letra';
            letra.textContent = caractere;
            letra.style.setProperty('--i', indice++);
            caixa.appendChild(letra);
        });

        titulo.appendChild(caixa);
        if (p < palavras.length - 1) titulo.appendChild(document.createTextNode(' '));
    });

    const letras = $$('.letra', titulo);

    // Letras pulam ao passar o mouse
    letras.forEach((letra, n) => {
        letra.addEventListener('pointerenter', () => {
            letra.classList.add('pulo');
            letras[n - 1]?.classList.add('vizinha');
            letras[n + 1]?.classList.add('vizinha');
        });
        letra.addEventListener('pointerleave', () => {
            letra.classList.remove('pulo');
            letras[n - 1]?.classList.remove('vizinha');
            letras[n + 1]?.classList.remove('vizinha');
        });
    });

    // Título inclina em 3D e a luz segue o mouse
    topo.addEventListener('pointermove', evento => {
        const caixa = topo.getBoundingClientRect();
        const x = (evento.clientX - caixa.left) / caixa.width - 0.5;
        const y = (evento.clientY - caixa.top) / caixa.height - 0.5;
        topo.style.setProperty('--luz-x', (x + 0.5) * 100 + '%');
        topo.style.setProperty('--luz-y', (y + 0.5) * 100 + '%');
        if (!semAnimacoes()) {
            area.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
        }
    });
    topo.addEventListener('pointerleave', () => { area.style.transform = ''; });

    // Clique: Zeus lança raios
    titulo.addEventListener('click', () => invocarRaio(letras));
    titulo.addEventListener('keydown', evento => {
        if (evento.key === 'Enter' || evento.key === ' ') {
            evento.preventDefault();
            invocarRaio(letras);
        }
    });
}

const FRASES_RAIO = [
    'Zeus ouviu o seu chamado!',
    'O Olimpo estremece...',
    'Os deuses estão observando.',
    'Um semideus foi reconhecido!',
    'Cuidado com a ira dos deuses!'
];

function invocarRaio(letras) {
    const topo = $('#inicio');
    const flash = $('#flash-raio');
    const titulo = $('#titulo');

    mostrarAviso(FRASES_RAIO[Math.floor(Math.random() * FRASES_RAIO.length)]);
    if (semAnimacoes()) return;

    // Clarão
    flash.classList.remove('ativo');
    void flash.offsetWidth;
    flash.classList.add('ativo');

    // Tremor
    titulo.classList.remove('tremor');
    void titulo.offsetWidth;
    titulo.classList.add('tremor');

    // Raios em posições aleatórias
    const quantidade = 2 + Math.round(Math.random());
    for (let k = 0; k < quantidade; k++) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 60 160');
        svg.setAttribute('preserveAspectRatio', 'none');
        svg.classList.add('raio-svg');
        svg.innerHTML = '<use href="#raio"></use>';
        svg.style.left = (12 + Math.random() * 76) + '%';
        svg.style.setProperty('--rot', (Math.random() * 30 - 15) + 'deg');
        svg.style.animationDelay = (k * 130) + 'ms';
        topo.appendChild(svg);
        setTimeout(() => svg.remove(), 1300);
    }

    // Letras se espalham e voltam
    letras.forEach(letra => {
        letra.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
        letra.style.setProperty('--dy', (Math.random() * -70 - 10) + 'px');
        letra.style.setProperty('--rot', (Math.random() * 50 - 25) + 'deg');
        letra.classList.add('espalhar');
    });
    setTimeout(() => letras.forEach(l => l.classList.remove('espalhar')), 380);
}


/* =========================================================
   5. MENU LATERAL
========================================================= */

const menu = {
    aberto: () => $('#menu-lateral').classList.contains('aberto'),
    alternar(estado) {
        $('#menu-lateral').classList.toggle('aberto', estado);
        $('#menu-sombra').classList.toggle('visivel', estado);
        const botao = $('#botao-menu');
        botao.classList.toggle('ativo', estado);
        botao.setAttribute('aria-expanded', String(estado));
        botao.setAttribute('aria-label', estado ? 'Fechar menu' : 'Abrir menu');
    }
};

function iniciarMenu() {
    $('#botao-menu').addEventListener('click', () => menu.alternar(!menu.aberto()));
    $('#menu-sombra').addEventListener('click', () => menu.alternar(false));
    $$('.menu-link').forEach(link => link.addEventListener('click', () => menu.alternar(false)));

    // Destaca no menu a seção que está na tela
    const links = $$('.menu-link');
    const observador = new IntersectionObserver(entradas => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                links.forEach(link =>
                    link.classList.toggle('ativo', link.getAttribute('href') === '#' + entrada.target.id));
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    $$('#inicio, main section, #autor').forEach(secao => observador.observe(secao));
}


/* =========================================================
   6. REVELAR AO ROLAR + BARRA DE PROGRESSO
========================================================= */

function iniciarRevelacao() {
    // Efeito cascata: cada item entra um pouco depois do anterior
    $$('.grade-personagens > *, .galeria > *, .rodape-grade > *').forEach(item => {
        item.style.setProperty('--i', [...item.parentElement.children].indexOf(item));
    });

    const observador = new IntersectionObserver(entradas => {
        entradas.forEach(entrada => {
            if (!entrada.isIntersecting) return;
            const alvo = entrada.target;
            alvo.classList.add('visivel');
            setTimeout(() => alvo.classList.add('pronto'), 1800);
            observador.unobserve(alvo);
        });
    }, { threshold: 0.12 });

    $$('.revelar').forEach(item => observador.observe(item));

    // Barra de progresso no topo
    const barra = $('#barra-progresso');
    const atualizar = () => {
        const total = document.documentElement.scrollHeight - innerHeight;
        barra.style.setProperty('--progresso', (total > 0 ? scrollY / total * 100 : 0) + '%');
    };
    addEventListener('scroll', atualizar, { passive: true });
    atualizar();
}


/* =========================================================
   7. PARTÍCULAS DOURADAS
========================================================= */

const particulas = (() => {
    const tela = $('#particulas');
    const ctx = tela.getContext('2d');
    let largura, altura, escala, lista = [], idQuadro = null, cor = '#d4af5a';

    function nova(inicio) {
        return {
            x: Math.random() * largura,
            y: inicio ? Math.random() * altura : altura + 10,
            raio: (Math.random() * 1.8 + 0.5) * escala,
            sobe: (Math.random() * 0.35 + 0.12) * escala,
            lado: (Math.random() - 0.5) * 0.15 * escala,
            fase: Math.random() * Math.PI * 2,
            brilho: Math.random() * 0.5 + 0.35
        };
    }

    function redimensionar() {
        escala = Math.min(devicePixelRatio || 1, 2);
        largura = tela.width = innerWidth * escala;
        altura = tela.height = innerHeight * escala;
        tela.style.width = innerWidth + 'px';
        tela.style.height = innerHeight + 'px';
        const quantidade = Math.round(Math.min(90, innerWidth / 16));
        lista = Array.from({ length: quantidade }, () => nova(true));
    }

    function quadro(tempo) {
        ctx.clearRect(0, 0, largura, altura);
        ctx.fillStyle = cor;
        for (const p of lista) {
            p.y -= p.sobe;
            p.x += p.lado + Math.sin(tempo / 1600 + p.fase) * 0.25 * escala;
            if (p.y < -10) Object.assign(p, nova(false));

            const alfa = p.brilho * (0.55 + 0.45 * Math.sin(tempo / 500 + p.fase));
            ctx.globalAlpha = alfa * 0.25;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.raio * 3, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = alfa;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.raio, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
        idQuadro = requestAnimationFrame(quadro);
    }

    addEventListener('resize', () => { if (idQuadro) redimensionar(); });

    return {
        ligar() {
            if (idQuadro) return;
            tela.style.display = '';
            redimensionar();
            idQuadro = requestAnimationFrame(quadro);
        },
        desligar() {
            cancelAnimationFrame(idQuadro);
            idQuadro = null;
            ctx.clearRect(0, 0, largura || 0, altura || 0);
            tela.style.display = 'none';
        },
        atualizarCor() {
            cor = getComputedStyle(raiz).getPropertyValue('--ouro').trim() || cor;
        }
    };
})();


/* =========================================================
   8. IMAGENS: MARCADOR SEM IMAGEM + MODO EDIÇÃO
========================================================= */

function iniciarImagens() {
    const imagens = $$('img[data-editavel]');

    // Mostra a inicial/numeral enquanto não houver imagem
    imagens.forEach(img => {
        const moldura = img.parentElement;
        moldura.classList.add('slot-editavel');
        img.addEventListener('error', () => moldura.classList.add('vazio'));
        img.addEventListener('load', () => moldura.classList.remove('vazio'));
        if (img.complete && img.naturalWidth === 0) moldura.classList.add('vazio');

        // Imagem trocada pelo painel (salva no navegador)
        const salva = memoria.ler('img:' + img.dataset.editavel);
        if (salva) img.src = salva;
    });

    // No modo edição, clicar em uma imagem abre o seletor de arquivo
    const entrada = $('#input-imagem');
    let alvo = null;

    document.addEventListener('click', evento => {
        if (!document.body.classList.contains('modo-edicao')) return;
        const moldura = evento.target.closest('.slot-editavel');
        if (!moldura) return;
        evento.preventDefault();
        evento.stopPropagation();
        alvo = $('img[data-editavel]', moldura);
        entrada.value = '';
        entrada.click();
    }, true);

    entrada.addEventListener('change', async () => {
        const arquivo = entrada.files[0];
        if (!arquivo || !alvo) return;
        try {
            const url = await lerImagem(arquivo, 900, 0.85);
            alvo.src = url;
            const salvou = memoria.salvar('img:' + alvo.dataset.editavel, url);
            mostrarAviso(salvou ? 'Imagem atualizada!' : 'Imagem trocada (grande demais para ficar salva).');
        } catch (e) {
            mostrarAviso('Não foi possível ler essa imagem.');
        }
    });
}


/* =========================================================
   9. FLASHCARDS DOS PERSONAGENS
========================================================= */

const flashcards = (() => {
    const modal = $('#modal-personagem');
    const baralho = $('#baralho');
    const contador = $('#flash-contador');
    const botaoPausa = $('#flash-pausa');
    const botaoAnterior = $('#flash-anterior');
    const botaoProximo = $('#flash-proximo');

    let cartas = [], duracoes = [];
    let atual = 0, decorrido = 0, ultimoTempo = 0;
    let idQuadro = null, comecou = false, pausado = false, concluido = false;
    let temporizadores = [], focoAnterior = null;

    const contarPalavras = el => (el.textContent.trim().match(/\S+/g) || []).length;
    const formatar = s => {
        s = Math.max(0, Math.ceil(s));
        return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    };

    function montar(id) {
        const p = PERSONAGENS[id];

        $('#modal-nome').textContent = p.nome;
        $('#modal-filiacao').textContent = p.filiacao;

        // Retrato pequeno usa a mesma imagem do círculo
        const retrato = $('#modal-retrato');
        const imgRetrato = $('img', retrato);
        const original = $(`.personagem[data-personagem="${id}"] img`);
        retrato.dataset.simbolo = p.simbolo;
        imgRetrato.alt = p.nome;
        const semImagem = !original || original.parentElement.classList.contains('vazio');
        retrato.classList.toggle('vazio', semImagem);
        if (!semImagem) imgRetrato.src = original.currentSrc || original.src;

        // Cria as cartas
        baralho.innerHTML = '';
        cartas = p.cartas.map((dados, n) => {
            const carta = document.createElement('article');
            carta.className = 'flashcard subindo';
            carta.innerHTML = `
                <div class="flash-cabeca">
                    <span class="flash-num">${ROMANOS[n]}</span>
                    <h4></h4>
                </div>
                <div class="flash-corpo"></div>
                <div class="flash-leitura">
                    <div class="barra"><span></span></div>
                    <small><span class="flash-estado">Preparando</span> · <b class="flash-tempo"></b></small>
                </div>`;
            $('h4', carta).textContent = dados.titulo;

            const corpo = $('.flash-corpo', carta);
            (dados.texto || []).forEach(t => {
                const par = document.createElement('p');
                par.textContent = t;
                corpo.appendChild(par);
            });
            if (dados.lista) {
                const ul = document.createElement('ul');
                dados.lista.forEach(t => {
                    const li = document.createElement('li');
                    li.textContent = t;
                    ul.appendChild(li);
                });
                corpo.appendChild(ul);
            }
            baralho.appendChild(carta);
            return carta;
        });

        // Tempo de leitura de cada carta, pelo número de palavras
        duracoes = cartas.map(carta => Math.max(
            LEITURA.tempoMinimo,
            Math.round(contarPalavras($('.flash-corpo', carta)) / LEITURA.palavrasPorSegundo) + LEITURA.tempoExtra
        ));
        cartas.forEach((carta, n) => { $('.flash-tempo', carta).textContent = formatar(duracoes[n]); });
    }

    function posicionarCarta(carta, n) {
        carta.classList.remove('ativo', 'na-pilha', 'lida');
        const posicao = n - atual;
        if (posicao < 0) carta.classList.add('lida');
        else if (posicao === 0) carta.classList.add('ativo');
        else {
            carta.classList.add('na-pilha');
            carta.style.setProperty('--pos', Math.min(posicao, 3));
        }
        carta.setAttribute('aria-hidden', String(posicao !== 0));
    }

    function posicionar() {
        cartas.forEach(posicionarCarta);
        contador.textContent = `${atual + 1} / ${cartas.length}`;
        botaoAnterior.disabled = atual === 0;
        botaoProximo.disabled = atual === cartas.length - 1;
        decorrido = 0;
        concluido = false;
        desenhar();
        atualizarEstado();
    }

    function desenhar() {
        const carta = cartas[atual];
        if (!carta) return;
        const duracao = duracoes[atual];
        $('.barra span', carta).style.width = Math.min(100, decorrido / duracao * 100) + '%';
        $('.flash-tempo', carta).textContent = formatar(duracao - decorrido);
    }

    function atualizarEstado() {
        const carta = cartas[atual];
        botaoPausa.textContent = pausado ? '▶' : '❚❚';
        botaoPausa.setAttribute('aria-label', pausado ? 'Continuar' : 'Pausar');
        if (!carta) return;
        let texto = 'Tempo de leitura';
        if (!comecou) texto = 'Preparando';
        else if (concluido) texto = 'Leitura concluída';
        else if (pausado) texto = 'Pausado';
        else if (atual < cartas.length - 1) texto = 'Próximo card em';
        $('.flash-estado', carta).textContent = texto;
    }

    function quadro(tempo) {
        if (!ultimoTempo) ultimoTempo = tempo;
        const delta = Math.min(0.25, (tempo - ultimoTempo) / 1000);
        ultimoTempo = tempo;

        if (comecou && !pausado && !concluido && !document.hidden) {
            decorrido += delta;
            if (decorrido >= duracoes[atual]) {
                decorrido = duracoes[atual];
                desenhar();
                if (atual < cartas.length - 1) {
                    atual++;
                    posicionar();
                } else {
                    concluido = true;
                    atualizarEstado();
                }
            } else {
                desenhar();
            }
        }
        idQuadro = requestAnimationFrame(quadro);
    }

    function abrir(id, origem) {
        if (!PERSONAGENS[id]) return;
        focoAnterior = origem || null;
        temporizadores.forEach(clearTimeout);
        temporizadores = [];

        montar(id);
        atual = 0; decorrido = 0; comecou = false; pausado = false; concluido = false;

        modal.classList.add('aberto');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('travado');
        contador.textContent = `1 / ${cartas.length}`;
        botaoAnterior.disabled = true;
        botaoProximo.disabled = cartas.length < 2;
        atualizarEstado();

        // As cartas sobem uma a uma (as de trás primeiro)
        const passo = semAnimacoes() ? 0 : 230;
        cartas.forEach((carta, n) => {
            temporizadores.push(setTimeout(() => {
                carta.classList.remove('subindo');
                posicionarCarta(carta, n);
            }, 200 + (cartas.length - 1 - n) * passo));
        });
        temporizadores.push(setTimeout(() => {
            comecou = true;
            atualizarEstado();
        }, 200 + cartas.length * passo + (semAnimacoes() ? 0 : 700)));

        cancelAnimationFrame(idQuadro);
        ultimoTempo = 0;
        idQuadro = requestAnimationFrame(quadro);
        $('#modal-fechar').focus({ preventScroll: true });
    }

    function fechar() {
        modal.classList.remove('aberto');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('travado');
        cancelAnimationFrame(idQuadro);
        idQuadro = null;
        temporizadores.forEach(clearTimeout);
        focoAnterior?.focus({ preventScroll: true });
    }

    function irPara(indice) {
        if (indice < 0 || indice >= cartas.length) return;
        comecou = true;
        atual = indice;
        posicionar();
    }

    function alternarPausa() {
        if (concluido) { irPara(0); pausado = false; atualizarEstado(); return; }
        pausado = !pausado;
        atualizarEstado();
    }

    // Botões
    botaoAnterior.addEventListener('click', () => irPara(atual - 1));
    botaoProximo.addEventListener('click', () => irPara(atual + 1));
    botaoPausa.addEventListener('click', alternarPausa);
    $$('[data-fechar]', modal).forEach(el => el.addEventListener('click', fechar));

    // Clique nos personagens
    $$('.personagem').forEach(botao => {
        botao.addEventListener('click', () => abrir(botao.dataset.personagem, botao));
    });

    return {
        aberto: () => modal.classList.contains('aberto'),
        fechar,
        proximo: () => irPara(atual + 1),
        anterior: () => irPara(atual - 1),
        alternarPausa
    };
})();


/* =========================================================
   10. GALERIA: LIGHTBOX E INCLINAÇÃO 3D
========================================================= */

const lightbox = {
    aberto: () => $('#lightbox').classList.contains('aberto'),
    abrir(cenario) {
        const img = $('.cenario-imagem img', cenario);
        if (img.parentElement.classList.contains('vazio')) {
            mostrarAviso('Adicione uma imagem: pasta "imagens" ou Modo edição no painel.');
            return;
        }
        $('#lightbox-img').src = img.currentSrc || img.src;
        $('#lightbox-img').alt = img.alt;
        $('#lightbox-titulo').textContent = $('h3', cenario).textContent;
        $('#lightbox-texto').textContent = $('figcaption p:last-child', cenario).textContent;
        $('#lightbox').classList.add('aberto');
        $('#lightbox').setAttribute('aria-hidden', 'false');
        document.body.classList.add('travado');
    },
    fechar() {
        $('#lightbox').classList.remove('aberto');
        $('#lightbox').setAttribute('aria-hidden', 'true');
        document.body.classList.remove('travado');
    }
};

function iniciarGaleria() {
    $$('.cenario').forEach(cenario => {
        $('.cenario-imagem', cenario).addEventListener('click', () => lightbox.abrir(cenario));

        cenario.addEventListener('pointermove', evento => {
            if (semAnimacoes() || evento.pointerType !== 'mouse') return;
            const caixa = cenario.getBoundingClientRect();
            const x = (evento.clientX - caixa.left) / caixa.width - 0.5;
            const y = (evento.clientY - caixa.top) / caixa.height - 0.5;
            cenario.style.setProperty('--rx', (x * 10) + 'deg');
            cenario.style.setProperty('--ry', (-y * 8) + 'deg');
        });
        cenario.addEventListener('pointerleave', () => {
            cenario.style.setProperty('--rx', '0deg');
            cenario.style.setProperty('--ry', '0deg');
        });
    });

    $$('#lightbox [data-fechar]').forEach(el => el.addEventListener('click', lightbox.fechar));
}


/* =========================================================
   11. PAINEL DE PERSONALIZAÇÃO
========================================================= */

const config = {
    tema: 'poseidon',
    cores: {},
    opacTopo: 55,
    opacPagina: 30,
    particulas: true,
    animacoes: true
};

const painel = {
    aberto: () => $('#painel').classList.contains('aberto'),
    alternar(estado) {
        $('#painel').classList.toggle('aberto', estado);
        $('#painel').setAttribute('aria-hidden', String(!estado));
    }
};

function salvarConfig() {
    memoria.salvar('config', config);
}

function aplicarCores(cores) {
    VARIAVEIS_COR.forEach(variavel => {
        if (cores[variavel]) raiz.style.setProperty(variavel, cores[variavel]);
    });
    sincronizarCampos();
    particulas.atualizarCor();
}

function aplicarTema(chave) {
    const tema = TEMAS[chave];
    if (!tema) return;
    config.tema = chave;
    config.cores = {};
    VARIAVEIS_COR.forEach(v => { config.cores[v] = tema[v]; });
    aplicarCores(config.cores);
    marcarTema();
    salvarConfig();
}

function marcarTema() {
    $$('.tema').forEach(botao => botao.classList.toggle('selecionado', botao.dataset.tema === config.tema));
}

function sincronizarCampos() {
    const estilos = getComputedStyle(raiz);
    $$('[data-cor]').forEach(campo => {
        const valor = estilos.getPropertyValue(campo.dataset.cor).trim();
        if (/^#[0-9a-f]{6}$/i.test(valor)) campo.value = valor;
    });
    $('[data-opacidade="topo"]').value = config.opacTopo;
    $('[data-opacidade="pagina"]').value = config.opacPagina;
    $('#opcao-particulas').checked = config.particulas;
    $('#opcao-animacoes').checked = config.animacoes;
}

function aplicarFundo(qual, valor) {
    const variavel = qual === 'topo' ? '--bg-topo' : '--bg-pagina';
    if (valor === null) raiz.style.removeProperty(variavel);           // volta ao CSS
    else if (valor === 'none') raiz.style.setProperty(variavel, 'none'); // removido
    else raiz.style.setProperty(variavel, `url("${valor}")`);
}

function iniciarPainel() {
    // Botões de abrir/fechar
    $('#botao-painel').addEventListener('click', () => painel.alternar(!painel.aberto()));
    $('#fechar-painel').addEventListener('click', () => painel.alternar(false));
    ['#abrir-painel-menu', '#abrir-painel-rodape'].forEach(sel => {
        $(sel).addEventListener('click', () => { menu.alternar(false); painel.alternar(true); });
    });

    // Temas prontos
    const caixaTemas = $('#temas');
    Object.entries(TEMAS).forEach(([chave, tema]) => {
        const botao = document.createElement('button');
        botao.className = 'tema';
        botao.dataset.tema = chave;
        botao.innerHTML = `<span class="amostras">${['--fundo-escuro', '--fundo-medio', '--ouro', '--destaque']
            .map(v => `<i style="background:${tema[v]}"></i>`).join('')}</span><span>${tema.nome}</span>`;
        botao.addEventListener('click', () => aplicarTema(chave));
        caixaTemas.appendChild(botao);
    });

    // Cores individuais
    $$('[data-cor]').forEach(campo => {
        campo.addEventListener('input', () => {
            raiz.style.setProperty(campo.dataset.cor, campo.value);
            config.cores[campo.dataset.cor] = campo.value;
            config.tema = null;
            marcarTema();
            particulas.atualizarCor();
            salvarConfig();
        });
    });

    // Imagens de fundo
    $$('[data-fundo]').forEach(campo => {
        campo.addEventListener('change', async () => {
            const arquivo = campo.files[0];
            if (!arquivo) return;
            try {
                const url = await lerImagem(arquivo, 1920, 0.82);
                aplicarFundo(campo.dataset.fundo, url);
                const salvou = memoria.salvar('fundo:' + campo.dataset.fundo, url);
                mostrarAviso(salvou ? 'Fundo aplicado!' : 'Fundo aplicado (grande demais para ficar salvo).');
            } catch (e) {
                mostrarAviso('Não foi possível ler essa imagem.');
            }
            campo.value = '';
        });
    });

    $$('[data-remover-fundo]').forEach(botao => {
        botao.addEventListener('click', () => {
            aplicarFundo(botao.dataset.removerFundo, 'none');
            memoria.salvar('fundo:' + botao.dataset.removerFundo, 'none');
            mostrarAviso('Fundo removido.');
        });
    });

    // Visibilidade dos fundos
    $$('[data-opacidade]').forEach(faixa => {
        faixa.addEventListener('input', () => {
            const qual = faixa.dataset.opacidade;
            raiz.style.setProperty(qual === 'topo' ? '--opac-topo' : '--opac-pagina', faixa.value / 100);
            config[qual === 'topo' ? 'opacTopo' : 'opacPagina'] = Number(faixa.value);
            salvarConfig();
        });
    });

    // Modo edição de imagens
    $('#modo-edicao').addEventListener('change', evento => {
        const ligado = evento.target.checked;
        document.body.classList.toggle('modo-edicao', ligado);
        mostrarAviso(ligado ? 'Clique em qualquer imagem para trocá-la.' : 'Modo edição desligado.');
        if (ligado && innerWidth < 700) painel.alternar(false);
    });

    // Efeitos
    $('#opcao-particulas').addEventListener('change', evento => {
        config.particulas = evento.target.checked;
        config.particulas ? particulas.ligar() : particulas.desligar();
        salvarConfig();
    });

    $('#opcao-animacoes').addEventListener('change', evento => {
        config.animacoes = evento.target.checked;
        document.body.classList.toggle('sem-animacoes', !config.animacoes);
        salvarConfig();
    });

    // Restaurar tudo
    $('#resetar').addEventListener('click', () => {
        if (!confirm('Restaurar cores, fundos e imagens originais?')) return;
        memoria.limparTudo();
        location.reload();
    });
}

function carregarConfig() {
    const salva = memoria.ler('config');
    if (salva) {
        Object.assign(config, salva);
    } else if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        config.animacoes = false;
        config.particulas = false;
    }

    if (config.cores && Object.keys(config.cores).length) aplicarCores(config.cores);
    marcarTema();

    raiz.style.setProperty('--opac-topo', config.opacTopo / 100);
    raiz.style.setProperty('--opac-pagina', config.opacPagina / 100);

    ['topo', 'pagina'].forEach(qual => {
        const fundo = memoria.ler('fundo:' + qual);
        if (fundo) aplicarFundo(qual, fundo);
    });

    document.body.classList.toggle('sem-animacoes', !config.animacoes);
    particulas.atualizarCor();
    if (config.particulas) particulas.ligar(); else particulas.desligar();

    sincronizarCampos();
}


/* =========================================================
   12. TECLADO E INÍCIO
========================================================= */

document.addEventListener('keydown', evento => {
    if (evento.key === 'Escape') {
        if (lightbox.aberto()) lightbox.fechar();
        else if (flashcards.aberto()) flashcards.fechar();
        else if (painel.aberto()) painel.alternar(false);
        else if (menu.aberto()) menu.alternar(false);
        return;
    }

    if (flashcards.aberto()) {
        if (evento.key === 'ArrowRight') flashcards.proximo();
        if (evento.key === 'ArrowLeft') flashcards.anterior();
        if (evento.key === ' ' && evento.target.tagName !== 'BUTTON') {
            evento.preventDefault();
            flashcards.alternarPausa();
        }
    }
});

iniciarTitulo();
iniciarMenu();
iniciarImagens();
iniciarGaleria();
iniciarPainel();
carregarConfig();
iniciarRevelacao();
