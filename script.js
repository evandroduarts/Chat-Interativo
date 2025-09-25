/*
 * script.js
 * Lógica do Chat CTG Gaúcho (Compatível com o CSS Dark/Light Mode)
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const conversationDisplay = document.getElementById('conversation-display');
    const choicesArea = document.getElementById('choices-area');
    const restartButton = document.getElementById('restart-button');
    const themeToggle = document.getElementById('theme-toggle');
    const messageBox = document.getElementById('message-box');
    const messageText = document.getElementById('message-text');
    const closeMessageBtn = document.getElementById('close-message-btn');
    const body = document.body; // Referência ao body para o tema

    // --- Links de Imagens (Utilizados para a Imagem grande do Nó e os Cards) ---
    const IMAGES = {
        // A SUA NOVA IMAGEM AGORA É A FOTO_GRUPO_INICIAL
        FOTO_GRUPO_INICIAL: 'https://i.ytimg.com/vi/G1N10E2wkhA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAerZycCx-3FRMuyyJYcvr9ID1Nxg', // <--- Assumindo que '35 ctg.jpg' está na mesma pasta.
                                          // Se for hospedada, substitua por exemplo: 'https://seusite.com/caminho/35 ctg.jpg'
        
        // Links existentes (mantidos para o resto do chat)
        CHIMARRAO: 'https://i.ibb.co/wJ2c5Xg/chimarrao-start.jpg', 
        CTG_ENTRADA: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaTcQz16HRndI4Rw87IX8fCosAdhy7R4xorczWF1OkDztxHAb-ez_noec9p3gkQgxiWz4&usqp=CAU',
        PAIXAO_CORTES: 'https://www.oexplorador.com.br/exp/wp-content/uploads/imagens-old/ft_imagem_26065_4836_12072012.jpg',
        GAITA: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1JJ21fRqFRUW60mZkNo01MtsleFJ1pwc-hN3Wuvk8rBAPLlGxjWoZmiCF6A79K41Ne4A&usqp=CAU',
        DANCAS_GERAL: 'https://i.ytimg.com/vi/_Nz3GD8ov88/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGFwgTyhlMA8=&rs=AOn4CLDsaKhxpUYAA4BunFUf-z70KhJIqQ',
        COUPLE_SALON: 'https://i.ytimg.com/vi/M4Zz8nqqn0g/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGFkgYShlMA8=&rs=AOn4CLD7v-l2ybuvnK_Wd1qXE1xM65EG6A',
        XOTE: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTLJU3Ct8-T8uIBU_SLaviiV_3PIAA2ar5-w&s',
        MILONGA: 'https://i.ytimg.com/vi/82QBlt3kb48/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGGUgXyhQMA8=&rs=AOn4CLAhNPApoP_Hm9YRoR6eojXXGwLKpA',
        INVERNADA_GROUP: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVnwp1piWU8uLqjUSpV4i7S8x-StRhaQg-Fw&s',
        RODEIO: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuuU_-EXUOPnlLPd5V-7qzuDy0VnXs-Ohfew&s',
        CHIMARRITA: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3eeNGAESFZrCtMqGy1sedW8lL9PS0jp2Umg&s',
        MACANICO: 'https://i.ytimg.com/vi/GB0H0yLZt04/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGGUgRSg_MA8=&rs=AOn4CLCvlPtZ3NtlcmSmx9iXY7aYmxEgQw',
        PEZINHO: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3PEzC_0cPWzV4epHnejmwhYZa6HUfcOOk_g&s',
        TATU: 'https://i.ytimg.com/vi/1d6NMz4nbo0/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGGUgXyhNMA8=&rs=AOn4CLDsIG0CwGiBQVDfuRdvzrZ8_Iz6Lg',
        CHULA: 'https://www.gaz.com.br/uploads/2019/11/Chula-2.jpeg',
        SECRETARIA: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkp1uRwxaQ1sam352Zonics-BSc8CxII1pog&s'
    };

    // --- Nós da Conversa (Lógica do Chatbot) ---
    const conversationNodes = {
        'start': {
            message: 'Buenas! Em que posso ajudar com a nossa gauchada hoje?',
            choices: [
                { text: 'Informações sobre o 35 CTG.', nextNodeId: 'ctg_35_info' },
                { text: 'Danças Tradicionais Gaúchas.', nextNodeId: 'dances_menu' },
                { text: 'Rodeios, Eventos e Inscrições.', nextNodeId: 'events_info' }
            ],
            img: IMAGES.FOTO_GRUPO_INICIAL // <--- AGORA USA A NOVA IMAGEM!
        },

        // --- NÓS DO 35 CTG ---
        'ctg_35_info': {
            message: 'O 35 CTG é a primeira entidade tradicionalista do Brasil, fundada em 1948. Carrega uma história rica. O que gostaria de saber?',
            choices: [
                { text: 'Fundação e História.', nextNodeId: 'ctg_35_history' },
                { text: 'Programação Semanal.', nextNodeId: 'ctg_35_schedule' },
                { text: 'Voltar ao início', nextNodeId: 'start' }
            ],
            img: IMAGES.CTG_ENTRADA
        },
        'ctg_35_history': {
            message: 'O nome "35" vem do ano em que a comitiva de Paixão Côrtes acampou no 35° acampamento farroupilha. Um marco do pioneirismo tradicionalista!',
            choices: [
                { text: 'Ver a Programação Semanal.', nextNodeId: 'ctg_35_schedule' },
                { text: 'Voltar ao Menu do 35 CTG', nextNodeId: 'ctg_35_info' }
            ],
            img: IMAGES.PAIXAO_CORTES
        },
        'ctg_35_schedule': {
            message: 'Nossa rotina é intensa: Ensaios de invernadas (Terça e Quinta), aulas de instrumentos (gaita e violão - Segunda e Quarta) e Fandango nas sextas e sábados. Consulte nosso mural físico para detalhes de horários!',
            choices: [
                { text: 'Voltar ao Menu do 35 CTG', nextNodeId: 'ctg_35_info' },
                { text: 'Danças Tradicionais', nextNodeId: 'dances_menu' }
            ],
            img: IMAGES.GAITA
        },

        // --- NÓS DE DANÇAS ---
        'dances_menu': {
            message: 'As danças de salão (para divertir no fandango) ou as danças de invernada (para competir e preservar)?',
            choices: [
                { text: 'Danças de Salão (Fandango).', nextNodeId: 'salon_dances' },
                { text: 'Danças de Invernada (Competição).', nextNodeId: 'invernada_dances' },
                { text: 'Voltar ao início', nextNodeId: 'start' }
            ],
            img: IMAGES.DANCAS_GERAL
        },
        'salon_dances': {
            message: 'Quais são as danças mais populares para se bailar num bom fandango gaúcho?',
            choices: [
                { text: 'Xote e Vaneira.', nextNodeId: 'salon_xote_vaneira' },
                { text: 'Milonga e Bugio.', nextNodeId: 'salon_milonga_bugio' },
                { text: 'Voltar ao Menu de Danças', nextNodeId: 'dances_menu' }
            ],
            img: IMAGES.COUPLE_SALON
        },
        'salon_xote_vaneira': {
            message: 'O Xote é tranquilo (1, 2, 3, para), ideal para iniciantes. A Vaneira é mais ligeira e alegre (1, 2, 3), sendo o Vaneirão a versão mais rápida e a Vaneirinha a mais lenta.',
            choices: [
                { text: 'Danças Competitivas', nextNodeId: 'invernada_dances' },
                { text: 'Encerrar a Prosa', nextNodeId: 'end_conversation' }
            ],
            img: IMAGES.XOTE
        },
        'salon_milonga_bugio': {
            message: 'A Milonga é mais lenta e cadenciada, com forte influência platina. O Bugio tem um ritmo único, imitando o "ronco da onça", e é a única dança gaúcha com síncope!',
            choices: [
                { text: 'Danças Competitivas', nextNodeId: 'invernada_dances' },
                { text: 'Encerrar a Prosa', nextNodeId: 'end_conversation' }
            ],
            img: IMAGES.MILONGA
        },
        'invernada_dances': {
            message: 'Nossas invernadas competem anualmente em eventos como o ENART. Veja exemplos do nosso repertório artístico:',
            choices: [
                { text: 'O que é Invernada?', nextNodeId: 'invernada_explanation' },
                { text: 'Voltar ao Menu de Danças', nextNodeId: 'dances_menu' }
            ],
            products: [ // O seu CSS estiliza esses cards
                { name: 'Chimarrita', img: IMAGES.CHIMARRITA },
                { name: 'Maçanico', img: IMAGES.MACANICO },
                { name: 'Pezinho', img: IMAGES.PEZINHO },
                { name: 'Tatu de Castanholas', img: IMAGES.TATU },
                { name: 'Chula', img: IMAGES.CHULA }
            ]
        },
        'invernada_explanation': {
            message: 'Invernada é o grupo de dançarinos (Mirim, Juvenil, Adulta, Xirua) que representa o CTG em concursos de arte e cultura. Exige rigor técnico, disciplina e pesquisa.',
            choices: [
                { text: 'Ver Danças de Invernada', nextNodeId: 'invernada_dances' },
                { text: 'Voltar ao início', nextNodeId: 'start' }
            ],
            img: IMAGES.INVERNADA_GROUP
        },

        // --- NÓS DE EVENTOS ---
        'events_info': {
            message: 'Para inscrições ou ingressos, consulte a Secretaria. Qual o seu interesse?',
            choices: [
                { text: 'Inscrição para Rodeio/Curso.', nextNodeId: 'end_registration_info' },
                { text: 'Preço do Fandango.', nextNodeId: 'end_registration_info' },
                { text: 'Voltar ao início', nextNodeId: 'start' }
            ],
            img: IMAGES.RODEIO
        },

        // --- NÓS FINAIS ---
        'end_registration_info': {
            message: 'Certo! Para informações detalhadas, entre em contato com a Secretaria do 35 CTG: (XX) XXXX-XXXX ou acesse [www.35ctg.com.br](http://www.35ctg.com.br).', 
            choices: [
                { text: 'Voltar ao início', nextNodeId: 'start' },
                { text: 'Encerrar a Prosa', nextNodeId: 'end_conversation' }
            ],
            img: IMAGES.SECRETARIA
        },
        'end_conversation': {
            message: 'Feito! Foi um prazer prosear contigo. Um abraço e volte sempre!',
            choices: [
                { text: 'Iniciar nova prosa', nextNodeId: 'start' }
            ]
        }
    };

    let currentNodeId = 'start';
    let typingTimeout;

    // --- Funções de UX (Digitando, Mensagens, Modal) ---
    function showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('typing');
        typingDiv.textContent = 'Digitando...';
        typingDiv.id = 'typing-indicator';
        conversationDisplay.appendChild(typingDiv);
        conversationDisplay.scrollTop = conversationDisplay.scrollHeight;
    }

    function removeTyping() {
        const typingDiv = document.getElementById('typing-indicator');
        if (typingDiv) typingDiv.remove();
    }

    function isLightMode() {
        return body.classList.contains('light-mode');
    }

    // Adiciona a imagem e a mensagem do bot com simulação de digitação
    function addBotMessageWithTyping(text, imageUrl = null) {
        showTyping();
        clearTimeout(typingTimeout);
        typingTimeout = setTimeout(() => {
            removeTyping();
            addMessageToDisplay(text, 'bot');
            
            if (imageUrl) {
                // Cria o container da imagem que se alinha como uma mensagem
                const imgContainer = document.createElement('div');
                imgContainer.classList.add('message', 'bot-message', 'bot-image-container');
                imgContainer.style.background = 'transparent'; 
                imgContainer.style.boxShadow = 'none'; 
                imgContainer.style.padding = '0'; 
                imgContainer.style.alignSelf = 'flex-start';
                imgContainer.style.maxWidth = '75%'; // Mesma largura máxima da mensagem

                const imgElement = document.createElement('img');
                imgElement.src = imageUrl;
                imgElement.alt = "Imagem relacionada";
                imgElement.style.maxWidth = '100%';
                imgElement.style.borderRadius = '8px';
                imgElement.style.marginTop = '10px';
                
                // Aplica/Remove filtro P&B conforme o tema
                imgElement.style.filter = isLightMode() ? 'grayscale(0%)' : 'grayscale(80%)';
                imgElement.style.transition = 'filter 0.3s ease';

                imgContainer.appendChild(imgElement);

                conversationDisplay.appendChild(imgContainer);
                conversationDisplay.scrollTop = conversationDisplay.scrollHeight;
            }
        }, 800);
    }


    function addMessageToDisplay(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        // Nota: O conteúdo do ícone é definido no seu CSS usando ::before
        messageDiv.textContent = text;
        conversationDisplay.appendChild(messageDiv);
        conversationDisplay.scrollTop = conversationDisplay.scrollHeight;
    }

    // --- Função Principal de Display ---
    function displayNode(nodeId) {
        const node = conversationNodes[nodeId];
        if (!node) return;
        
        // 1. Adiciona a mensagem do Bot (e imagem do nó, se existir)
        addBotMessageWithTyping(node.message, node.img); 
        choicesArea.innerHTML = '';

        // 2. Renderiza os Cards (Produtos/Danças) - Espera a digitação terminar
        const cardDelay = 800; // Tempo de espera igual ao da digitação
        
        if (node.products) {
            setTimeout(() => {
                const container = document.createElement('div');
                container.classList.add('products-container');

                node.products.forEach(prod => {
                    const card = document.createElement('div');
                    card.classList.add('product-card');

                    const img = document.createElement('img');
                    img.src = prod.img;
                    img.alt = prod.name;
                    // O filtro P&B para o card é gerenciado primariamente pelo CSS e pelo toggle.
                    img.style.filter = isLightMode() ? 'grayscale(0%)' : 'grayscale(80%)';

                    const title = document.createElement('h3');
                    title.textContent = prod.name;

                    const btn = document.createElement('button');
                    btn.textContent = 'Ver Detalhes';
                    btn.addEventListener('click', () => {
                        messageText.textContent = `A dança "${prod.name}" faz parte do repertório de invernada e exige rigor técnico, postura e figurino de época. É dançada em competições de arte e cultura gaúcha.`;
                        messageBox.style.display = 'flex';
                    });

                    card.appendChild(img);
                    card.appendChild(title);
                    card.appendChild(btn);
                    container.appendChild(card);
                });

                conversationDisplay.appendChild(container);
                conversationDisplay.scrollTop = conversationDisplay.scrollHeight;
                
            }, cardDelay);
        }

        // 3. Renderiza os Botões de Escolha (Atraso de +500ms se houver cards, ou só o cardDelay)
        const choiceDelay = node.products ? cardDelay + 500 : cardDelay;
        setTimeout(() => {
            node.choices.forEach(choice => {
                const button = document.createElement('button');
                button.classList.add('choice-button');
                button.textContent = choice.text;
                button.addEventListener('click', () => handleChoice(choice.text, choice.nextNodeId));
                choicesArea.appendChild(button);
            });
        }, choiceDelay);
    }

    // --- Função de Lidar com Escolha ---
    function handleChoice(choiceText, nextNodeId) {
        addMessageToDisplay(choiceText, 'user');
        currentNodeId = nextNodeId;
        // Limpa a área de escolhas antes de ir para o próximo nó
        choicesArea.innerHTML = ''; 
        displayNode(currentNodeId);
    }

    // --- Função de Reiniciar Conversa ---
    function restartConversation() {
        if (confirm('Tem certeza que deseja reiniciar a prosa e começar um novo mate?')) {
            // Limpa o display e reinicia do nó 'start'
            conversationDisplay.innerHTML = ''; 
            choicesArea.innerHTML = '';
            currentNodeId = 'start';
            displayNode(currentNodeId);
        }
    }

    // --- Listeners de Evento ---
    themeToggle.addEventListener('click', () => {
        // Alterna a classe light-mode no body
        body.classList.toggle('light-mode');
        themeToggle.textContent = isLightMode() ? '🌞' : '🌙';
        
        // Aplica o filtro P&B / Cor para as imagens que já estão na tela, em sincronia com o CSS.
        const filterStyle = isLightMode() ? 'grayscale(0%)' : 'grayscale(80%)';
        
        // Imagens de Nó (Imagem grande)
        document.querySelectorAll('.bot-image-container img').forEach(img => {
            img.style.filter = filterStyle;
        });
        
        // Imagens de Card (Produtos)
        document.querySelectorAll('.product-card img').forEach(img => {
            img.style.filter = filterStyle;
        });
    });

    closeMessageBtn.addEventListener('click', () => messageBox.style.display = 'none');
    messageBox.addEventListener('click', e => { 
        if (e.target === messageBox) messageBox.style.display = 'none'; 
    });

    restartButton.addEventListener('click', restartConversation);
    
    // Inicia a conversa (garante que o display inicie vazio e a primeira mensagem seja gerada pelo displayNode)
    conversationDisplay.innerHTML = ''; 
    displayNode(currentNodeId);
});