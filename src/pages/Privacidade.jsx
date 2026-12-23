import { Link } from 'react-router-dom';
import Fill from '../components/Fill.jsx';
import LegalPage from '../components/LegalPage.jsx';

const sections = [
  {
    id: 'responsavel',
    title: 'Quem cuida dos seus dados',
    body: (
      <>
        <p>
          O responsável (controlador) pelos dados tratados no aplicativo Sales Barbearia é{' '}
          <Fill k="razaoSocial" label="razão social" />, CNPJ <Fill k="cnpj" label="CNPJ" />, com endereço em{' '}
          <Fill k="endereco" label="endereço" />.
        </p>
        <p>
          Encarregado de dados (LGPD): <Fill k="encarregado" label="nome do encarregado" />, pelo e-mail{' '}
          <Fill k="email" label="e-mail" />.
        </p>
      </>
    ),
  },
  {
    id: 'dados',
    title: 'Quais dados coletamos',
    body: (
      <ul>
        <li><strong>Cadastro:</strong> nome, e-mail, telefone e foto de perfil (opcional).</li>
        <li><strong>Login com Google:</strong> nome, e-mail e foto que o Google compartilha com a sua autorização.</li>
        <li><strong>Senha:</strong> guardada apenas de forma criptografada (hash). Ninguém da barbearia consegue lê-la.</li>
        <li><strong>Agendamentos:</strong> barbeiro, serviços, data, horário, forma de pagamento escolhida, status e observações.</li>
        <li><strong>Avaliações:</strong> nota e comentário que você deixa após o atendimento.</li>
        <li><strong>Notificações:</strong> o identificador do seu aparelho para enviar avisos de agendamento.</li>
        <li><strong>Segurança:</strong> data, hora e endereço IP das tentativas de login, para bloquear acessos indevidos.</li>
      </ul>
    ),
  },
  {
    id: 'nao-coletamos',
    title: 'O que não coletamos',
    body: (
      <ul>
        <li>Dados de cartão: o pagamento é feito na barbearia, não pelo aplicativo.</li>
        <li>Sua localização: o mapa do app só mostra o endereço da barbearia.</li>
        <li>Contatos, fotos ou arquivos do seu celular, a não ser a foto de perfil que você escolher.</li>
      </ul>
    ),
  },
  {
    id: 'finalidades',
    title: 'Para que usamos e com qual base legal',
    body: (
      <ul>
        <li><strong>Criar sua conta e fazer os agendamentos</strong>: execução de contrato (LGPD, art. 7º, V).</li>
        <li><strong>Enviar confirmações e lembretes</strong>: execução de contrato.</li>
        <li><strong>Enviar avisos e novidades da barbearia</strong>: consentimento, que você pode desligar a qualquer momento (art. 7º, I).</li>
        <li><strong>Proteger sua conta e evitar fraudes</strong>: legítimo interesse (art. 7º, IX).</li>
        <li><strong>Guardar registros exigidos por lei</strong>: cumprimento de obrigação legal (art. 7º, II).</li>
      </ul>
    ),
  },
  {
    id: 'compartilhamento',
    title: 'Com quem compartilhamos',
    body: (
      <>
        <p>Não vendemos seus dados. Compartilhamos apenas o necessário com:</p>
        <ul>
          <li>Os barbeiros da Sales Barbearia, que veem seu nome e o agendamento feito com eles.</li>
          <li>Provedores de hospedagem e banco de dados, que guardam as informações do app.</li>
          <li>Google e Apple, para o login com Google e o envio de notificações.</li>
          <li>Autoridades, quando a lei ou uma ordem judicial exigir.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'retencao',
    title: 'Por quanto tempo guardamos',
    body: (
      <p>
        Mantemos seus dados enquanto sua conta existir. Quando você exclui a conta, apagamos ou anonimizamos os
        dados em até <Fill k="prazoExclusao" label="prazo" />, exceto o que a lei obriga a guardar (por exemplo,
        registros de acesso por 6 meses, conforme o Marco Civil da Internet). Veja os detalhes em{' '}
        <Link to="/excluir-conta">Excluir conta</Link>.
      </p>
    ),
  },
  {
    id: 'seguranca',
    title: 'Como protegemos',
    body: (
      <ul>
        <li>Conexão criptografada (HTTPS) entre o app e o servidor.</li>
        <li>Senhas guardadas com criptografia de mão única.</li>
        <li>Bloqueio de 5 minutos após 3 tentativas de login erradas.</li>
        <li>Acesso aos dados restrito a quem precisa deles para trabalhar.</li>
      </ul>
    ),
  },
  {
    id: 'direitos',
    title: 'Seus direitos',
    body: (
      <>
        <p>Pela LGPD (art. 18), você pode a qualquer momento:</p>
        <ul>
          <li>confirmar se tratamos seus dados e pedir uma cópia deles;</li>
          <li>corrigir dados incompletos ou errados;</li>
          <li>pedir a exclusão, anonimização ou bloqueio de dados desnecessários;</li>
          <li>pedir a portabilidade dos dados;</li>
          <li>revogar o consentimento e saber com quem compartilhamos.</li>
        </ul>
        <p>
          Para isso, escreva para <Fill k="email" label="e-mail" />. Você também pode reclamar à Autoridade
          Nacional de Proteção de Dados (ANPD).
        </p>
      </>
    ),
  },
  {
    id: 'criancas',
    title: 'Crianças e adolescentes',
    body: (
      <p>
        O aplicativo é destinado a maiores de 18 anos. Menores podem ser atendidos com agendamento feito pelo
        responsável legal.
      </p>
    ),
  },
  {
    id: 'mudancas',
    title: 'Mudanças nesta política',
    body: (
      <p>
        Se esta política mudar, avisaremos pelo app e atualizaremos a data no topo desta página.
      </p>
    ),
  },
];

export default function Privacidade() {
  return (
    <LegalPage
      kicker="Política de privacidade"
      title="Seus dados, explicados sem letras miúdas."
      intro="Esta política explica quais dados o aplicativo Sales Barbearia usa, para quê, com quem compartilha e como você exerce seus direitos, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018)."
      sections={sections}
    />
  );
}
