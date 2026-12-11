/* Turncore e Streetcrown em português (tradução; prevalece a versão francesa). */
const SUP = 'https://deepfortgames.com/support/';
const G = 'https://support.google.com/googleplay/answer/2479637', A = 'https://reportaproblem.apple.com';
export default {
  tcPrivacy: {
    title: 'Política de privacidade do Turncore', updated: 'Última atualização: 11 de dezembro de 2026',
    s: [
      ['Quem somos?', [`Turncore é um jogo publicado pela Deepfort Games ({{SOCIETE}}). Responsável pelo tratamento: Deepfort Games. Para qualquer dúvida: ${SUP} ou {{EMAIL}}.`]],
      ['O essencial', [
        '• Sem conta nem cadastro. A Deepfort Games não tem servidor para o jogo e não recebe nenhum dado pessoal, a não ser que você nos escreva.',
        '• Seu progresso e suas configurações ficam no seu aparelho.',
        '• O jogo não mostra anúncios e não usa nenhuma ferramenta de estatísticas ou de rastreamento.',
        '• As compras passam pela App Store ou pelo Google Play: nunca vemos seus dados de pagamento.']],
      ['Dados salvos no seu aparelho', [
        'O jogo salva no seu aparelho: seu nível de jogador, suas engrenagens e gemas, seus recordes, o que você desbloqueou (Oficina, Caderno, emblemas, Passe), sua partida em andamento, suas configurações (idioma, som, música, economia de bateria) e a lista de compras já entregues. Esses dados não são enviados para nós.',
        'Eles são apagados se você desinstalar o jogo ou apagar os dados dele; você também pode zerar tudo em Ajustes › Conta › Apagar o progresso. Se o backup do seu aparelho (iCloud ou backup do Android) estiver ativado, esses dados podem ser incluídos nele; esse backup é gerenciado pela Apple ou pelo Google, não por nós.']],
      ['Publicidade e estatísticas', [
        'Hoje, o Turncore não mostra anúncios, não contém nenhuma ferramenta de medição de audiência e não usa o identificador de publicidade do seu aparelho.',
        'Se um dia adicionarmos publicidade ou estatísticas, esta política será atualizada antes, o nome do fornecedor será indicado aqui e o jogo pedirá seu consentimento quando a lei exigir.']],
      ['Compras no jogo', [
        'As gemas, “Sem anúncios”, o Pacote inicial e o Passe dourado são pagos pelo sistema de compras integradas da App Store (Apple) ou do Google Play (Google), segundo as políticas de privacidade deles. A Deepfort Games não recebe seu nome, seu e-mail nem seus dados de pagamento. O jogo recebe apenas, no seu aparelho, o necessário para entregar o conteúdo comprado (identificadores do produto e do pedido). “Restaurar compras” consulta a App Store ou o Google Play. Para um reembolso, procure a loja onde você pagou.']],
      ['Se você nos escrever', [
        `Se você nos contatar (formulário “Ajuda e contato” em ${SUP} ou e-mail), recebemos seu endereço de e-mail, sua mensagem e, se você vier do jogo, o nome do jogo, a versão e o tipo de aparelho (iPhone, iPad ou Android). O formulário é enviado pelo serviço Web3Forms (https://web3forms.com), que nos encaminha a mensagem por e-mail. Usamos essas informações só para responder a você (base: nosso interesse legítimo em tratar seu pedido) e as guardamos no máximo 3 anos após nossa última troca.`]],
      ['O que não fazemos', [
        '• Sem conta, sem mensagens entre jogadores, sem localização.',
        '• Nenhum acesso aos seus contatos, fotos, arquivos, microfone ou câmera.',
        '• Nenhuma venda ou aluguel de dados.']],
      ['Idade', ['O Turncore é destinado a jogadores a partir de 13 anos; não foi feito para crianças com menos de 13 anos. Menores devem pedir autorização a um responsável antes de qualquer compra.']],
      ['Bases legais, conservação e transferências', ['Os dados salvos no seu aparelho são necessários para o funcionamento do jogo (salvar seu progresso) e ficam lá enquanto o jogo estiver instalado ou até você apagá-los. A entrega e a restauração das compras são necessárias para fornecer o que você comprou. Apple, Google e Web3Forms podem tratar dados fora da União Europeia, segundo suas próprias regras e com as garantias previstas pelo direito europeu.']],
      ['Seus direitos', [`Você pode pedir acesso aos seus dados, a retificação, o apagamento ou se opor ao uso deles. Como a Deepfort Games não guarda nenhum dado de jogo sobre você, o mais simples é usar Ajustes › Conta › Apagar o progresso no jogo. Você também pode nos escrever por ${SUP} ou para {{EMAIL}} e, na França, recorrer à CNIL (https://www.cnil.fr).`]],
      ['Mudanças', ['Se esta política mudar, a data no topo da página é atualizada; qualquer mudança importante é avisada no jogo.']],
    ],
  },
  tcFaq: { faq: 'Perguntas frequentes', q: [
    ['Quando o Turncore será lançado?', ['O jogo está em produção. A data de lançamento será anunciada nesta página e na página do jogo: https://deepfortgames.com/turncore/']],
    ['Em quais aparelhos será possível jogar?', ['O Turncore será lançado para iPhone e iPad (App Store) e Android (Google Play). Ele é jogado na horizontal.']],
    ['Paguei, mas não recebi minha compra', [
      '1. Verifique sua conexão com a Internet, feche o jogo por completo e abra de novo.',
      '2. Vá em Ajustes › Conta › Restaurar compras.',
      '3. Verifique se você está conectado à mesma conta Google ou Apple usada na compra.',
      '4. Se nada mudar, escreva para nós pelo formulário abaixo informando o número do pedido do recibo recebido por e-mail (Google Play: começa com GPA.; ou o número do pedido da Apple).',
      `Pagamentos e reembolsos são gerenciados pelo Google e pela Apple, não por nós. Google Play: ${G} · App Store: ${A}`]],
    ['Como restaurar minhas compras?', [
      'Vá em Ajustes › Conta › Restaurar compras (o botão também fica embaixo na Loja), conectado à conta Google ou Apple usada na compra. “Sem anúncios” e o Pacote inicial voltam de graça, no mesmo aparelho ou em um novo.',
      'As gemas e o Passe dourado são usados no momento da compra: não podem ser restaurados.',
      'Uma compra feita no Android não é restaurada no iPhone ou iPad, e vice-versa: cada loja guarda suas próprias compras.']],
    ['Perdi meu progresso', [
      'O Turncore não tem conta: sua partida é salva apenas no seu aparelho. Não temos nenhuma cópia e não podemos recuperá-la.',
      'Ela é apagada se você desinstalar o jogo, apagar os dados dele ou usar Ajustes › Conta › Apagar o progresso.',
      'Para mantê-la ao trocar de aparelho, ative o backup (backup do Google no Android, iCloud no iPhone e iPad) e restaure no novo: dependendo do aparelho, os dados do jogo vão junto.',
      'Suas compras “Sem anúncios” e Pacote inicial sempre podem ser restauradas (veja a pergunta anterior).']],
    ['Quais dados o jogo usa?', ['Nenhum dado sai do seu aparelho: sem conta, sem anúncios, sem estatísticas. Tudo é explicado na política de privacidade: https://deepfortgames.com/turncore/confidentialite/']],
    ['Quero testar o jogo antes do lançamento', ['Escreva para nós pelo formulário abaixo informando seu aparelho (iPhone, iPad ou Android). Entraremos em contato quando houver uma versão de teste pronta.']],
  ] },
  scPrivacy: {
    title: 'Política de privacidade do Streetcrown', updated: 'Última atualização: 11 de dezembro de 2026',
    s: [
      ['Quem somos?', [`Streetcrown é um jogo publicado pela Deepfort Games ({{SOCIETE}}). Responsável pelo tratamento: Deepfort Games. Para qualquer dúvida: ${SUP} ou {{EMAIL}}.`]],
      ['O essencial', [
        '• Sem conta nem cadastro. A Deepfort Games não tem servidor para o jogo e não recebe nenhum dado pessoal, a não ser que você nos escreva.',
        '• Seu progresso, seu perfil e suas configurações ficam no seu celular.',
        '• O jogo não mostra anúncios, não usa nenhuma ferramenta de estatísticas ou rastreamento e não se conecta a nenhum servidor de terceiros: imagens, vídeos, textos e fontes estão incluídos no aplicativo.',
        '• Eventuais compras passam pela App Store ou pelo Google Play: nunca vemos seus dados de pagamento.']],
      ['Dados salvos no seu celular', [
        'O jogo salva no seu aparelho: seu perfil de jogador (o apelido que você escolher, personagem inicial, tempo de jogo), o histórico das suas vidas (orientação, personagem, pontuação, fortuna alcançada, data), suas conquistas, sua partida em andamento e suas configurações (música, efeitos, vibração, notificações, idioma, escolhas de privacidade). Esses dados não são enviados para nós.',
        'Você pode baixá-los ou apagá-los a qualquer momento em Opções › Meus dados. Eles também são apagados se você desinstalar o jogo ou apagar os dados dele. Se o backup do seu celular (iCloud ou backup do Android) estiver ativado, esses dados podem ser incluídos nele; esse backup é gerenciado pela Apple ou pelo Google, não por nós. O apelido fica no seu celular: evite usar seu nome verdadeiro.']],
      ['Publicidade e estatísticas', [
        'Hoje, o Streetcrown não mostra anúncios, não contém nenhuma ferramenta de medição de audiência e não usa o identificador de publicidade do seu celular. As chaves “Estatísticas” e “Publicidade” em Opções › Consentimentos vêm desativadas e não enviam nada.',
        'Se um dia adicionarmos publicidade ou estatísticas, esta política será atualizada antes, o nome do fornecedor será indicado aqui e o jogo pedirá seu consentimento antes de qualquer coleta.']],
      ['Compras no jogo', ['Se o jogo oferecer conteúdos pagos, eles serão pagos pelo sistema de compras integradas da App Store (Apple) ou do Google Play (Google), segundo as políticas de privacidade deles. A Deepfort Games não recebe seu nome, seu e-mail nem seus dados de pagamento. O jogo recebe apenas, no seu celular, o necessário para entregar o conteúdo comprado (identificadores do produto e do pedido). “Restaurar minhas compras” consulta a App Store ou o Google Play. Para um reembolso, procure a loja onde você pagou.']],
      ['Se você nos escrever', [`Se você nos contatar (formulário “Ajuda e contato” em ${SUP} ou e-mail), recebemos seu endereço de e-mail, sua mensagem e, se você vier do jogo, o nome do jogo, a versão e o tipo de celular (iPhone ou Android). O formulário é enviado pelo serviço Web3Forms (https://web3forms.com), que nos encaminha a mensagem por e-mail. Usamos essas informações só para responder a você (base: nosso interesse legítimo em tratar seu pedido) e as guardamos no máximo 3 anos após nossa última troca.`]],
      ['O que não fazemos', [
        '• Sem conta, sem mensagens entre jogadores, sem localização.',
        '• Nenhum acesso aos seus contatos, fotos, arquivos, microfone ou câmera.',
        '• Nenhuma venda ou aluguel de dados.']],
      ['Idade', ['O Streetcrown aborda temas adultos (pobreza, dinheiro, violência leve). É destinado a adolescentes e adultos e não foi feito para crianças com menos de 13 anos. Menores devem pedir autorização a um responsável antes de qualquer compra.']],
      ['Bases legais, conservação e transferências', ['Os dados salvos no seu celular são necessários para o funcionamento do jogo (salvar seu progresso) e ficam lá enquanto o jogo estiver instalado ou até você apagá-los. A entrega e a restauração das compras são necessárias para fornecer o que você comprou. Apple, Google e Web3Forms podem tratar dados fora da União Europeia, segundo suas próprias regras e com as garantias previstas pelo direito europeu.']],
      ['Seus direitos', [`Você pode pedir acesso aos seus dados, a retificação, o apagamento ou se opor ao uso deles. Como a Deepfort Games não guarda nenhum dado de jogo sobre você, o mais simples é usar Opções › Meus dados no jogo. Você também pode nos escrever por ${SUP} ou para {{EMAIL}} e, na França, recorrer à CNIL (https://www.cnil.fr).`]],
      ['Mudanças', ['Se esta política mudar, a data no topo da página é atualizada; qualquer mudança importante é avisada no jogo.']],
    ],
  },
  scFaq: { faq: 'Perguntas frequentes', q: [
    ['Quando o Streetcrown será lançado?', ['O jogo está em produção. A data de lançamento será anunciada nesta página e na página do jogo: https://deepfortgames.com/streetcrown/']],
    ['Em quais celulares será possível jogar?', ['O Streetcrown será lançado para iPhone (App Store) e Android (Google Play). Ele é jogado na vertical, com uma mão.']],
    ['Sobre o que é o jogo?', ['Você vive uma pessoa falida que dorme na rua e recomeça do zero. Cada cena termina com uma escolha: suas decisões mudam seu dinheiro, sua saúde, sua reputação e o resto da sua história.']],
    ['Paguei, mas não recebi minha compra', [
      '1. Verifique sua conexão com a Internet, feche o jogo por completo e abra de novo.',
      '2. Vá em Opções › Restaurar minhas compras.',
      '3. Verifique se você está conectado à mesma conta Google ou Apple usada na compra.',
      '4. Se nada mudar, escreva para nós pelo formulário abaixo informando o número do pedido do recibo recebido por e-mail (Google Play: começa com GPA.; ou o número do pedido da Apple).',
      `A loja do jogo ainda não está aberta. Quando abrir, pagamentos e reembolsos serão gerenciados pelo Google e pela Apple, não por nós. Google Play: ${G} · App Store: ${A}`]],
    ['Como restaurar minhas compras?', [
      'Vá em Opções › Restaurar minhas compras, conectado à conta Google ou Apple usada na compra. Os conteúdos comprados de forma definitiva voltam de graça, no mesmo celular ou em um novo.',
      'Uma compra feita no Android não é restaurada no iPhone, e vice-versa: cada loja guarda suas próprias compras.']],
    ['Perdi meu progresso', [
      'O Streetcrown não tem conta: sua partida é salva apenas no seu celular. Não temos nenhuma cópia e não podemos recuperá-la.',
      'Ela é apagada se você desinstalar o jogo, apagar os dados dele ou usar Opções › Meus dados › Apagar meus dados e meu progresso.',
      'Para mantê-la ao trocar de celular, ative o backup (backup do Google no Android, iCloud no iPhone) e restaure no novo. Opções › Meus dados › Baixar meus dados também te dá uma cópia.']],
    ['Como mudar minhas escolhas sobre os dados?', ['Em Opções › Gerenciar meus consentimentos. O jogo não mostra anúncios e não envia estatísticas: tudo é explicado na política de privacidade: https://deepfortgames.com/streetcrown/confidentialite/']],
    ['Quero testar o jogo antes do lançamento', ['Escreva para nós pelo formulário abaixo informando seu celular (iPhone ou Android). Entraremos em contato quando houver uma versão de teste pronta.']],
  ] },
};
